import type { ReactNode } from "react";

export function BentoCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <article className={`bento-card ${className}`}>{children}</article>;
}
