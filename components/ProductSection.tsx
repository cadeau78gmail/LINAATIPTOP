import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** A titled block of products (used for each category on Home and Shop). */
export function ProductSection({
  id,
  title,
  subtitle,
  count,
  tone = "white",
  headingLevel = "h2",
  className = "",
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  count?: number;
  tone?: "white" | "tint";
  headingLevel?: "h2" | "h3";
  className?: string;
  children: ReactNode;
}) {
  const H = headingLevel;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${tone === "tint" ? "bg-brand-50" : "bg-white"} py-14 md:py-20 ${className}`}>
      <div className="container-site">
        <Reveal className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <H id={`${id}-title`} className="font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-semibold text-brand-800">
              {title}
            </H>
            <p className="mt-1.5 max-w-xl text-[1rem] text-muted">{subtitle}</p>
          </div>
          {typeof count === "number" && (
            <p className="shrink-0 text-sm font-medium text-muted">
              {count} {count === 1 ? "item" : "items"}
            </p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
