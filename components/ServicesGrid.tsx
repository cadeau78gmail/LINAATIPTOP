import Link from "next/link";
import { ArrowRight, BookOpen, LayoutGrid, Puzzle, School } from "lucide-react";
import type { ServiceCard } from "@/data/services";
import { Reveal } from "./Reveal";

const icons = { toys: Puzzle, books: BookOpen, charts: LayoutGrid, consultancy: School };

const accents = {
  green: { bar: "from-brand-700 to-brand-500", chip: "bg-brand-50 text-brand-700 border-brand-200" },
  orange: { bar: "from-accent-600 to-accent-500", chip: "bg-accent-50 text-accent-700 border-accent-100" },
  teal: { bar: "from-teal-700 to-teal-500", chip: "bg-teal-50 text-teal-700 border-[#b8e8da]" },
  purple: { bar: "from-purple-700 to-purple-500", chip: "bg-purple-50 text-purple-700 border-[#d4c8ed]" },
};

export function ServicesGrid({ cards }: { cards: ServiceCard[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => {
        const Icon = icons[card.icon];
        const a = accents[card.accent];
        return (
          <Reveal as="li" key={card.title} delay={i * 80} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-[transform,box-shadow,border-color] duration-300 ease-out-soft hover:border-brand-500 hover:shadow-lift motion-safe:hover:-translate-y-1">
              <div className={`h-1.5 bg-gradient-to-r ${a.bar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6">
                <span className={`mb-4 inline-flex size-12 items-center justify-center rounded-xl border ${a.chip} transition-transform duration-300 motion-safe:group-hover:-rotate-6`}>
                  <Icon size={22} strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="font-display text-[1.2rem] leading-tight font-semibold text-brand-800">{card.title}</h3>
                <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">{card.text}</p>
                <Link
                  href={card.href}
                  className="mt-5 inline-flex items-center gap-1.5 self-start rounded font-semibold text-brand-700 transition-colors after:absolute after:inset-0 hover:text-brand-800"
                >
                  {card.linkLabel}
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}
