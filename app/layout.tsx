import type { Metadata, Viewport } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatProvider } from "@/components/chat/ChatProvider";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { OrderProvider } from "@/components/order/OrderProvider";
import { site, siteUrl } from "@/data/site";

// The original CSS uses Fredoka for all text and "Fredoka One" for the hero
// title. Google has folded Fredoka One into the Fredoka family, so one variable
// Fredoka font covers both.
const fredoka = Fredoka({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-fredoka",
  display: "swap",
});

const defaultTitle = "Tip Top Consultancy – Learning for change";
const defaultDescription =
  "Empowering children through learning toys, books, flashcards, charts and other related consultancies.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: defaultTitle,
    template: "%s",
  },
  description: defaultDescription,
  applicationName: site.name,
  verification: { google: site.googleSiteVerification },
  icons: {
    icon: [{ url: site.logo.nav, type: "image/jpeg" }],
    shortcut: [{ url: site.logo.nav, type: "image/jpeg" }],
    apple: [{ url: site.logo.big, type: "image/jpeg" }],
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    url: "/",
    locale: "en",
    images: [{ url: site.logo.big, width: 280, height: 280, alt: "Tip Top Consultancy Logo" }],
  },
  twitter: {
    card: "summary",
    title: defaultTitle,
    description: defaultDescription,
    images: [site.logo.big],
  },
};

export const viewport: Viewport = {
  themeColor: "#1a4d2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fredoka.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-lg bg-white px-4 py-2 font-semibold text-brand-800 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <ChatProvider>
          <OrderProvider>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <ChatWidget />
          </OrderProvider>
        </ChatProvider>
      </body>
    </html>
  );
}
