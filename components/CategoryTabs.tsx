"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, ChevronDown, GraduationCap, LayoutGrid, Puzzle } from "lucide-react";

const icons = { toys: Puzzle, books: BookOpen, charts: LayoutGrid, ecd: GraduationCap } as const;

export type CategoryTab = { label: string; target: string; icon: keyof typeof icons };

/**
 * Category bar. Each tab jumps to a section on the current page. With `sticky`, it stays under
 * the header and highlights the section currently in view.
 */
export function CategoryTabs({ tabs, sticky = false }: { tabs: CategoryTab[]; sticky?: boolean }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!sticky) return;
    const ids = Array.from(new Set(tabs.map((t) => t.target)));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        setActive(ids.find((id) => visible.get(id)) ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sticky, tabs]);

  return (
    <div
      className={`z-30 border-b border-white/10 bg-brand-800 ${sticky ? "sticky top-[var(--header-h)] shadow-[0_8px_20px_rgb(0_0_0/0.12)]" : ""}`}
    >
      <nav aria-label="Product categories" className="container-site">
        <ul className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-3 md:mx-0 md:justify-center md:px-0">
          {tabs.map((tab) => {
            const Icon = icons[tab.icon];
            const isActive = active === tab.target && tabs.find((t) => t.target === tab.target) === tab;
            return (
              <li key={tab.label} className="shrink-0">
                <Link
                  href={`#${tab.target}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.92rem] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "border-accent-500 bg-accent-500 text-on-accent"
                      : "border-white/15 bg-white/5 text-white/90 hover:border-white/40 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  {tab.label}
                  <ChevronDown size={14} strokeWidth={2} aria-hidden="true" className="opacity-70" />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
