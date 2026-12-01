import { Github, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { githubLinks, linkedinLinks, profile } from "@/data/profile";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const linkedinUrl = linkedinLinks.profileUrl.trim();
  const hasLinkedIn = /^https?:\/\//i.test(linkedinUrl);

  return (
    <footer className="border-t border-[#1E2A3F] bg-[#080D17]">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-4 py-10 tablet:px-6 desktop:flex-row desktop:items-center desktop:justify-between desktop:px-8">
        <div className="space-y-1">
          <p className="bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] bg-clip-text text-sm font-bold text-transparent">
            {profile.name}
          </p>
          <p className="font-mono text-xs text-[#8FA0B8]">
            {profile.title} · {profile.contact.location}
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#8FA0B8] transition-colors duration-150 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] rounded-sm"
          >
            Projects
          </Link>
          <Link
            href="/#contact"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#8FA0B8] transition-colors duration-150 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] rounded-sm"
          >
            Contact
          </Link>
          <a
            href={`mailto:${profile.contact.email}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#8FA0B8] transition-colors duration-150 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] rounded-sm"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={profile.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#8FA0B8] transition-colors duration-150 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] rounded-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={githubLinks.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${githubLinks.profileLabel} profile on GitHub (opens in a new tab)`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#8FA0B8] transition-colors duration-150 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] rounded-sm"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          {hasLinkedIn ? (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my LinkedIn"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#8FA0B8] transition-colors duration-150 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFFF] rounded-sm"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          ) : null}
        </nav>
      </div>

      <div className="border-t border-[#1E2A3F]">
        <div className="mx-auto w-full max-w-[1120px] px-4 py-4 tablet:px-6 desktop:px-8">
          <p className="font-mono text-xs text-[#8FA0B8]">
            &copy; {year} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
