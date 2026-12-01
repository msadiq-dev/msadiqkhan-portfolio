import { ExternalLink } from "lucide-react";

interface GitHubButtonProps {
  href: string;
  label: string;
  ariaLabel: string;
  className?: string;
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.31 3.435 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.295 24 17.805 24 12.5 24 5.87 18.63.5 12 .5z" />
    </svg>
  );
}

export function GitHubButton({
  href,
  label,
  ariaLabel,
  className = "",
}: GitHubButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={[
        "group inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 rounded-lg border border-[#00D9C0]/45 bg-[#00D9C0]/10 px-4 py-2 text-sm font-semibold text-[#00D9C0] whitespace-nowrap transition-all duration-150 hover:-translate-y-0.5 hover:border-[#00D9C0] hover:bg-[#00D9C0]/18 hover:text-white hover:shadow-[0_6px_22px_rgba(0,217,192,0.2)] motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9C0]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <GitHubIcon />
      <span>{label}</span>
      <ExternalLink
        className="h-3.5 w-3.5 shrink-0 opacity-85 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
        aria-hidden="true"
      />
    </a>
  );
}
