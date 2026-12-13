import type { Metadata } from "next";
import { BrandSection } from "@/components/BrandSection";
import { CategoryTabs, type CategoryTab } from "@/components/CategoryTabs";
import { ConsultancySection } from "@/components/ConsultancySection";
import { ContactSection } from "@/components/ContactSection";
import { CustomOrderBanner } from "@/components/CustomOrderBanner";
import { FeatureStrip } from "@/components/FeatureStrip";
import { Hero } from "@/components/Hero";
import { ProductCarousel } from "@/components/ProductCarousel";
import { ProductSection } from "@/components/ProductSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesGrid } from "@/components/ServicesGrid";
import { productsBy } from "@/data/products";
import { homeServices } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Tip Top Consultancy – Learning for change",
  description: "Empowering children through learning toys, books, flashcards, charts and other related consultancies.",
  path: "/",
});

const tabs: CategoryTab[] = [
  { label: "Learning Toys", target: "learning-toys", icon: "toys" },
  { label: "Learning Books", target: "learning-books", icon: "books" },
  { label: "Charts", target: "charts", icon: "charts" },
  { label: "ECD Aligned Materials", target: "learning-books", icon: "ecd" },
];

export default function HomePage() {
  const emailEnabled = Boolean(process.env.RESEND_API_KEY);

  return (
    <>
      <Hero />
      <CategoryTabs tabs={tabs} />

      <section id="services" aria-labelledby="services-title" className="bg-brand-50 py-16 md:py-24">
        <div className="container-site">
          <SectionHeading id="services-title" title="Products & Services" description="We have everything a child needs learn and grow." />
          <div className="mt-12">
            <ServicesGrid cards={homeServices} />
          </div>
        </div>
      </section>

      <FeatureStrip />

      <ProductSection id="learning-toys" title="Learning Toys" subtitle="Stimulating cognitive and emotional growth through play" tone="tint">
        <ProductCarousel products={productsBy("toys")} label="Learning Toys" />
      </ProductSection>

      <ProductSection id="learning-books" title="Learning Books" subtitle="Covering ECD syllabus">
        <ProductCarousel products={productsBy("books")} label="Learning Books" />
      </ProductSection>

      <ProductSection id="charts" title="Learning wall Charts" subtitle="Colorful, memory-boosting visual learning tools" tone="tint">
        <ProductCarousel products={productsBy("charts")} label="Learning wall Charts" />
      </ProductSection>

      <CustomOrderBanner />
      <ConsultancySection />
      <BrandSection />
      <ContactSection firstNamePlaceholder="Letter & Number Blocks set" emailEnabled={emailEnabled} />
    </>
  );
}
