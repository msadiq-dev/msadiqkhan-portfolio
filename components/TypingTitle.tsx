"use client";

import { useEffect, useState } from "react";

const TARGET_TEXT = "Full Stack Builder";

export function TypingTitle() {
  const [displayedCount, setDisplayedCount] = useState(TARGET_TEXT.length);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let current = 0;
    let direction: "forward" | "pause" | "backward" = "forward";
    let pauseTicks = 0;

    const interval = window.setInterval(() => {
      if (direction === "forward") {
        current += 1;
        setDisplayedCount(current);
        if (current >= TARGET_TEXT.length) {
          direction = "pause";
          pauseTicks = 0;
        }
      } else if (direction === "pause") {
        pauseTicks += 1;
        if (pauseTicks >= 24) {
          direction = "backward";
        }
      } else {
        current -= 1;
        setDisplayedCount(current);
        if (current <= 0) {
          direction = "forward";
        }
      }
    }, 85);

    return () => window.clearInterval(interval);
  }, []);

  const visibleText = TARGET_TEXT.slice(0, displayedCount);

  return (
    <p
      aria-label={TARGET_TEXT}
      className="min-h-[1.25em] font-mono text-[22px] sm:text-[28px] lg:text-[32px] font-bold leading-tight tracking-tight"
    >
      <span className="bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] bg-clip-text text-transparent">
        {visibleText || "\u200B"}
      </span>
      <span
        aria-hidden="true"
        className="ml-1.5 inline-block h-[0.88em] w-[0.45em] translate-y-[0.06em] bg-[#00D9C0] align-baseline animate-cursor-blink"
      />
    </p>
  );
}
