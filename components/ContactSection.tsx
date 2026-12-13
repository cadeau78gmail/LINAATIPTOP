import { ArrowRight, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import type { ReactNode } from "react";
import { offices, site } from "@/data/site";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { ChatButton } from "./chat/ChatButton";
import { ContactForm } from "./ContactForm";
import { FacebookIcon, WhatsAppIcon, YouTubeIcon } from "./icons/BrandIcons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ContactSection({
  showOfficeLabels = false,
  firstNamePlaceholder,
  emailEnabled,
}: {
  showOfficeLabels?: boolean;
  firstNamePlaceholder: string;
  emailEnabled: boolean;
}) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-cream py-16 md:py-24">
      <div className="container-site">
        <SectionHeading
          id="contact-title"
          title="We'd Love to Hear from You"
          description="Reach out to our offices in Rwanda or Uganda to learn more about our products, request a consultation, or place an order."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
          <Reveal className="grid min-w-0 grid-cols-1 content-start gap-5">
            {offices.map((office) => (
              <div key={office.id} className="rounded-2xl border border-line bg-white p-6 shadow-soft">
                <h3 className="flex items-center gap-2 font-display text-[1.2rem] font-semibold text-brand-800">
                  <MapPin size={20} strokeWidth={2} aria-hidden="true" className="text-accent-600" />
                  {office.heading}
                </h3>
                {showOfficeLabels && <p className="mt-0.5 pl-7 text-sm text-muted">{office.sub}</p>}
                <dl className="mt-4 grid gap-3.5">
                  <ContactRow icon={<MapPin size={18} strokeWidth={2} />} label="Address">
                    {office.address}
                  </ContactRow>
                  <ContactRow icon={<Phone size={18} strokeWidth={2} />} label="Phone">
                    {office.phones.map((p, i) => (
                      <span key={p.tel}>
                        {i > 0 && " / "}
                        <a href={`tel:${p.tel}`} className="rounded underline-offset-4 hover:text-brand-700 hover:underline">
                          {p.display}
                        </a>
                      </span>
                    ))}
                  </ContactRow>
                  {office.whatsapp && (
                    <ContactRow icon={<WhatsAppIcon size={18} />} label="WhatsApp">
                      <ChatButton className="rounded text-left underline-offset-4 hover:text-brand-700 hover:underline">
                        {WHATSAPP_DISPLAY}
                      </ChatButton>
                    </ContactRow>
                  )}
                  <ContactRow icon={<Mail size={18} strokeWidth={2} />} label="Email">
                    <a href={`mailto:${site.email}`} className="rounded break-all underline-offset-4 hover:text-brand-700 hover:underline">
                      {site.email}
                    </a>
                  </ContactRow>
                </dl>
              </div>
            ))}

            <div className="rounded-2xl bg-gradient-to-br from-brand-800 to-brand-700 p-6 text-white shadow-card">
              <h3 className="flex items-center gap-2 font-display text-[1.25rem] font-semibold">
                <Smartphone size={20} strokeWidth={2} aria-hidden="true" className="text-accent-300" />
                Follow Us Online
              </h3>
              <p className="mt-0.5 pl-7 text-sm text-white/80">Stay connected with Tip Top Consultancy</p>
              <ul className="mt-5 grid gap-3">
                <SocialLink
                  href={site.social.facebook}
                  external
                  icon={<FacebookIcon size={20} />}
                  iconClass="bg-[#1877f2]"
                  title="Facebook Page"
                  text="Follow us on Facebook"
                  cta="Click to visit"
                />
                <SocialLink
                  href={site.social.youtube}
                  external
                  icon={<YouTubeIcon size={20} />}
                  iconClass="bg-[#d92d20]"
                  title="YouTube Channel"
                  text="Watch our educational videos and tutorials"
                  cta="Subscribe now"
                />
                <SocialLink
                  href={`mailto:${site.email}`}
                  icon={<Mail size={20} strokeWidth={2} />}
                  iconClass="bg-accent-700"
                  title="Email Us"
                  text={site.email}
                  cta="Send a message"
                />
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120} className="min-w-0 self-start lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <ContactForm firstNamePlaceholder={firstNamePlaceholder} emailEnabled={emailEnabled} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3.5">
      <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        {icon}
      </span>
      <div className="min-w-0 pt-0.5">
        <dt className="text-sm font-semibold text-brand-800">{label}</dt>
        <dd className="text-[0.95rem] leading-relaxed text-ink-soft">{children}</dd>
      </div>
    </div>
  );
}

function SocialLink({
  href,
  external,
  icon,
  iconClass,
  title,
  text,
  cta,
}: {
  href: string;
  external?: boolean;
  icon: ReactNode;
  iconClass: string;
  title: string;
  text: string;
  cta: string;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center gap-4 rounded-xl border border-white/15 bg-white/10 p-3.5 transition hover:border-white/40 hover:bg-white/15"
      >
        <span aria-hidden="true" className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-white ${iconClass}`}>
          {icon}
        </span>
        <span className="flex min-w-0 flex-col leading-snug">
          <strong className="font-semibold">{title}</strong>
          <span className="text-sm break-words text-white/80">{text}</span>
          <em className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-accent-300 not-italic">
            {cta}
            <ArrowRight size={12} strokeWidth={2.5} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
          </em>
        </span>
      </a>
    </li>
  );
}
