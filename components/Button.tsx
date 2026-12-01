import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  fullWidthMobile?: boolean;
  className?: string;
}

interface ActionButtonProps extends BaseButtonProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

interface LinkButtonProps extends BaseButtonProps {
  href: string;
  external?: boolean;
  download?: boolean | string;
  ariaLabel?: string;
}

export type ButtonProps = ActionButtonProps | LinkButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#00D9C0] to-[#00BFFF] text-[#080D17] font-semibold border border-transparent hover:brightness-110",
  secondary:
    "bg-[var(--card)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--primary)] hover:text-[var(--primary)]",
  ghost:
    "bg-transparent text-[var(--primary)] border border-transparent hover:bg-[var(--card)]",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    fullWidthMobile = true,
    className = "",
  } = props;

  const baseStyles = [
    "inline-flex min-h-[44px] min-w-[44px] max-w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
    "disabled:cursor-not-allowed disabled:opacity-60",
    fullWidthMobile ? "w-full tablet:w-auto" : "",
    variantStyles[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (typeof props.href === "string") {
    const { href, external, download, ariaLabel } = props;

    if (external || download) {
      return (
        <a
          href={href}
          className={baseStyles}
          aria-label={ariaLabel}
          download={download}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={baseStyles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      className={baseStyles}
    >
      {children}
    </button>
  );
}
