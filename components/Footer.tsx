import Image from "next/image";
import Link from "next/link";
import { Globe, Mail } from "lucide-react";
import { FacebookIcon, YouTubeIcon } from "./icons/BrandIcons";
import { ChatButton } from "./chat/ChatButton";
import { phones, site } from "@/data/site";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Buy Online", href: "/shop" },
];

const productLinks = [
  { label: "All Products", href: "/shop#all-products" },
  { label: "Learning Toys", href: "/shop#toys" },
  { label: "Learning Books", href: "/shop#books" },
  { label: "Charts & Flashcards", href: "/shop#charts" },
];

const linkClass =
  "inline-flex min-h-8 items-center rounded text-[0.95rem] text-white/75 transition-colors hover:text-accent-300";

export function Footer() {
  return (
    <footer className="bg-brand-900 text-white">
      <div className="container-site pt-16 pb-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <Image
              src={site.logo.footer}
              alt="Tip Top Consultancy"
              width={50}
              height={50}
              sizes="50px"
              className="size-[50px] rounded-full border-2 border-accent-500 object-cover"
            />
            <p className="mt-4 font-display text-lg font-semibold">Tip Top Consultancy</p>
            <p className="mt-2 max-w-xs text-[0.95rem] leading-relaxed text-white/70">
              Empowering children through quality educational products, learning tools, and expert consultancy services.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Social links">
              <li>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white/85 transition hover:border-accent-500 hover:text-white">
                  <FacebookIcon size={14} />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white/85 transition hover:border-accent-500 hover:text-white">
                  <YouTubeIcon size={14} />
                  <span>YouTube</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm text-white/85 transition hover:border-accent-500 hover:text-white">
                  <Mail size={14} strokeWidth={2} aria-hidden="true" />
                  <span>Email Us</span>
                </a>
              </li>
            </ul>
          </div>

          <nav aria-labelledby="footer-nav">
            <h2 id="footer-nav" className="text-xs font-semibold tracking-[0.16em] text-accent-300 uppercase">Navigation</h2>
            <ul className="mt-4 space-y-1.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <ChatButton className={linkClass}>Contact Us</ChatButton>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-products">
            <h2 id="footer-products" className="text-xs font-semibold tracking-[0.16em] text-accent-300 uppercase">Products</h2>
            <ul className="mt-4 space-y-1.5">
              {productLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-accent-300 uppercase">Contact</h2>
            <dl className="mt-4 space-y-3 text-[0.95rem]">
              <div>
                <dt className="font-semibold text-white">Rwanda</dt>
                <dd>
                  <a href={`tel:${phones.rwanda.tel}`} className={linkClass}>{phones.rwanda.display}</a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Uganda</dt>
                <dd>
                  <a href={`tel:${phones.uganda.tel}`} className={linkClass}>{phones.uganda.display}</a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>{site.email}</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Tip Top Consultancy. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            Empowering children&apos;s futures across the world
            <Globe size={16} strokeWidth={2} aria-hidden="true" className="text-accent-300" />
          </p>
        </div>
      </div>
    </footer>
  );
}
