"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "./icons/BrandIcons";
import { validateContact, type ContactErrors } from "@/lib/contact";
import { buildContactMessage, whatsappLink, type ContactDetails } from "@/lib/whatsapp";
import { sendToWhatsApp } from "@/lib/openWhatsApp";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success"; via: "email" | "whatsapp"; whatsappUrl?: string }
  | { kind: "error"; message: string; whatsappUrl: string };

const empty: ContactDetails = { firstName: "", lastName: "", email: "", subject: "", country: "", message: "" };

const inputClass = (error?: string) =>
  `block w-full rounded-xl border bg-white/[0.08] px-4 py-3 text-[0.95rem] text-white placeholder:text-white/55 outline-none transition focus:border-accent-500 focus:bg-white/[0.12] focus:ring-3 focus:ring-accent-500/25 ${
    error ? "border-accent-300" : "border-white/20"
  }`;

export function ContactForm({ firstNamePlaceholder, emailEnabled }: { firstNamePlaceholder: string; emailEnabled: boolean }) {
  const uid = useId();
  const [values, setValues] = useState<ContactDetails>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [website, setWebsite] = useState(""); // honeypot

  const id = (k: string) => `${uid}-${k}`;
  const set = (k: keyof ContactDetails, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "loading") return;
    const { data, errors: errs } = validateContact(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(id(first))?.focus();
      return;
    }

    const waMessage = buildContactMessage(data);
    const waUrl = whatsappLink(waMessage);

    if (!emailEnabled) {
      // No email service configured: hand the message to WhatsApp instead.
      sendToWhatsApp(waMessage);
      setStatus({ kind: "success", via: "whatsapp", whatsappUrl: waUrl });
      setValues(empty);
      return;
    }

    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (res.ok && body.ok) {
        setStatus({ kind: "success", via: "email" });
        setValues(empty);
        return;
      }
      if (body.errors) setErrors(body.errors);
      setStatus({
        kind: "error",
        message: body.error || "We couldn't send your message right now.",
        whatsappUrl: waUrl,
      });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Please check your connection.", whatsappUrl: waUrl });
    }
  }

  return (
    <div className="rounded-3xl bg-gradient-to-br from-brand-800 to-brand-900 p-6 text-white shadow-lift sm:p-8">
      <h3 className="font-display text-[1.5rem] font-semibold">Send Us a Message</h3>
      <p className="mt-1 text-[0.95rem] text-white/80">We respond within 24 hours.</p>

      {status.kind === "success" ? (
        <div role="status" className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-10 text-center">
          <CheckCircle2 size={44} strokeWidth={2} aria-hidden="true" className="text-accent-300" />
          <p className="font-display text-xl font-semibold">Message Sent!</p>
          <p className="max-w-sm text-[0.95rem] text-white/85">
            {status.via === "email"
              ? "Thank you. We'll reply to your email within 24 hours."
              : "WhatsApp opened with your message. Tap Send in WhatsApp to deliver it."}
          </p>
          {status.whatsappUrl && (
            <a href={status.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-accent-300 underline underline-offset-4">
              WhatsApp didn&apos;t open? Tap here
            </a>
          )}
          <button
            type="button"
            onClick={() => setStatus({ kind: "idle" })}
            className="mt-2 inline-flex min-h-11 items-center rounded-xl border border-white/30 px-5 font-semibold transition hover:bg-white/10"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-4" aria-busy={status.kind === "loading"}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField id={id("firstName")} label="First Name" error={errors.firstName}>
              <input id={id("firstName")} type="text" autoComplete="given-name" placeholder={firstNamePlaceholder} value={values.firstName} onChange={(e) => set("firstName", e.target.value)} aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? id("firstName-err") : undefined} required className={inputClass(errors.firstName)} />
            </FormField>
            <FormField id={id("lastName")} label="Last Name" error={errors.lastName}>
              <input id={id("lastName")} type="text" autoComplete="family-name" placeholder="e.g. Cadeau" value={values.lastName} onChange={(e) => set("lastName", e.target.value)} aria-invalid={!!errors.lastName} aria-describedby={errors.lastName ? id("lastName-err") : undefined} required className={inputClass(errors.lastName)} />
            </FormField>
          </div>
          <FormField id={id("email")} label="Email Address" error={errors.email}>
            <input id={id("email")} type="email" autoComplete="email" placeholder="yourname@email.com" value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-err") : undefined} required className={inputClass(errors.email)} />
          </FormField>
          <FormField id={id("subject")} label="Subject" error={errors.subject}>
            <input id={id("subject")} type="text" placeholder="e.g. Product inquiry / Consultancy request" value={values.subject} onChange={(e) => set("subject", e.target.value)} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? id("subject-err") : undefined} required className={inputClass(errors.subject)} />
          </FormField>
          <FormField id={id("country")} label="Country" error={errors.country}>
            <input id={id("country")} type="text" autoComplete="country-name" placeholder="Rwanda / Uganda / Other" value={values.country} onChange={(e) => set("country", e.target.value)} aria-invalid={!!errors.country} aria-describedby={errors.country ? id("country-err") : undefined} required className={inputClass(errors.country)} />
          </FormField>
          <FormField id={id("message")} label="Your Message" error={errors.message}>
            <textarea id={id("message")} rows={5} placeholder="Tell us what you need — products, consultation, order, or partnership." value={values.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? id("message-err") : undefined} required className={`${inputClass(errors.message)} min-h-32 resize-y leading-relaxed`} />
          </FormField>

          {/* Honeypot: hidden from people, bots tend to fill it in */}
          <div aria-hidden="true" className="sr-only">
            <label htmlFor={id("website")}>Website</label>
            <input id={id("website")} type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </div>

          {status.kind === "error" && (
            <div role="alert" className="flex flex-col gap-3 rounded-xl border border-accent-300/60 bg-accent-700/25 p-4 text-[0.92rem]">
              <p className="flex items-start gap-2">
                <AlertCircle size={18} strokeWidth={2} aria-hidden="true" className="mt-0.5 shrink-0 text-accent-300" />
                {status.message}
              </p>
              <a
                href={status.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-lg bg-[#1f9d55] px-4 font-semibold text-white transition hover:bg-[#178a49]"
              >
                <WhatsAppIcon size={18} />
                Send it on WhatsApp instead
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={status.kind === "loading"}
            className="group mt-1 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-accent-500 px-6 text-base font-semibold text-on-accent transition hover:bg-[#f07530] disabled:cursor-wait disabled:opacity-80"
          >
            {status.kind === "loading" ? (
              <>
                <Loader2 size={18} strokeWidth={2} aria-hidden="true" className="animate-spin" />
                Sending…
              </>
            ) : (
              <>
                Send Message
                <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

function FormField({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.88rem] font-medium text-white/90">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-[0.82rem] font-medium text-accent-300">
          {error}
        </p>
      )}
    </div>
  );
}
