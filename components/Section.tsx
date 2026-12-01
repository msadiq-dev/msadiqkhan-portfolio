import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

interface SectionProps {
  id?: string;
  label?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  surface?: "default" | "card";
  className?: string;
}

export function Section({
  id,
  label,
  title,
  subtitle,
  children,
  surface = "default",
  className = "",
}: SectionProps) {
  const headingId = id && title ? `${id}-heading` : undefined;
  const surfaceClasses =
    surface === "card"
      ? "bg-[#111A2C]/60 border-y border-[#1E2A3F]"
      : "bg-transparent";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 py-12 tablet:py-16 desktop:py-20 ${surfaceClasses} ${className}`.trim()}
    >
      <div className="mx-auto w-full max-w-[1120px] px-4 tablet:px-6 desktop:px-8">
        <Reveal>
          {title ? (
            <header className="mb-8 tablet:mb-10 max-w-2xl space-y-2">
              {label ? (
                <p className="font-mono text-xs font-medium text-[#00D9C0]">
                  {label}
                </p>
              ) : null}
              <h2
                id={headingId}
                className="text-[clamp(1.375rem,2.8vw,2rem)] font-bold leading-tight tracking-tight text-white [text-wrap:balance]"
              >
                {title}
              </h2>
              {subtitle ? (
                <p className="text-sm tablet:text-base text-[#8FA0B8]">
                  {subtitle}
                </p>
              ) : null}
            </header>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
