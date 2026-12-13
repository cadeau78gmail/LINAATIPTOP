"use client";

import Image from "next/image";
import { Maximize2, ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { useOrder } from "./order/OrderProvider";

export function ProductCard({
  product,
  onZoom,
  sizes = "(min-width: 1024px) 280px, (min-width: 640px) 45vw, 85vw",
}: {
  product: Product;
  onZoom?: () => void;
  sizes?: string;
}) {
  const { openOrder } = useOrder();

  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-out-soft focus-within:border-brand-500 hover:border-brand-500 hover:shadow-lift motion-safe:hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-cream to-brand-50/60">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes={sizes}
          className="object-contain p-3 transition-transform duration-500 ease-out-soft motion-safe:group-hover/card:scale-[1.04]"
        />
        {onZoom && (
          <button
            type="button"
            onClick={onZoom}
            aria-label={`View larger image of ${product.title}`}
            className="absolute inset-0 flex cursor-zoom-in items-start justify-end p-3"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-brand-800 opacity-0 shadow-soft transition-opacity group-hover/card:opacity-100 group-focus-within/card:opacity-100">
              <Maximize2 size={16} strokeWidth={2} aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate rounded-full bg-brand-50 px-2.5 py-1 text-[0.72rem] font-semibold tracking-wide text-brand-700">
            {product.tag}
          </span>
          <span className="shrink-0 text-xs font-semibold text-muted tabular-nums" aria-label={`Number ${product.num}`}>
            {product.num}
          </span>
        </div>

        <h3 className="line-clamp-2 min-h-[2.6em] font-display text-[1.06rem] leading-[1.3] font-semibold text-brand-800">
          {product.title}
        </h3>

        <div className="mt-auto flex min-h-8 items-center">
          {product.price ? (
            <p className="flex items-baseline gap-1.5">
              <span className="text-[0.72rem] font-semibold tracking-[0.12em] text-muted uppercase">PRICE :</span>{" "}
              <span className="font-display text-xl font-semibold text-accent-700 tabular-nums">{product.price}</span>
            </p>
          ) : (
            <p className="inline-flex items-center rounded-md border border-dashed border-accent-500/60 bg-accent-50 px-2.5 py-1 text-[0.78rem] font-semibold text-accent-700">
              Price on request
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => openOrder(product.id)}
          aria-label={`Order ${product.title}`}
          className="mt-1 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-4 text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-700"
        >
          <ShoppingCart size={18} strokeWidth={2} aria-hidden="true" />
          Order
        </button>
      </div>
    </article>
  );
}
