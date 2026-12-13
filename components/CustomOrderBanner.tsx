"use client";

import { ArrowRight, ClipboardList } from "lucide-react";
import { useOrder } from "./order/OrderProvider";
import { Reveal } from "./Reveal";

export function CustomOrderBanner() {
  const { openCustomOrder } = useOrder();
  return (
    <section aria-labelledby="custom-order-title" className="bg-cream py-14 md:py-20">
      <div className="container-site">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-accent-700 px-6 py-10 text-white shadow-lift sm:px-10 md:flex md:items-center md:justify-between md:gap-10 md:px-14 md:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -right-20 size-80 rounded-full bg-accent-500/45 blur-3xl"
            />
            <div className="relative max-w-2xl">
              <p className="mb-3 inline-block rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold tracking-[0.14em] uppercase">
                Can&apos;t find what you need?
              </p>
              <h2 id="custom-order-title" className="font-display text-[clamp(1.8rem,3vw,2.4rem)] leading-tight font-semibold">
                Order Any Product You Want
              </h2>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-white/95">
                Don&apos;t see exactly what you&apos;re looking for? Tell us what you need and we&apos;ll source it for you — any
                curriculum book, toy, or chart. We&apos;re here to help.
              </p>
            </div>
            <button
              type="button"
              onClick={openCustomOrder}
              className="group relative mt-7 inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-white px-7 font-semibold text-accent-700 shadow-[0_6px_18px_rgb(0_0_0/0.18)] transition hover:bg-accent-50 motion-safe:hover:-translate-y-0.5 sm:w-auto md:mt-0 md:shrink-0"
            >
              <ClipboardList size={20} strokeWidth={2} aria-hidden="true" />
              Place a Custom Order
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
