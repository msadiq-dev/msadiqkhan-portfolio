"use client";

import Image from "next/image";
import { useState } from "react";

interface ProjectGalleryProps {
  title: string;
  screenshots: string[];
}

export function ProjectGallery({ title, screenshots }: ProjectGalleryProps) {
  const [failedImages, setFailedImages] = useState<Record<string, true>>({});

  const availableScreenshots = screenshots.filter((src) => !failedImages[src]);

  if (availableScreenshots.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg tablet:text-xl font-semibold text-[var(--primary)]">
        Screenshots
      </h2>
      <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
        {availableScreenshots.map((src, index) => (
          <figure
            key={src}
            className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] p-2"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--bg)]">
              <Image
                src={src}
                alt={`${title} screenshot ${index + 1}`}
                fill
                sizes="(min-width: 960px) 520px, (min-width: 600px) 46vw, 92vw"
                referrerPolicy="no-referrer"
                className="object-contain"
                onError={() => {
                  setFailedImages((prev) => ({ ...prev, [src]: true }));
                }}
              />
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}
import { ArrowLeft, Check, ExternalLink, KeyRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { GitHubButton } from "@/components/GitHubButton";
import { Section } from "@/components/Section";
import { Tag } from "@/components/Tag";
import { githubLinks, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { getProjectBySlug, getProjectScreenshots } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${profile.name}`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${profile.name}`,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const screenshots = getProjectScreenshots(project.slug);
  const githubUrl = project.githubUrl?.trim();
  const liveUrl = project.liveUrl?.trim();
  const hasLinks = Boolean(githubUrl || liveUrl);

  return (
    <Section>
      <div className="space-y-10">
        <div className="space-y-6">
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--accent)] transition-colors duration-150 hover:text-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <header className="space-y-3 max-w-3xl">
            <p className="text-sm font-medium text-[var(--muted)]">
              {project.meta}
            </p>
            <h1 className="text-[clamp(1.75rem,3.8vw,2.75rem)] font-bold leading-tight tracking-tight text-[var(--primary)] [text-wrap:balance]">
              {project.title}
            </h1>
          </header>

          {hasLinks ? (
            <div className="flex flex-col gap-3 tablet:flex-row tablet:flex-wrap">
              {liveUrl ? (
                <Button href={liveUrl} external>
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
              ) : null}
              {githubUrl ? (
                <GitHubButton
                  href={githubUrl}
                  label={githubLinks.projectLabel}
                  ariaLabel={`${githubLinks.projectLabel} for ${project.title} on GitHub (opens in a new tab)`}
                  className="w-full tablet:w-auto px-5 py-2.5"
                />
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-8 desktop:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="min-w-0 space-y-8">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 tablet:p-6 space-y-3">
              <h2 className="text-lg tablet:text-xl font-semibold text-[var(--primary)]">
                Overview
              </h2>
              <p className="text-base leading-relaxed text-[var(--text)]">
                {project.summary}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 tablet:p-6 space-y-4">
              <h2 className="text-lg tablet:text-xl font-semibold text-[var(--primary)]">
                Features
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm tablet:text-base text-[var(--text)]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="min-w-0 space-y-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 tablet:p-6 space-y-4">
              <h2 className="text-lg tablet:text-xl font-semibold text-[var(--primary)]">
                Tech Stack
              </h2>
              <ul
                className="flex flex-wrap gap-2"
                aria-label={`${project.title} tech stack`}
              >
                {project.techStack.map((tech) => (
                  <li key={tech} className="max-w-full">
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>
            </div>

            {project.demoAccount?.email && project.demoAccount?.password ? (
              <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 tablet:p-6 space-y-2.5 text-sm">
                <h2 className="flex items-center gap-2 text-base font-semibold text-[var(--primary)]">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>{project.demoAccount.label ?? "Demo account"}</span>
                </h2>
                <p className="font-mono text-xs text-[var(--muted)] break-all">
                  Email:{" "}
                  <span className="text-[var(--text)]">
                    {project.demoAccount.email}
                  </span>
                </p>
                <p className="font-mono text-xs text-[var(--muted)] break-all">
                  Password:{" "}
                  <span className="text-[var(--text)]">
                    {project.demoAccount.password}
                  </span>
                </p>
              </div>
            ) : null}
          </aside>
        </div>

        {screenshots.length > 0 ? (
          <div className="space-y-4">
            <h2 className="text-lg tablet:text-xl font-semibold text-[var(--primary)]">
              Screenshots
            </h2>
            <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
              {screenshots.map((src, index) => (
                <figure
                  key={src}
                  className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] p-2"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--bg)]">
                    <Image
                      src={src}
                      alt={`${project.title} screenshot ${index + 1}`}
                      fill
                      sizes="(min-width: 960px) 520px, (min-width: 600px) 46vw, 92vw"
                      referrerPolicy="no-referrer"
                      className="object-contain"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  );
}