import { ExternalLink, Github, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { GitHubButton } from "@/components/GitHubButton";
import { Grid } from "@/components/Grid";
import { Section } from "@/components/Section";
import { githubLinks, linkedinLinks, profile } from "@/data/profile";

function LinkedInIcon({ className = "h-4 w-4 shrink-0" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function ContactSection() {
  const linkedinUrl = linkedinLinks.profileUrl.trim();
  const hasLinkedIn = /^https?:\/\//i.test(linkedinUrl);

  return (
    <Section id="contact" label="Get in Touch" title="Contact" surface="card">
      <Grid variant="contact" className="gap-8 desktop:gap-12">
        <div className="min-w-0 space-y-6">
          <p className="max-w-md text-sm tablet:text-base text-[#8FA0B8]">
            Available for full-stack web development and AI automation projects.
            Reach out directly via email, WhatsApp, GitHub, or LinkedIn, or send
            a message using the form.
          </p>

          <dl className="space-y-4">
            <div className="flex items-start gap-3">
              <Mail
                className="mt-2.5 h-5 w-5 shrink-0 text-[#00D9C0]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <dt className="font-mono text-xs font-medium text-[#8FA0B8]">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="inline-flex min-h-[44px] items-center break-all text-sm tablet:text-base font-medium text-white transition-colors duration-150 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] rounded-sm"
                  >
                    {profile.contact.email}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle
                className="mt-2.5 h-5 w-5 shrink-0 text-[#00D9C0]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <dt className="font-mono text-xs font-medium text-[#8FA0B8]">
                  WhatsApp
                </dt>
                <dd>
                  <a
                    href={profile.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-sm tablet:text-base font-medium text-white tabular-nums transition-colors duration-150 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] rounded-sm"
                  >
                    {profile.contact.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Github
                className="mt-2.5 h-5 w-5 shrink-0 text-[#00D9C0]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <dt className="font-mono text-xs font-medium text-[#8FA0B8]">
                  GitHub
                </dt>
                <dd className="mt-1.5">
                  <GitHubButton
                    href={githubLinks.profileUrl}
                    label={githubLinks.profileLabel}
                    ariaLabel={`${githubLinks.profileLabel} profile on GitHub (opens in a new tab)`}
                  />
                </dd>
              </div>
            </div>

            {hasLinkedIn ? (
              <div className="flex items-start gap-3">
                <LinkedInIcon className="mt-2.5 h-5 w-5 shrink-0 text-[#00D9C0]" />
                <div className="min-w-0">
                  <dt className="font-mono text-xs font-medium text-[#8FA0B8]">
                    LinkedIn
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Visit my LinkedIn"
                      className="group inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 rounded-lg border border-[#00D9C0]/45 bg-[#00D9C0]/10 px-4 py-2 text-sm font-semibold text-[#00D9C0] whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00D9C0] hover:bg-[#00D9C0]/18 hover:text-white hover:shadow-[0_6px_22px_rgba(0,217,192,0.2)] motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                    >
                      <LinkedInIcon />
                      <span>{linkedinLinks.profileLabel}</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0 opacity-85 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                        aria-hidden="true"
                      />
                    </a>
                  </dd>
                </div>
              </div>
            ) : null}

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-1 h-5 w-5 shrink-0 text-[#00D9C0]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <dt className="font-mono text-xs font-medium text-[#8FA0B8]">
                  Location
                </dt>
                <dd className="pt-0.5 text-sm tablet:text-base font-medium text-white">
                  {profile.contact.location}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="min-w-0">
          <ContactForm />
        </div>
      </Grid>
    </Section>
  );
}
