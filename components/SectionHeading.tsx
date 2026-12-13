import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
  as: H = "h2",
  id,
  className = "",
}: Props) {
  const centered = align === "center";
  return (
    <Reveal className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow && (
        <p
          className={`mb-3 inline-block rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.14em] uppercase ${
            tone === "light" ? "border-white/25 bg-white/10 text-accent-300" : "border-brand-200 bg-brand-50 text-brand-700"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <H
        id={id}
        className={`font-display text-[clamp(1.85rem,3.4vw,2.6rem)] leading-[1.15] font-semibold tracking-[-0.01em] text-balance ${
          tone === "light" ? "text-white" : "text-brand-800"
        }`}
      >
        {title}
      </H>
      {description && (
        <p className={`mt-3 text-[1.02rem] leading-relaxed text-pretty ${tone === "light" ? "text-white/85" : "text-muted"} ${centered ? "mx-auto" : ""} max-w-xl`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
