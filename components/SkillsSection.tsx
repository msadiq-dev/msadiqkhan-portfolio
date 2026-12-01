"use client";

import {
  ArrowLeftRight,
  ArrowRight,
  Atom,
  Bot,
  Braces,
  BrainCircuit,
  Bug,
  Code2,
  Database,
  FileCode2,
  FolderGit2,
  GitBranch,
  Layers,
  Palette,
  Plug,
  Repeat,
  Rocket,
  Route,
  Server,
  Smartphone,
  Terminal,
  Webhook,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import {
  SKILL_CATEGORIES,
  skills,
  type SkillBadge,
  type SkillCategory,
} from "@/data/skills";

type FilterOption = "All" | SkillCategory;

const FILTER_OPTIONS: readonly FilterOption[] = ["All", ...SKILL_CATEGORIES];

const SKILL_ICONS: Record<string, LucideIcon> = {
  Braces,
  Atom,
  Layers,
  FileCode2,
  Palette,
  Smartphone,
  Server,
  Route,
  Database,
  ArrowLeftRight,
  Workflow,
  Bot,
  Repeat,
  BrainCircuit,
  Terminal,
  Plug,
  Webhook,
  GitBranch,
  FolderGit2,
  Rocket,
  Bug,
};

const ICON_COLOR_CLASSES: Record<string, string> = {
  "#FBBF24": "text-[#FBBF24]",
  "#FB8C00": "text-[#FB8C00]",
  "#00BFFF": "text-[#00BFFF]",
  "#2DD4BF": "text-[#2DD4BF]",
  "#22C55E": "text-[#22C55E]",
  "#A78BFA": "text-[#A78BFA]",
  "#F87171": "text-[#F87171]",
  "#94A3B8": "text-[#94A3B8]",
};

const BADGE_CLASSES: Record<SkillBadge, string> = {
  Core: "border-[#00BFA6]/35 bg-[#00BFA6]/12 text-[#2DD4BF]",
  Advanced: "border-[#00BFFF]/35 bg-[#00BFFF]/12 text-[#38BDF8]",
  Proficient: "border-[#94A3B8]/30 bg-[#94A3B8]/12 text-[#94A3B8]",
};

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const prefersReducedMotion = useReducedMotion();

  const visibleSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 py-12 tablet:py-16 desktop:py-20"
    >
      <div className="mx-auto w-full max-w-[1375px] px-4 tablet:px-6 desktop:px-8">
        <Reveal>
          <header className="mb-8 tablet:mb-10 max-w-2xl space-y-2">
            <p className="font-mono text-xs font-medium text-[#00D9C0]">
              Toolkit
            </p>
            <h2
              id="skills-heading"
              className="text-[clamp(1.375rem,2.8vw,2rem)] font-bold leading-tight tracking-tight text-white [text-wrap:balance]"
            >
              Skills &amp; Specialized Toolkit
            </h2>
          </header>

          <MotionConfig reducedMotion="user">
          <div className="space-y-8">
            <div
              role="group"
              aria-label="Filter skills by category"
              className="flex flex-wrap gap-2"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-[44px] items-center rounded-lg border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0] ${
                      isActive
                        ? "border-[#00D9C0]/50 bg-[#00D9C0]/12 text-[#00D9C0]"
                        : "border-[#1E2A3F] bg-[#111A2C] text-[#8FA0B8] hover:border-[#00D9C0]/40 hover:text-white"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.18,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid grid-cols-1 items-stretch gap-[18px] tablet:grid-cols-2 desktop:grid-cols-4"
              >
                {visibleSkills.map((skill) => {
                  const SkillIcon = SKILL_ICONS[skill.icon] ?? Code2;
                  const iconColorClass =
                    ICON_COLOR_CLASSES[skill.color.toUpperCase()] ??
                    "text-[#2DD4BF]";
                  const hasPercentage = typeof skill.percentage === "number";
                  const clampedPercentage = hasPercentage
                    ? Math.min(100, Math.max(0, skill.percentage ?? 0))
                    : 0;
                  const badgeClass = skill.badge
                    ? BADGE_CLASSES[skill.badge]
                    : null;

                  return (
                    <article
                      key={skill.name}
                      className="flex h-full min-w-0 flex-col justify-between rounded-[12px] border border-[#1B2438] bg-[#0D1426] p-[18px] transition-all duration-150 hover:-translate-y-1 hover:border-[#00BFA6]/70 hover:shadow-[0_10px_28px_rgba(0,191,166,0.16)] motion-reduce:hover:translate-y-0 desktop:min-h-[138px]"
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex min-w-0 flex-1 items-start gap-3">
                          <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[10px] border border-[#23304A]/80 bg-[#1A2335]">
                            <SkillIcon
                              className={`h-[22px] w-[22px] ${iconColorClass}`}
                              aria-hidden="true"
                            />
                          </div>

                          <div className="min-w-0 flex-1 pt-0.5">
                            <h3 className="text-[16px] font-bold leading-snug text-white break-words">
                              {skill.name}
                            </h3>
                            <p className="mt-1 font-mono text-[11px] leading-tight text-[#8FA0B8]">
                              {skill.category}
                            </p>
                          </div>
                        </div>

                        {skill.badge && badgeClass ? (
                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium leading-tight ${badgeClass}`}
                          >
                            {skill.badge}
                          </span>
                        ) : null}
                      </div>

                      {hasPercentage ? (
                        <div className="mt-auto pt-4">
                          <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[11px]">
                            <span className="text-[#8FA0B8]">Proficiency</span>
                            <span className="font-bold text-[#00BFA6] tabular-nums">
                              {clampedPercentage}%
                            </span>
                          </div>
                          <div
                            className="h-[6px] w-full overflow-hidden rounded-full bg-[#1E293B]"
                            role="progressbar"
                            aria-valuenow={clampedPercentage}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-label={`${skill.name} proficiency`}
                          >
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#00BFA6] to-[#00BFFF]"
                              style={{ width: `${clampedPercentage}%` }}
                            />
                          </div>
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-col gap-5 rounded-xl border border-[#1E2A3F] bg-[#111A2C] p-6 tablet:p-7 desktop:flex-row desktop:items-center desktop:justify-between">
              <div className="min-w-0 max-w-2xl space-y-1.5">
                <h3 className="text-base tablet:text-lg font-semibold text-white">
                  Full-Stack Engineering &amp; AI Workflow Automation
                </h3>
                <p className="text-sm tablet:text-base text-[#8FA0B8]">
                  Building responsive MERN web applications and connecting APIs,
                  webhooks, and LLM integrations through n8n workflows to automate
                  practical business processes.
                </p>
              </div>
              <Link
                href="/#contact"
                className="inline-flex min-h-[44px] w-full tablet:w-auto shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] px-5 py-2.5 text-sm font-semibold text-[#080D17] whitespace-nowrap transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            </div>
          </MotionConfig>
        </Reveal>
      </div>
    </section>
  );
}
