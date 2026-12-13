"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Lightbox } from "./Lightbox";

export function ProductGrid({ products, label }: { products: Product[]; label: string }) {
  const [zoom, setZoom] = useState<number | null>(null);
  const images = products.map((p) => ({ src: p.imageLarge, alt: p.alt }));

  return (
    <>
      <ul className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4" aria-label={label}>
        {products.map((p, i) => (
          <li key={p.id}>
            <ProductCard
              product={p}
              onZoom={() => setZoom(i)}
              sizes="(min-width: 1280px) 280px, (min-width: 768px) 33vw, (min-width: 480px) 50vw, 100vw"
            />
          </li>
        ))}
      </ul>
      {zoom !== null && (
        <Lightbox images={images} index={zoom} onIndexChange={setZoom} onClose={() => setZoom(null)} label={`${label} images`} />
      )}
    </>
  );
}
