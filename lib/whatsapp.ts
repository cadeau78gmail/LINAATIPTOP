/**
 * The one place that builds WhatsApp links.
 * Every WhatsApp action on the site goes to 0788252005 (Rwanda, +250 788 252 005).
 */
export const WHATSAPP_NUMBER = "250788252005";
export const WHATSAPP_DISPLAY = "+250 788 252 005";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export type OrderDetails = {
  firstName: string;
  lastName: string;
  phone: string;
  whatsapp: string;
  country: string;
  address: string;
  product: string;
  quantity: number;
  extra?: string;
  custom?: boolean;
};

export function buildOrderMessage(o: OrderDetails, sourceUrl?: string) {
  const lines = [
    o.custom ? "*NEW CUSTOM ORDER — Tip Top Consultancy*" : "*NEW ORDER — Tip Top Consultancy*",
    "",
    `*Product:* ${o.product}`,
    `*Quantity:* ${o.quantity}`,
    "",
    `*Customer Name:* ${o.firstName} ${o.lastName}`,
    `*Phone:* ${o.phone}`,
    `*WhatsApp:* ${o.whatsapp}`,
    `*Country:* ${o.country}`,
    `*Delivery Address:* ${o.address}`,
  ];
  if (o.extra && o.extra.trim()) {
    lines.push("", "*Additional Products / Special Request:*", o.extra.trim());
  }
  if (sourceUrl) lines.push("", `_Sent from ${sourceUrl}_`);
  return lines.join("\n");
}

export function orderWhatsappLink(o: OrderDetails, sourceUrl?: string) {
  return whatsappLink(buildOrderMessage(o, sourceUrl));
}

export type ContactDetails = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  country: string;
  message: string;
};

export function buildContactMessage(c: ContactDetails) {
  return [
    "*New message — Tip Top Consultancy website*",
    "",
    `*Name:* ${c.firstName} ${c.lastName}`,
    `*Email:* ${c.email}`,
    `*Subject:* ${c.subject}`,
    `*Country:* ${c.country}`,
    "",
    c.message,
  ].join("\n");
}
