"use client";

import { WHATSAPP_NUMBER, whatsappLink } from "./whatsapp";

/** True on phones and tablets, where the WhatsApp app can be opened directly. */
export function isMobileDevice() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

/** Deep link that opens the WhatsApp app itself (no browser tab). */
export function whatsappAppLink(message?: string) {
  const text = message ? `&text=${encodeURIComponent(message)}` : "";
  return `whatsapp://send?phone=${WHATSAPP_NUMBER}${text}`;
}

/**
 * Hands a ready-written message to WhatsApp.
 * - Phones/tablets: opens the WhatsApp app directly; the website stays where it is.
 * - Computers: opens WhatsApp Web / WhatsApp Desktop in a new tab (browsers can't open the app any other way).
 * Returns the web link so the page can show a "WhatsApp didn't open? Tap here" fallback.
 */
export function sendToWhatsApp(message?: string) {
  const webUrl = whatsappLink(message);
  if (isMobileDevice()) {
    window.location.href = whatsappAppLink(message);
  } else {
    window.open(webUrl, "_blank", "noopener,noreferrer");
  }
  return webUrl;
}
