"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { mainNav, site } from "@/data/site";
import { useModal } from "@/lib/useModal";
import { ChatButton } from "./chat/ChatButton";

/** Pages whose first section is dark green, so the header can start transparent. */
const DARK_HERO_PATHS = new Set(["/", "/shop"]);
const SPY_SECTIONS = ["services"];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [openedOn, setOpenedOn] = useState(pathname);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the mobile menu after navigating to another page.
  if (openedOn !== pathname) {
    setOpenedOn(pathname);
    setMenuOpen(false);
    setActiveSection(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight "Services" while that section is on screen (home page only).
  useEffect(() => {
    if (pathname !== "/") return;
    const els = SPY_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        const current = SPY_SECTIONS.find((id) => visible.get(id)) ?? null;
        setActiveSection(current);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [menuOpen]);

  useModal(menuOpen, () => setMenuOpen(false), panelRef);

  const solid = scrolled || menuOpen || !DARK_HERO_PATHS.has(pathname);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return pathname === "/" && activeSection === href.slice(2);
    if (href === "/") return pathname === "/" && activeSection === null;
    return pathname === href;
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid
          ? "border-b border-white/10 bg-brand-800/95 shadow-[0_8px_30px_rgb(0_0_0/0.18)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div ref={panelRef}>
        <div className="container-site flex h-[var(--header-h)] items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3 rounded-full" aria-label="Tip Top Consultancy, home">
            <span className="relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-accent-500 bg-white">
              <Image src={site.logo.nav} alt="Logo" fill sizes="44px" className="object-cover" preload />
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate font-display text-[1.08rem] font-semibold text-white">Tip Top Consultancy</span>
              <span className="text-[0.66rem] font-semibold tracking-[0.2em] text-accent-300 uppercase">Learn for change</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(item.href);
                if (item.cta) {
                  return (
                    <li key={item.href} className="ml-2">
                      <ChatButton className="inline-flex min-h-10 items-center rounded-lg bg-accent-500 px-4 text-[0.92rem] font-semibold text-on-accent transition hover:bg-[#f07530] motion-safe:hover:-translate-y-px">
                        {item.label}
                      </ChatButton>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? (item.href.includes("#") ? "location" : "page") : undefined}
                      className={`relative inline-flex min-h-10 items-center rounded-lg px-3 text-[0.94rem] font-medium transition-colors ${
                        active ? "text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent-500 transition-transform duration-300 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl border-2 border-white/30 text-white transition hover:border-accent-500 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          hidden={!menuOpen}
          className="animate-fade-in max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-t border-white/10 bg-brand-800 lg:hidden"
        >
          <nav aria-label="Mobile" className="container-site py-3">
            <ul className="flex flex-col">
              {mainNav.map((item) => {
                const active = isActive(item.href);
                if (item.cta) {
                  return (
                    <li key={item.href} className="border-b border-white/10 last:border-b-0">
                      <ChatButton
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-13 w-full items-center justify-between rounded-lg px-2 text-left text-[1.05rem] font-medium text-accent-300"
                      >
                        {item.mobileLabel}
                      </ChatButton>
                    </li>
                  );
                }
                return (
                  <li key={item.href} className="border-b border-white/10 last:border-b-0">
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-13 items-center justify-between rounded-lg px-2 text-[1.05rem] font-medium transition-colors ${
                        active ? "text-white" : "text-white/85 hover:text-white"
                      }`}
                    >
                      {item.mobileLabel}
                      {active && <span aria-hidden="true" className="size-2 rounded-full bg-accent-500" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
      {menuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
          className="fixed inset-x-0 top-[var(--header-h)] bottom-0 -z-10 bg-black/40 lg:hidden"
        />
      )}
    </header>
  );
}
