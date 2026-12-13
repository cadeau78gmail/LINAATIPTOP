import Image from "next/image";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";

export function BrandSection() {
  return (
    <section aria-label="About the brand" className="bg-brand-50 py-16 md:py-20">
      <Reveal className="container-site flex flex-col items-center text-center">
        <Image
          src={site.logo.big}
          alt="Tip Top Consultancy Logo"
          width={140}
          height={140}
          sizes="140px"
          className="size-[120px] rounded-full border-4 border-white object-cover shadow-card md:size-[140px]"
        />
        <p className="mt-5 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold text-brand-800">Tip Top Consultancy</p>
        <p className="mt-2 max-w-md text-[1.02rem] leading-relaxed text-muted">
          Empowering Children&apos;s Futures — one family, one school, one community at a time.
        </p>
      </Reveal>
    </section>
  );
}
