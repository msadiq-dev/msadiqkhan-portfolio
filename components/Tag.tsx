import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  variant?: "default" | "accent";
  className?: string;
}

export function Tag({
  children,
  variant = "default",
  className = "",
}: TagProps) {
  const tone =
    variant === "accent"
      ? "border-[#00D9C0]/30 bg-[#00D9C0]/10 text-[#00D9C0]"
      : "border-[#1E2A3F] bg-[#080D17] text-[#8FA0B8]";

  return (
    <span
      className={`inline-flex max-w-full items-center rounded-md border px-2.5 py-1 font-mono text-xs font-medium whitespace-nowrap ${tone} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
