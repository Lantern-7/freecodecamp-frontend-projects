
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
}

export function Card({
  children,
  interactive = false,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`
        overflow-hidden rounded-sm border border-border bg-surface
        ${interactive ? "transition-colors hover:border-accent/60" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
