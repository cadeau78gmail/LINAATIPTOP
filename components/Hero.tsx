import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink, buttonClasses } from "./ui/Button";
import { ChatButton } from "./chat/ChatButton";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-[#286045] pt-[calc(var(--header-h)+2.5rem)] pb-16 md:pb-24 lg:pt-[calc(var(--header-h)+4rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:repeating-linear-gradient(45deg,rgb(255_255_255/0.04)_0_1px,transparent_1px_22px),radial-gradient(circle_at_18%_25%,rgb(255_255_255/0.1)_0%,transparent_28%),radial-gradient(circle_at_80%_70%,rgb(245_129_63/0.16)_0%,transparent_40%)]"
      />
      <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
        <div className="motion-safe:animate-[modal-in_0.7s_var(--ease-out-soft)]">
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.25rem,8.5vw,4.4rem)] lg:text-[clamp(3rem,5.2vw,4.4rem)] leading-[1.04] font-bold tracking-[-0.02em] text-white"
          >
            <span className="inline-block whitespace-nowrap">Where Learning</span>
            <br />
            Meets <em className="text-accent-500 not-italic">Fun !</em>
            <span className="mt-3 block text-[clamp(1.35rem,2.6vw,2rem)] leading-tight font-semibold tracking-normal text-white/90">
              One Child at a Time
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-white/90">
            Empowering children through learning toys, books, flashcards, charts and other related consultancies.
          </p>

          <div className="mt-8 grid max-w-lg gap-3 sm:grid-cols-2">
            <ButtonLink href="#services" variant="primary" size="lg">
              Explore Products
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </ButtonLink>
            <ChatButton className={buttonClasses("outline-light", "lg")}>Contact Us</ChatButton>
          </div>

          <dl className="mt-6 grid max-w-lg grid-cols-2 gap-3">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-center backdrop-blur-sm">
              <dt className="order-2 mt-2 text-[0.72rem] font-medium tracking-[0.1em] text-white/85 uppercase">Child-Friendly</dt>
              <dd className="order-1 font-display text-2xl leading-none font-semibold text-accent-300">100%</dd>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-center backdrop-blur-sm">
              <dt className="order-2 mt-2 text-[0.72rem] font-medium tracking-[0.1em] text-white/85 uppercase">Aligned Materials</dt>
              <dd className="order-1 font-display text-2xl leading-none font-semibold text-accent-300">ECD</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rotate-2 rounded-[2rem] border border-white/15 bg-white/5"
          />
          <div className="relative aspect-[2755/1950] overflow-hidden rounded-3xl border border-white/15 bg-white/10 shadow-[0_30px_80px_rgb(0_0_0/0.3)]">
            <Image
              src="/photos/linaa.jpeg"
              alt="Home learning scene"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1200px) 560px, (min-width: 1024px) 46vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
