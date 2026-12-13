import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Home, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ChatButton } from "@/components/chat/ChatButton";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found - Tip Top Consultancy",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80dvh] items-center overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-[#286045] pt-[calc(var(--header-h)+3rem)] pb-20 text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:repeating-linear-gradient(45deg,rgb(255_255_255/0.04)_0_1px,transparent_1px_22px)]"
      />
      <div className="container-site flex flex-col items-center">
        <Image
          src={site.logo.big}
          alt="Tip Top Consultancy Logo"
          width={96}
          height={96}
          sizes="96px"
          className="size-24 rounded-full border-4 border-accent-500 object-cover shadow-lift"
        />
        <p className="mt-8 font-display text-[clamp(4rem,14vw,7rem)] leading-none font-semibold text-accent-300">404</p>
        <h1 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-semibold">This page could not be found</h1>
        <p className="mt-3 max-w-md text-white/85">
          The link may be old or mistyped. Head back home, browse the shop, or get in touch and we&apos;ll help.
        </p>
        <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/" variant="primary" size="lg">
            <Home size={18} strokeWidth={2} aria-hidden="true" />
            Back to Home
          </ButtonLink>
          <ButtonLink href="/shop" variant="outline-light" size="lg">
            Visit Shop
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </ButtonLink>
        </div>
        <ChatButton className="mt-6 inline-flex items-center gap-2 text-sm text-white/85 underline-offset-4 hover:text-white hover:underline">
          <MessageCircle size={16} strokeWidth={2} aria-hidden="true" />
          Contact Us
        </ChatButton>
      </div>
    </section>
  );
}
