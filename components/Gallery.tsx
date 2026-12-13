"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox, type LightboxImage } from "./Lightbox";

/** Photo mosaic: first image large, the rest in a 2x2 grid. Click any photo to open it full screen. */
export function Gallery({ images, label }: { images: LightboxImage[]; label: string }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4" aria-label={label}>
        {images.map((img, i) => (
          <li key={img.src} className={i === 0 ? "col-span-2" : ""}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${img.alt}`}
              className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-brand-50 shadow-soft ${
                i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 560px, 92vw" : "(min-width: 1024px) 280px, 46vw"}
                className="object-cover transition-transform duration-500 ease-out-soft motion-safe:group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <Lightbox images={images} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} label={`${label} photos`} />
      )}
    </>
  );
}
