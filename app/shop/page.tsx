import type { Metadata } from "next";
import { CategoryTabs, type CategoryTab } from "@/components/CategoryTabs";
import { CustomOrderBanner } from "@/components/CustomOrderBanner";
import { FeatureStrip } from "@/components/FeatureStrip";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductSection } from "@/components/ProductSection";
import { SectionHeading } from "@/components/SectionHeading";
import { productsBy } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Shop - Tip Top Consultancy",
  description: "Browse our complete collection of educational books, learning toys, and flashcards. Order online!",
  path: "/shop",
});

const tabs: CategoryTab[] = [
  { label: "Learning Toys", target: "toys", icon: "toys" },
  { label: "Educational Books", target: "books", icon: "books" },
  { label: "Charts & Flashcards", target: "charts", icon: "charts" },
];

// Sections sit under the sticky header and the sticky category bar.
const belowStickyBars = "scroll-mt-[calc(var(--header-h)+5.5rem)]";

export default function ShopPage() {
  const toys = productsBy("toys");
  const books = productsBy("books");
  const charts = productsBy("charts");

  return (
    <>
      <section
        aria-labelledby="shop-title"
        className="relative isolate overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-[#286045] pt-[calc(var(--header-h)+3.5rem)] pb-14 text-center md:pt-[calc(var(--header-h)+5rem)] md:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_72%_38%,rgb(245_129_63/0.14)_0%,transparent_52%),radial-gradient(circle_at_18%_72%,rgb(61_166_104/0.2)_0%,transparent_46%)]"
        />
        <div className="container-site">
          <h1 id="shop-title" className="font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-tight font-semibold tracking-[-0.01em] text-white">
            All Products in One Place
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-[1.05rem] leading-relaxed text-white/85">
            Browse our complete collection of educational books, learning toys, and flashcards. Order online!
          </p>
        </div>
      </section>

      <CategoryTabs tabs={tabs} sticky />
      <FeatureStrip />

      <section id="all-products" aria-labelledby="all-products-title" className={`bg-cream pt-14 md:pt-20 ${belowStickyBars}`}>
        <div className="container-site">
          <SectionHeading
            id="all-products-title"
            title="Browse All Products"
            description="Educational books, learning toys, wall charts, and flashcards — everything aligned with ECD curriculum and designed for childhood development."
          />
        </div>
      </section>

      <ProductSection
        id="toys"
        title="Learning Toys"
        subtitle="Stimulating cognitive and emotional growth through play."
        headingLevel="h3"
        tone="white"
        className={`bg-cream! ${belowStickyBars}`}
      >
        <ProductGrid products={toys} label="Learning Toys" />
      </ProductSection>

      <ProductSection
        id="books"
        title="Educational Books"
        subtitle="Child-friendly books and readers aligned with ECD syllabus."
        headingLevel="h3"
        tone="tint"
        className={belowStickyBars}
      >
        <ProductGrid products={books} label="Educational Books" />
      </ProductSection>

      <ProductSection
        id="charts"
        title="Charts & Flashcards"
        subtitle="Colorful, memory-boosting visual learning tools."
        headingLevel="h3"
        className={`bg-cream! ${belowStickyBars}`}
      >
        <ProductGrid products={charts} label="Charts & Flashcards" />
      </ProductSection>

      <CustomOrderBanner />
    </>
  );
}
