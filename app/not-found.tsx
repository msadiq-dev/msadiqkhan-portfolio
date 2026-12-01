import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";

export default function NotFound() {
  return (
    <Section className="py-16 tablet:py-24">
      <div className="mx-auto max-w-lg space-y-5 text-center">
        <p className="text-sm font-semibold text-[var(--accent)] tabular-nums">
          404
        </p>
        <h1 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight text-[var(--primary)] [text-wrap:balance]">
          Page not found
        </h1>
        <p className="text-sm tablet:text-base text-[var(--muted)]">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-col justify-center gap-3 pt-2 tablet:flex-row">
          <Button href="/">
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button href="/#projects" variant="secondary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>View Projects</span>
          </Button>
        </div>
      </div>
    </Section>
  );
}
