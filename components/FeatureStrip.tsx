import { CheckCircle2, MessageCircle, Package } from "lucide-react";
import { Reveal } from "./Reveal";

const features = [
  { icon: MessageCircle, title: "Order via WhatsApp", text: "Instant confirmation" },
  { icon: Package, title: "All Products", text: "Toys, Books, Charts, Consultancy" },
  { icon: CheckCircle2, title: "Custom Orders", text: "Describe what you need" },
];

export function FeatureStrip() {
  return (
    <section aria-label="Why order from us" className="bg-white">
      <div className="container-site py-8">
        <Reveal>
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-800 text-accent-300">
                  <Icon size={22} strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-snug">
                  <strong className="font-display text-[1.02rem] font-semibold text-brand-800">{title}</strong>
                  <span className="text-sm text-muted">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
