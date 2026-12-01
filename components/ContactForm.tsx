"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/Button";
import { contactSchema } from "@/lib/contactValidation";

type FormStatus = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const isSubmitting = status === "submitting";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage("");
    setFieldErrors({});

    const parsed = contactSchema.safeParse({
      name,
      email,
      message,
      website,
    });

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        name: flattened.name?.[0],
        email: flattened.email?.[0],
        message: flattened.message?.[0],
      });
      setStatus("error");
      setStatusMessage("Please check the highlighted fields and try again.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      };

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors({
            name: data.fieldErrors.name?.[0],
            email: data.fieldErrors.email?.[0],
            message: data.fieldErrors.message?.[0],
          });
        }
        setStatus("error");
        setStatusMessage(
          data.error ?? "Unable to send your message right now."
        );
        return;
      }

      setStatus("success");
      setStatusMessage(
        data.message ?? "Thank you! Your message has been sent."
      );
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setStatusMessage(
        "Network error. Please check your connection and try again."
      );
    }
  };

  const inputClasses =
    "w-full min-h-[44px] rounded-lg border border-[#1E2A3F] bg-[#111A2C] px-3.5 py-2.5 text-sm tablet:text-base text-white placeholder:text-[#8FA0B8] transition-colors duration-150 focus:border-[#00D9C0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF]/30";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-5 rounded-xl border border-[#1E2A3F] bg-[#080D17] p-5 tablet:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-name"
          className="block font-mono text-xs font-medium text-[#8FA0B8]"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
          placeholder="Your name"
          className={inputClasses}
        />
        {fieldErrors.name ? (
          <p
            id="contact-name-error"
            className="text-xs font-medium text-red-400"
          >
            {fieldErrors.name}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-email"
          className="block font-mono text-xs font-medium text-[#8FA0B8]"
        >
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={
            fieldErrors.email ? "contact-email-error" : undefined
          }
          placeholder="you@example.com"
          className={inputClasses}
        />
        {fieldErrors.email ? (
          <p
            id="contact-email-error"
            className="text-xs font-medium text-red-400"
          >
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs font-medium text-[#8FA0B8]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
          placeholder="Write your message..."
          className={inputClasses}
        />
        {fieldErrors.message ? (
          <p
            id="contact-message-error"
            className="text-xs font-medium text-red-400"
          >
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {status === "success" && statusMessage ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-[#00D9C0]/40 bg-[#00D9C0]/10 px-3.5 py-3 text-sm text-[#00D9C0]"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>{statusMessage}</span>
        </div>
      ) : null}

      {status === "error" && statusMessage ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-400/40 bg-red-500/10 px-3.5 py-3 text-sm text-red-300"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>{statusMessage}</span>
        </div>
      ) : null}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </Button>
    </form>
  );
}
