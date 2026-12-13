import type { Metadata } from "next";
import { site } from "@/data/site";

const ogImage = { url: site.logo.big, width: 280, height: 280, alt: "Tip Top Consultancy Logo" };

/** Per-page title/description plus matching Open Graph and Twitter tags (logo as the share image). */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [site.logo.big],
    },
  };
}
