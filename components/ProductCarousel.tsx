"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Lightbox } from "./Lightbox";

const AUTOPLAY_MS = 3000;

export function ProductCarousel({ products, label }: { products: Product[]; label: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(1);
  const [zoom, setZoom] = useState<number | null>(null);
  // Auto-slide is on unless the visitor pauses it (or their device asks for reduced motion).
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  // Temporary holds: pointer over the carousel, keyboard focus inside it, finger on it, off-screen.
  const holds = useRef({ hover: false, focus: false, touch: false, offscreen: true });
  const rootRef = useRef<HTMLDivElement>(null);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    const first = el.querySelector<HTMLElement>("li");
    if (first) setVisible(Math.max(1, Math.round(el.clientWidth / first.offsetWidth)));
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [update]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Only slide while the carousel is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      holds.current.offscreen = !entry.isIntersecting;
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = playing && !reducedMotion && zoom === null;

  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      const h = holds.current;
      if (h.hover || h.focus || h.touch || h.offscreen || document.hidden) return;
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= max - 4) {
        el.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      const first = el.querySelector<HTMLElement>("li");
      const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
      el.scrollBy({ left: first ? first.offsetWidth + gap : el.clientWidth, behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [autoplay]);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>("li");
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const step = first ? (first.offsetWidth + gap) * Math.max(1, visible) : el.clientWidth;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const images = products.map((p) => ({ src: p.imageLarge, alt: p.alt }));

  return (
    <div
      ref={rootRef}
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => (holds.current.hover = true)}
      onMouseLeave={() => (holds.current.hover = false)}
      onFocus={() => (holds.current.focus = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) holds.current.focus = false;
      }}
      onTouchStart={() => (holds.current.touch = true)}
      onTouchEnd={() => {
        // Give the visitor a moment after swiping before sliding again.
        window.setTimeout(() => (holds.current.touch = false), 4000);
      }}
    >
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label={`${label}: ${products.length} products. Scroll sideways or use the arrow buttons.`}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            scrollByPage(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            scrollByPage(-1);
          }
        }}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 pt-2 pb-4 md:-mx-2 md:scroll-px-2 md:gap-5 md:px-2"
      >
        {products.map((p, i) => (
          <li
            key={p.id}
            className="w-[78%] shrink-0 snap-start min-[480px]:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${products.length}`}
          >
            <ProductCard product={p} onZoom={() => setZoom(i)} sizes="(min-width: 1280px) 280px, (min-width: 768px) 33vw, (min-width: 480px) 50vw, 78vw" />
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center gap-4">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-brand-200/70" aria-hidden="true">
          <div
            className="h-full rounded-full bg-brand-700 transition-[width] duration-200"
            style={{ width: `${Math.max(8, (visible / products.length) * 100 + progress * (100 - (visible / products.length) * 100))}%` }}
          />
        </div>
        <div className="flex gap-2">
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? `Pause ${label} slideshow` : `Play ${label} slideshow`}
              aria-pressed={!playing}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-brand-800 shadow-soft transition hover:border-brand-700 hover:bg-brand-50"
            >
              {playing ? <Pause size={18} strokeWidth={2} aria-hidden="true" /> : <Play size={18} strokeWidth={2} aria-hidden="true" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            disabled={!canPrev}
            aria-label={`Previous ${label}`}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-brand-800 shadow-soft transition hover:border-brand-700 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={20} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            disabled={!canNext}
            aria-label={`Next ${label}`}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-brand-800 shadow-soft transition hover:border-brand-700 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      {zoom !== null && (
        <Lightbox images={images} index={zoom} onIndexChange={setZoom} onClose={() => setZoom(null)} label={`${label} images`} />
      )}
    </div>
  );
}
