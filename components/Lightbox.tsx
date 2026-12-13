"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useModal } from "@/lib/useModal";

export type LightboxImage = { src: string; alt: string };

export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
  label = "Image viewer",
}: {
  images: LightboxImage[];
  index: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  useModal(true, onClose, ref);

  const count = images.length;
  const go = (delta: number) => onIndexChange((index + delta + count) % count);
  const img = images[index];

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="animate-fade-in fixed inset-0 z-[70] flex items-center justify-center bg-[rgb(6_16_10/0.94)] p-4"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 44) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <X size={22} strokeWidth={2} aria-hidden="true" />
      </button>

      {count > 1 && (
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous image"
          className="absolute left-3 z-10 inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
        >
          <ChevronLeft size={26} strokeWidth={2} aria-hidden="true" />
        </button>
      )}

      <div className="pointer-events-none relative h-[min(78dvh,820px)] w-[min(92vw,1100px)]">
        <Image key={img.src} src={img.src} alt={img.alt} fill sizes="92vw" className="animate-fade-in object-contain" />
      </div>

      {count > 1 && (
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next image"
          className="absolute right-3 z-10 inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
        >
          <ChevronRight size={26} strokeWidth={2} aria-hidden="true" />
        </button>
      )}

      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1 text-sm text-white/85" aria-live="polite">
        {index + 1} / {count}
      </p>
    </div>
  );
}
