"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Minus, Package, Plus, Send, ShoppingCart, Truck, X } from "lucide-react";
import { WhatsAppIcon } from "../icons/BrandIcons";
import { SuccessModal } from "./SuccessModal";
import type { OrderState } from "./OrderProvider";
import { categoryOrder, getProduct, productOptionLabel, productsBy } from "@/data/products";
import { countries } from "@/data/countries";
import { site, siteUrl } from "@/data/site";
import { buildOrderMessage } from "@/lib/whatsapp";
import { sendToWhatsApp } from "@/lib/openWhatsApp";
import { useChat } from "../chat/ChatProvider";
import { useModal } from "@/lib/useModal";

const CUSTOM = "custom";

const groupLabels = {
  toys: "Learning Toys",
  books: "Learning Books",
  charts: "Charts & Flashcards",
} as const;

type Fields = {
  firstName: string;
  lastName: string;
  phone: string;
  whatsapp: string;
  country: string;
  address: string;
  product: string;
  quantity: number;
  extra: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

function isPhone(v: string) {
  const digits = v.replace(/\D/g, "");
  return /^[+\d][\d\s().-]*$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15;
}

function validate(f: Fields, custom: boolean): Errors {
  const e: Errors = {};
  if (!f.firstName.trim()) e.firstName = "Please enter your first name.";
  if (!f.lastName.trim()) e.lastName = "Please enter your last name.";
  if (!f.phone.trim()) e.phone = "Please enter your phone number.";
  else if (!isPhone(f.phone)) e.phone = "Please enter a valid phone number.";
  if (!f.whatsapp.trim()) e.whatsapp = "Please enter your WhatsApp number.";
  else if (!isPhone(f.whatsapp)) e.whatsapp = "Please enter a valid WhatsApp number.";
  if (!f.country) e.country = "Please select your country.";
  if (!f.address.trim()) e.address = "Please enter your delivery address.";
  if (!f.product) e.product = "Please choose a product.";
  if (!Number.isInteger(f.quantity) || f.quantity < 1 || f.quantity > 99) e.quantity = "Quantity must be between 1 and 99.";
  if (custom && f.product === CUSTOM && !f.extra.trim()) e.extra = "Please describe the product you need.";
  return e;
}

const inputBase =
  "block w-full rounded-xl border-[1.5px] bg-cream px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-muted/70 transition-colors outline-none focus:border-brand-700 focus:bg-white focus:ring-3 focus:ring-brand-700/15";

function inputClass(error?: string) {
  return `${inputBase} ${error ? "border-accent-600 bg-accent-50" : "border-line"}`;
}

export function OrderModal({ state, onClose }: { state: Extract<OrderState, { open: true }>; onClose: () => void }) {
  const pathname = usePathname();
  const { openChat } = useChat();
  const uid = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const [fields, setFields] = useState<Fields>({
    firstName: "",
    lastName: "",
    phone: "",
    whatsapp: "",
    country: "",
    address: "",
    product: state.mode === "product" ? state.productId : CUSTOM,
    quantity: 1,
    extra: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  useModal(true, onClose, panelRef, { initialFocusRef: firstFieldRef });

  const isCustom = fields.product === CUSTOM;
  const product = isCustom ? undefined : getProduct(fields.product);

  const preview = useMemo(
    () =>
      product
        ? { image: product.imageLarge, alt: product.alt, cat: product.label, name: product.name, desc: product.description }
        : {
            image: site.logo.modal,
            alt: "Tip Top Consultancy Logo",
            cat: "Any Product",
            name: "Custom Order",
            desc: "Describe any product you want in the form — we'll source it and deliver it to you!",
          },
    [product],
  );

  const subtitle =
    pathname === "/shop" ? "Fill in your details — we deliver to you free!" : "Fill in your details below to place your order.";

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const id = (name: string) => `${uid}-${name}`;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(fields, state.mode === "custom" || isCustom);
    setErrors(errs);
    const firstError = (Object.keys(errs) as (keyof Fields)[])[0];
    if (firstError) {
      const el = panelRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstError))}`);
      el?.focus();
      return;
    }
    const message = buildOrderMessage(
      {
        firstName: fields.firstName.trim(),
        lastName: fields.lastName.trim(),
        phone: fields.phone.trim(),
        whatsapp: fields.whatsapp.trim(),
        country: fields.country,
        address: fields.address.trim(),
        product: product ? `${product.name} (No. ${product.num})` : "Custom / Not listed",
        quantity: fields.quantity,
        extra: fields.extra,
        custom: isCustom,
      },
      siteUrl(),
    );
    setSentUrl(sendToWhatsApp(message));
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-4" role="presentation">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close order form"
        onClick={onClose}
        className="animate-fade-in absolute inset-0 cursor-default bg-[rgb(10_26_16/0.78)] backdrop-blur-sm"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={sentUrl ? `${uid}-success-title` : `${uid}-title`}
        className={`animate-modal-in relative flex max-h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-[0_32px_80px_rgb(0_0_0/0.4)] sm:max-h-[calc(100dvh-2rem)] sm:rounded-3xl ${
          sentUrl ? "max-w-md rounded-t-3xl" : "max-w-[940px] rounded-t-3xl"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 inline-flex size-10 items-center justify-center rounded-full bg-black/5 text-ink transition hover:bg-black/10 md:bg-white/90"
        >
          <X size={20} strokeWidth={2} aria-hidden="true" />
        </button>

        {sentUrl ? (
          <SuccessModal titleId={`${uid}-success-title`} whatsappUrl={sentUrl} onClose={onClose} />
        ) : (
          <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto overscroll-contain md:grid-cols-[300px_minmax(0,1fr)]">
            {/* Product preview */}
            <aside className="flex flex-col gap-5 bg-gradient-to-br from-brand-800 to-brand-700 p-5 text-white md:p-6">
              <div className="flex items-center gap-4 md:block">
                <div className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-2xl bg-white md:w-full">
                  <Image
                    key={preview.image}
                    src={preview.image}
                    alt={preview.alt}
                    fill
                    sizes="(min-width: 768px) 252px, 112px"
                    className="object-contain p-2"
                  />
                </div>
                <div className="min-w-0 pr-10 md:mt-5 md:pr-0">
                  <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-accent-300 uppercase">{preview.cat}</p>
                  <h3 className="mt-1 font-display text-lg leading-snug font-semibold md:text-xl">{preview.name}</h3>
                  <p className="mt-2 hidden text-[0.92rem] leading-relaxed text-white/90 md:block">{preview.desc}</p>
                </div>
              </div>
              <ul className="mt-auto hidden gap-2.5 md:grid">
                <TrustItem icon={<Truck size={18} strokeWidth={2} />}>Delivery</TrustItem>
                <TrustItem icon={<Package size={18} strokeWidth={2} />}>Fast Dispatch</TrustItem>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openChat();
                    }}
                    className="flex w-full items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-left text-[0.92rem] transition hover:bg-white/20"
                  >
                    <WhatsAppIcon size={18} />
                    WhatsApp Support
                  </button>
                </li>
              </ul>
            </aside>

            {/* Form */}
            <div className="p-5 sm:p-7 md:p-8">
              <div className="mb-6 flex items-start gap-3.5 border-b border-line pb-5 pr-10">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-700">
                  <ShoppingCart size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <h2 id={`${uid}-title`} className="font-display text-[1.45rem] leading-tight font-semibold text-brand-800">
                    Place Your Order
                  </h2>
                  <p className="mt-1 text-[0.92rem] text-muted">{subtitle}</p>
                </div>
              </div>

              <form noValidate onSubmit={onSubmit} className="grid grid-cols-1 gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id={id("firstName")} label="First Name" required error={errors.firstName}>
                    <input
                      ref={firstFieldRef}
                      id={id("firstName")}
                      type="text"
                      autoComplete="given-name"
                      placeholder="e.g. Jean Paul"
                      value={fields.firstName}
                      onChange={(e) => set("firstName", e.target.value)}
                      aria-invalid={!!errors.firstName}
                      aria-describedby={errors.firstName ? id("firstName-err") : undefined}
                      className={inputClass(errors.firstName)}
                    />
                  </Field>
                  <Field id={id("lastName")} label="Last Name" required error={errors.lastName}>
                    <input
                      id={id("lastName")}
                      type="text"
                      autoComplete="family-name"
                      placeholder="e.g. Mugisha"
                      value={fields.lastName}
                      onChange={(e) => set("lastName", e.target.value)}
                      aria-invalid={!!errors.lastName}
                      aria-describedby={errors.lastName ? id("lastName-err") : undefined}
                      className={inputClass(errors.lastName)}
                    />
                  </Field>
                </div>

                <Field id={id("phone")} label="Phone Number" required error={errors.phone}>
                  <input
                    id={id("phone")}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+250 7XX XXX XXX"
                    value={fields.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? id("phone-err") : undefined}
                    className={inputClass(errors.phone)}
                  />
                </Field>

                <Field id={id("whatsapp")} label="WhatsApp Number" required error={errors.whatsapp}>
                  <input
                    id={id("whatsapp")}
                    type="tel"
                    inputMode="tel"
                    placeholder="Same as phone or different WhatsApp number"
                    value={fields.whatsapp}
                    onChange={(e) => set("whatsapp", e.target.value)}
                    aria-invalid={!!errors.whatsapp}
                    aria-describedby={errors.whatsapp ? id("whatsapp-err") : undefined}
                    className={inputClass(errors.whatsapp)}
                  />
                </Field>

                <Field id={id("country")} label="Country" required error={errors.country}>
                  <select
                    id={id("country")}
                    autoComplete="country-name"
                    value={fields.country}
                    onChange={(e) => set("country", e.target.value)}
                    aria-invalid={!!errors.country}
                    aria-describedby={errors.country ? id("country-err") : undefined}
                    className={`${inputClass(errors.country)} appearance-auto`}
                  >
                    <option value="">— Select your country —</option>
                    {countries.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field id={id("address")} label="Delivery Address" required error={errors.address}>
                  <input
                    id={id("address")}
                    type="text"
                    autoComplete="street-address"
                    placeholder="e.g. Kimironko, Kigali / Kampala Road, Entebbe"
                    value={fields.address}
                    onChange={(e) => set("address", e.target.value)}
                    aria-invalid={!!errors.address}
                    aria-describedby={errors.address ? id("address-err") : undefined}
                    className={inputClass(errors.address)}
                  />
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <Field id={id("product")} label="Product" required error={errors.product}>
                    <select
                      id={id("product")}
                      value={fields.product}
                      onChange={(e) => set("product", e.target.value)}
                      aria-invalid={!!errors.product}
                      aria-describedby={errors.product ? id("product-err") : undefined}
                      className={`${inputClass(errors.product)} appearance-auto`}
                    >
                      <option value={CUSTOM}>Custom / Not listed</option>
                      {categoryOrder.map((cat) => (
                        <optgroup key={cat} label={groupLabels[cat]}>
                          {productsBy(cat).map((p) => (
                            <option key={p.id} value={p.id}>
                              {productOptionLabel(p)}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </Field>

                  <Field id={id("quantity")} label="Quantity" required error={errors.quantity}>
                    <div className={`flex h-[46px] items-stretch overflow-hidden rounded-xl border-[1.5px] bg-cream ${errors.quantity ? "border-accent-600" : "border-line"}`}>
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={fields.quantity <= 1}
                        onClick={() => set("quantity", Math.max(1, fields.quantity - 1))}
                        className="inline-flex w-11 items-center justify-center bg-brand-50 text-brand-800 transition hover:bg-brand-200 disabled:opacity-40"
                      >
                        <Minus size={18} strokeWidth={2} aria-hidden="true" />
                      </button>
                      <input
                        id={id("quantity")}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={99}
                        value={fields.quantity}
                        onChange={(e) => {
                          const n = parseInt(e.target.value, 10);
                          set("quantity", Number.isNaN(n) ? 1 : Math.min(99, Math.max(1, n)));
                        }}
                        aria-invalid={!!errors.quantity}
                        className="no-spinner w-14 border-x border-line bg-transparent text-center font-semibold text-brand-800 outline-none focus:bg-white"
                      />
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        disabled={fields.quantity >= 99}
                        onClick={() => set("quantity", Math.min(99, fields.quantity + 1))}
                        className="inline-flex w-11 items-center justify-center bg-brand-50 text-brand-800 transition hover:bg-brand-200 disabled:opacity-40"
                      >
                        <Plus size={18} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </Field>
                </div>

                <Field id={id("extra")} label="Additional Products / Special Request" required={isCustom} error={errors.extra}>
                  <textarea
                    id={id("extra")}
                    rows={3}
                    placeholder="Don't see what you need? Describe any other product you want here — we'll do our best to source it for you!"
                    value={fields.extra}
                    onChange={(e) => set("extra", e.target.value)}
                    aria-invalid={!!errors.extra}
                    aria-describedby={errors.extra ? id("extra-err") : undefined}
                    className={`${inputClass(errors.extra)} min-h-24 resize-y leading-relaxed`}
                  />
                </Field>

                <button
                  type="submit"
                  className="group mt-1 inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xl bg-brand-700 px-6 text-base font-semibold text-white shadow-[0_8px_24px_rgb(46_125_79/0.35)] transition hover:bg-brand-800 motion-safe:hover:-translate-y-0.5"
                >
                  <Send size={18} strokeWidth={2} aria-hidden="true" />
                  <span>Send Order via WhatsApp</span>
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-center text-[0.8rem] leading-relaxed text-muted">
                  WhatsApp will open with your order already written. Just tap <strong className="text-brand-800">Send</strong> and
                  we&apos;ll confirm your delivery.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TrustItem({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-[0.92rem]">
      <span aria-hidden="true">{icon}</span>
      {children}
    </li>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.88rem] font-medium text-ink-soft">
        {label} {required && <span className="font-semibold text-accent-700" aria-hidden="true">*</span>}
        {required && <span className="sr-only">(required)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-[0.82rem] font-medium text-accent-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
