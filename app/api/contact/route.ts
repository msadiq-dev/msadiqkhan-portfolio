import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { profile } from "@/data/profile";
import { contactSchema } from "@/lib/contactValidation";
import { checkRateLimit } from "@/lib/rateLimit";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "Too many messages sent. Please wait a few minutes before trying again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const flattened = parsed.error.flatten();
    return NextResponse.json(
      {
        error: "Please check the highlighted fields and try again.",
        fieldErrors: flattened.fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, message, website } = parsed.data;

  // Honeypot triggered: pretend success without sending email.
  if (website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, message: "Thank you! Your message has been sent." },
      { status: 200 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || profile.contact.email;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet. Please contact directly via email or WhatsApp.",
      },
      { status: 503 }
    );
  }

  const safeSubjectName = name.replace(/[\r\n]+/g, " ").slice(0, 100);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio inquiry from ${safeSubjectName}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    if (error) {
      console.error("Resend delivery failed:", error.message);
      return NextResponse.json(
        {
          error:
            "Unable to send your message right now. Please try again later or email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, message: "Thank you! Your message has been sent." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to send your message right now. Please try again later or email directly.",
      },
      { status: 502 }
    );
  }
}
