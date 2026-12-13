"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2 } from "lucide-react";

/** "Order Sent!" state, shown inside the order dialog after WhatsApp opens. */
export function SuccessModal({
  titleId,
  whatsappUrl,
  onClose,
}: {
  titleId: string;
  whatsappUrl: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  return (
    <div className="flex flex-col items-center gap-3 px-6 pt-12 pb-8 text-center sm:px-10" data-testid="order-success" data-whatsapp-url={whatsappUrl}>
      <span className="inline-flex size-18 items-center justify-center rounded-full bg-brand-50 text-brand-700 motion-safe:animate-[modal-in_0.45s_var(--ease-out-soft)]">
        <CheckCircle2 size={40} strokeWidth={2} aria-hidden="true" />
      </span>
      <h2 id={titleId} className="mt-2 font-display text-2xl font-semibold text-brand-800">
        Order Sent!
      </h2>
      <p className="max-w-xs text-[0.95rem] leading-relaxed text-muted">
        Your order has been sent via WhatsApp. We will confirm your delivery shortly.
      </p>
      <p className="text-sm font-semibold text-brand-700">Thank you for choosing Tip Top Consultancy!</p>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-800 px-8 font-semibold text-white transition hover:bg-brand-700"
      >
        Close
      </button>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 text-sm text-brand-700 underline underline-offset-4 hover:text-brand-800"
      >
        WhatsApp didn&apos;t open? Tap here
      </a>
    </div>
  );
}
