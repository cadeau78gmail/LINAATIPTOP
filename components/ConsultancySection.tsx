import { ArrowRight, CheckCircle2 } from "lucide-react";
import { consultancyImages } from "@/data/site";
import { Gallery } from "./Gallery";
import { Reveal } from "./Reveal";
import { buttonClasses } from "./ui/Button";
import { ChatButton } from "./chat/ChatButton";

const points = [
  "Child right and protection",
  "Positive parenting workshops",
  "Custom manuals and reference materials",
  "Social inclusion and diversity",
  "Capacity building",
];

export function ConsultancySection() {
  return (
    <section id="consultancy" aria-labelledby="consultancy-title" className="bg-white py-16 md:py-24">
      <div className="container-site grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="mb-3 inline-block rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
            Expert Guidance
          </p>
          <h2 id="consultancy-title" className="font-display text-[clamp(1.85rem,3.4vw,2.6rem)] leading-[1.15] font-semibold text-brand-800">
            Consultancy Services
          </h2>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-muted">
            Our consultancy program enriches the &quot;Learn for Change&quot; initiative by empowering the adults who support a
            child&apos;s life — parents, teachers, and caregivers — to foster healthy development
          </p>
          <ul className="mt-6 grid gap-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[1rem] text-ink-soft">
                <CheckCircle2 size={20} strokeWidth={2} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-500" />
                {p}
              </li>
            ))}
          </ul>
          <ChatButton draft="I would like to request a consultation." className={buttonClasses("primary", "lg", "mt-8")}>
            Request Consultation
            <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </ChatButton>
        </Reveal>

        <Reveal delay={120}>
          <Gallery images={consultancyImages} label="Consultancy" />
        </Reveal>
      </div>
    </section>
  );
}
