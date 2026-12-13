import Image from "next/image";
import type { Metadata } from "next";
import { BookOpen, Palette, Sprout, Users } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesGrid } from "@/components/ServicesGrid";
import { aboutImage } from "@/data/site";
import { aboutServices } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Us - Tip Top Consultancy",
  description:
    "Tip Top Consultancy creates educational products and services that help children develop mental, social-emotional, and motor skills.",
  path: "/about",
});

const values = [
  { icon: BookOpen, title: "Curriculum-Aligned", text: "Tailored to ECD syllabus.", tone: "bg-brand-50 text-brand-700" },
  { icon: Sprout, title: "Holistic Learning", text: "Mental, social-emotional and motor skills.", tone: "bg-teal-50 text-teal-700" },
  { icon: Palette, title: "Creative & Engaging", text: "Materials children genuinely love.", tone: "bg-accent-50 text-accent-700" },
  { icon: Users, title: "Family-Centered", text: "Caregivers, teachers.", tone: "bg-purple-50 text-purple-700" },
];

export default function AboutPage() {
  const emailEnabled = Boolean(process.env.RESEND_API_KEY);

  return (
    <>
      <section id="about" aria-labelledby="about-title" className="bg-cream pt-[calc(var(--header-h)+3rem)] pb-16 md:pt-[calc(var(--header-h)+4.5rem)] md:pb-24">
        <div className="container-site grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative isolate">
            <div aria-hidden="true" className="absolute -inset-3 -z-10 -rotate-2 rounded-[2rem] bg-brand-200/60" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-brand-50 shadow-lift lg:aspect-[5/6]">
              <Image src={aboutImage.src} alt={aboutImage.alt} fill preload sizes="(min-width: 1024px) 560px, 92vw" className="object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand-900/35 via-transparent to-transparent" />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 id="about-title" className="font-display text-[clamp(1.9rem,3.6vw,2.7rem)] leading-[1.15] font-semibold text-balance text-brand-800">
              Dedicated to Children&apos;s Growth &amp; Development
            </h1>
            <p className="mt-5 text-[1.03rem] leading-relaxed text-muted">
              Tip Top Consultancy creates educational products and services that help children develop mental, social-emotional,
              and motor skills. Our child-friendly learning toys, readers, workbooks and consultancy services are designed to
              provide unparalleled learning outcomes to children and families.
            </p>
            <p className="mt-3 text-[1.03rem] leading-relaxed text-muted">
              Our child-friendly learning toys, readers, workbooks and consultancy services align with ECD and pre-school
              national curricula delivering unparalleled learning experiences to children and their families.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {values.map(({ icon: Icon, title, text, tone }) => (
                <li key={title} className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 shadow-soft">
                  <span aria-hidden="true" className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span>
                    <strong className="block font-display font-semibold text-brand-800">{title}</strong>
                    <span className="text-sm text-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="services" aria-labelledby="about-services-title" className="bg-brand-50 py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            id="about-services-title"
            title="Our Products & Services"
            description="We have everything a child needs to grow."
          />
          <div className="mt-12">
            <ServicesGrid cards={aboutServices} />
          </div>
        </div>
      </section>

      <ContactSection showOfficeLabels firstNamePlaceholder="e.g. Isabelle" emailEnabled={emailEnabled} />
    </>
  );
}
