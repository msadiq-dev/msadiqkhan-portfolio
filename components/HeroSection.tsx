import { Download, GraduationCap, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { GitHubButton } from "@/components/GitHubButton";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { TypingTitle } from "@/components/TypingTitle";
import { githubLinks, linkedinLinks, profile } from "@/data/profile";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function HeroSection() {
  const rawLinkedInUrl = linkedinLinks.profileUrl.trim();
  const hasLinkedInUrl = /^https?:\/\//i.test(rawLinkedInUrl);
  const linkedinHref = hasLinkedInUrl ? rawLinkedInUrl : "#contact";

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="hero-dot-grid relative scroll-mt-[72px] border-b border-[#1E2A3F]/70"
    >
      <div className="relative mx-auto flex min-h-[786px] w-full max-w-[1374px] flex-col items-center px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-[50px] lg:pb-16">
        <div className="flex w-full flex-col items-center gap-5 lg:block lg:h-[214px] lg:relative">
          <div className="lg:absolute lg:left-[calc(50%+75px)] lg:top-0">
            <ProfilePhoto name={profile.name} />
          </div>

          <div className="inline-flex min-h-[33px] max-w-full items-center justify-center gap-2 rounded-full border border-[#00D9C0]/45 bg-[#0E1829]/95 px-4 py-1 text-center shadow-[0_0_24px_rgba(0,217,192,0.12)] lg:absolute lg:left-[calc(50%-255px)] lg:top-[152px] lg:h-[33px] lg:min-w-[330px] lg:w-fit lg:px-3.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#00D9C0] animate-pulse motion-reduce:animate-none"
            />
            <span className="text-[12px] sm:text-[14px] font-bold leading-none text-[#00D9C0] sm:whitespace-nowrap">
              AI Automation &amp; MERN Stack Web Developer
            </span>
          </div>
        </div>

        <div className="mt-7 flex w-full max-w-4xl flex-col items-center text-center lg:mt-[32px]">
          <h1 className="text-[clamp(2rem,8.5vw,4.125rem)] lg:text-[66px] lg:whitespace-nowrap font-black leading-[1.08] tracking-[-0.03em] text-white">
            Muhammad Sadiq Khan
          </h1>

          <div className="mt-3">
            <TypingTitle />
          </div>

          <div className="mt-4 flex flex-col items-center gap-2 text-[14px] sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3 sm:text-[16px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#00D9C0]">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>BS Computer Science (Batch 25)</span>
            </span>

            <span aria-hidden="true" className="hidden sm:inline text-[#8FA0B8]">
              •
            </span>

            <span className="font-bold text-white">University of Peshawar</span>

            <span aria-hidden="true" className="hidden sm:inline text-[#8FA0B8]">
              •
            </span>

            <span className="inline-flex items-center gap-1.5 text-[#8FA0B8]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Peshawar, Pakistan</span>
            </span>
          </div>

          <p className="mt-5 max-w-[700px] text-[16px] sm:text-[20px] leading-[1.55] text-[#8FA0B8]">
            Architecting resilient full-stack systems and deploying practical AI
            solutions designed to solve real-world problems in Pakistan.
          </p>

          <div className="mt-7 flex w-full max-w-md flex-col items-center justify-center gap-3.5 sm:max-w-none sm:flex-row sm:gap-4">
            <Link
              href="/#projects"
              className="inline-flex h-[50px] w-full sm:w-auto items-center justify-center rounded-[12px] bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] px-7 text-[15px] font-bold text-[#080D17] whitespace-nowrap shadow-[0_8px_28px_rgba(0,217,192,0.32)] transition-all duration-150 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
            >
              View Projects →
            </Link>

            <a
              href="/Muhammad_Sadiq_Khan_CV.pdf"
              download
              className="inline-flex h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-[12px] border border-[#1E2A3F] bg-[#111A2C] px-7 text-[15px] font-semibold text-white whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00D9C0]/60 hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
            >
              <Download className="h-4 w-4 text-[#00D9C0]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            <GitHubButton
              href={githubLinks.profileUrl}
              label={githubLinks.profileLabel}
              ariaLabel={`${githubLinks.profileLabel} profile on GitHub (opens in a new tab)`}
              className="h-[47px] rounded-[12px] px-4"
            />

            <a
              href={linkedinHref}
              target={hasLinkedInUrl ? "_blank" : undefined}
              rel={hasLinkedInUrl ? "noopener noreferrer" : undefined}
              aria-label={
                hasLinkedInUrl ? "Visit my LinkedIn" : "LinkedIn (contact section)"
              }
              className="inline-flex h-[47px] w-[47px] items-center justify-center rounded-[12px] border border-[#1E2A3F] bg-[#111A2C] text-[#8FA0B8] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00D9C0]/60 hover:text-[#00D9C0] motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
            >
              <LinkedInIcon />
            </a>

            <a
              href={`mailto:${profile.contact.email}`}
              aria-label={`Email ${profile.name}`}
              className="inline-flex h-[47px] w-[47px] items-center justify-center rounded-[12px] border border-[#1E2A3F] bg-[#111A2C] text-[#8FA0B8] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00D9C0]/60 hover:text-[#00D9C0] motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
