"use client";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  KeyRound,
  Monitor,
  X,
  ZoomIn,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { GitHubButton } from "@/components/GitHubButton";
import { Tag } from "@/components/Tag";
import { githubLinks } from "@/data/profile";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  screenshots?: string[];
}

export function ProjectCard({ project, screenshots = [] }: ProjectCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, true>>({});

  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lightboxTitleId = useId();

  const liveUrl = project.liveUrl?.trim() ?? "";
  const githubUrl = project.githubUrl?.trim() ?? "";
  const hasLive = liveUrl.length > 0;
  const hasGitHub = githubUrl.length > 0;
  const hasDemoAccount = Boolean(
    project.demoAccount?.email?.trim() && project.demoAccount?.password?.trim()
  );

  const explicitImages = Array.isArray(project.images)
    ? Array.from(
        new Set(
          project.images
            .map((src) => src.trim())
            .filter(
              (src) =>
                src.length > 0 &&
                src.startsWith("/") &&
                !src.startsWith("//") &&
                !src.includes("..")
            )
        )
      )
    : [];
  const sourceScreenshots = screenshots.length > 0 ? screenshots : explicitImages;
  const availableScreenshots = sourceScreenshots.filter(
    (src) => !failedImages[src]
  );
  const totalSlides = availableScreenshots.length;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;

  const openLightbox = (buttonEl: HTMLButtonElement) => {
    lightboxTriggerRef.current = buttonEl;
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.requestAnimationFrame(() => {
      lightboxTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setLightboxOpen(false);
        window.requestAnimationFrame(() => {
          lightboxTriggerRef.current?.focus();
        });
        return;
      }

      if (event.key === "ArrowRight" && totalSlides > 1) {
        setActiveIndex((prev) => (prev + 1) % totalSlides);
        return;
      }

      if (event.key === "ArrowLeft" && totalSlides > 1) {
        setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
        return;
      }

      if (event.key !== "Tab" || !lightboxRef.current) return;

      const focusable = Array.from(
        lightboxRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, totalSlides]);

  const handlePrev = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <>
      <article className="flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-[#1E2A3F] bg-[#111A2C] transition-colors duration-150 hover:border-[#00D9C0]/50">
        <div>
          <div className="relative aspect-video w-full overflow-hidden border-b border-[#1E2A3F] bg-[#080D17]">
            {totalSlides > 0 ? (
              <>
                <button
                  type="button"
                  onClick={(e) => openLightbox(e.currentTarget)}
                  aria-label={`Enlarge ${project.title} screenshot ${safeIndex + 1}`}
                  className="group relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                >
                  <Image
                    src={availableScreenshots[safeIndex]}
                    alt={`${project.title} screenshot ${safeIndex + 1}`}
                    fill
                    sizes="(min-width: 960px) 540px, (min-width: 600px) 46vw, 94vw"
                    referrerPolicy="no-referrer"
                    onError={() => {
                      const failedSrc = availableScreenshots[safeIndex];
                      if (failedSrc) {
                        setFailedImages((prev) => ({ ...prev, [failedSrc]: true }));
                      }
                    }}
                    className="object-cover transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[#1E2A3F] bg-[#080D17]/85 px-2.5 py-1 text-xs font-medium text-white opacity-90 transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5 text-[#00D9C0]" aria-hidden="true" />
                    <span>Enlarge</span>
                  </span>
                </button>

                {totalSlides > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={`Previous ${project.title} screenshot`}
                      className="absolute top-1/2 left-2.5 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#1E2A3F] bg-[#080D17]/85 text-white transition-colors hover:border-[#00D9C0] hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={`Next ${project.title} screenshot`}
                      className="absolute top-1/2 right-2.5 z-10 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#1E2A3F] bg-[#080D17]/85 text-white transition-colors hover:border-[#00D9C0] hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md border border-[#1E2A3F] bg-[#080D17]/85 px-2.5 py-1 font-mono text-xs font-medium text-white tabular-nums">
                      {safeIndex + 1} / {totalSlides}
                    </div>
                  </>
                ) : null}
              </>
            ) : (
              <div className="hero-dot-grid flex h-full w-full flex-col items-center justify-center gap-2.5 px-6 text-center">
                <Monitor
                  className="h-8 w-8 text-[#00D9C0]"
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold text-white">
                  {project.title}
                </p>
                <p className="text-xs text-[#8FA0B8]">{project.meta}</p>
              </div>
            )}
          </div>

          <div className="space-y-4 p-5 tablet:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <h3 className="text-lg tablet:text-xl font-semibold text-white [text-wrap:balance]">
                  {project.title}
                </h3>
              </div>

              {hasLive ? (
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#00D9C0]/45 bg-[#00D9C0]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#00D9C0]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#00D9C0]"
                  />
                  <span>Live</span>
                </span>
              ) : null}
            </div>

            <p className="text-sm tablet:text-base text-[#8FA0B8]">
              {project.summary}
            </p>

            <ul
              className="flex flex-wrap gap-2"
              aria-label={`${project.title} technologies`}
            >
              {project.techStack.map((tech) => (
                <li key={tech} className="max-w-full">
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>

            {hasDemoAccount && project.demoAccount ? (
              <div className="rounded-lg border border-[#1E2A3F] bg-[#080D17] p-3.5 text-xs">
                <p className="mb-1.5 flex items-center gap-1.5 font-semibold text-[#00D9C0]">
                  <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {project.demoAccount.label ?? "Demo account"}
                  </span>
                </p>
                <p className="font-mono text-[#8FA0B8] break-all">
                  Email:{" "}
                  <span className="text-white">
                    {project.demoAccount.email}
                  </span>
                </p>
                <p className="mt-0.5 font-mono text-[#8FA0B8] break-all">
                  Password:{" "}
                  <span className="text-white">
                    {project.demoAccount.password}
                  </span>
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#1E2A3F] px-5 py-4 tablet:flex-row tablet:flex-wrap tablet:items-center tablet:px-6">
          {hasLive ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full tablet:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] px-5 py-2.5 text-sm font-semibold text-[#080D17] whitespace-nowrap transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}

          {hasGitHub ? (
            <GitHubButton
              href={githubUrl}
              label={githubLinks.projectLabel}
              ariaLabel={`${githubLinks.projectLabel} for ${project.title} on GitHub (opens in a new tab)`}
              className="w-full tablet:w-auto px-5 py-2.5"
            />
          ) : null}

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-[44px] w-full tablet:w-auto items-center justify-center gap-2 rounded-lg border border-[#1E2A3F] bg-[#080D17] px-4 py-2.5 text-sm font-medium text-[#8FA0B8] whitespace-nowrap transition-colors duration-150 hover:border-[#00D9C0]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>

      {lightboxOpen && totalSlides > 0 ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={lightboxTitleId}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeLightbox();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080D17]/90 p-4 backdrop-blur-sm"
        >
          <div
            ref={lightboxRef}
            className="relative w-full max-w-5xl rounded-xl border border-[#1E2A3F] bg-[#111A2C] p-3 tablet:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p id={lightboxTitleId} className="truncate text-sm font-semibold text-white">
                {project.title}
                {totalSlides > 1 ? ` (${safeIndex + 1} / ${totalSlides})` : ""}
              </p>
              <button
                ref={lightboxCloseRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close screenshot viewer"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#1E2A3F] bg-[#080D17] text-white transition-colors hover:border-[#00D9C0] hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#080D17]">
              <Image
                src={availableScreenshots[safeIndex]}
                alt={`${project.title} enlarged screenshot ${safeIndex + 1}`}
                fill
                sizes="(min-width: 1024px) 960px, 94vw"
                referrerPolicy="no-referrer"
                className="object-contain"
              />
              {totalSlides > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous screenshot"
                    className="absolute top-1/2 left-3 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#1E2A3F] bg-[#080D17]/90 text-white transition-colors hover:border-[#00D9C0] hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next screenshot"
                    className="absolute top-1/2 right-3 inline-flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#1E2A3F] bg-[#080D17]/90 text-white transition-colors hover:border-[#00D9C0] hover:text-[#00D9C0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
