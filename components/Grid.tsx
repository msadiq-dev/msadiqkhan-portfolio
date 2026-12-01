import type { ReactNode } from "react";

type GridVariant = "three" | "projects" | "contact";

interface GridProps {
  children: ReactNode;
  variant?: GridVariant;
  className?: string;
}

const variantClasses: Record<GridVariant, string> = {
  three: "grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3",
  projects: "grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-2",
  contact: "grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-2",
};

export function Grid({
  children,
  variant = "three",
  className = "",
}: GridProps) {
  return (
    <div
      className={`grid gap-6 ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
