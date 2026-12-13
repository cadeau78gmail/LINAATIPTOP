import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline-light" | "outline" | "white";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-xl font-semibold leading-none whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out motion-safe:hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-500 text-on-accent shadow-[0_6px_18px_rgb(245_129_63/0.28)] hover:bg-[#f07530] hover:shadow-[0_10px_24px_rgb(245_129_63/0.38)]",
  secondary: "bg-brand-800 text-white hover:bg-brand-700 shadow-[0_6px_18px_rgb(26_77_46/0.22)]",
  "outline-light": "border-2 border-white/40 bg-white/10 text-white hover:border-white hover:bg-white/20",
  outline: "border-2 border-brand-800/20 bg-white text-brand-800 hover:border-brand-700 hover:bg-brand-50",
  white: "bg-white text-accent-700 shadow-[0_6px_18px_rgb(0_0_0/0.15)] hover:bg-accent-50",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.95rem]",
  lg: "min-h-13 px-7 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function ButtonLink({
  variant,
  size,
  className = "",
  children,
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

export function Button({
  variant,
  size,
  className = "",
  children,
  type = "button",
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
