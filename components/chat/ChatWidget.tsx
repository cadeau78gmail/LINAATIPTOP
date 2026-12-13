"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { CheckCheck, SendHorizontal, ShoppingCart, X } from "lucide-react";
import { WhatsAppIcon } from "../icons/BrandIcons";
import { useOrder } from "../order/OrderProvider";
import { useChat } from "./ChatProvider";
import { site } from "@/data/site";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { isMobileDevice, sendToWhatsApp } from "@/lib/openWhatsApp";

type Sent = { id: number; text: string; time: string; webUrl: string };

const quickReplies = [
  "I would like to request a consultation.",
  "I have a question about a product.",
  "I would like to know about delivery.",
];

function timeNow() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * WhatsApp-style chat panel that opens inside the page. The customer writes their message here;
 * pressing Send hands it to WhatsApp (the app itself on phones) addressed to +250 788 252 005.
 */
export function ChatWidget() {
  const { open, draft, closeChat, toggleChat } = useChat();
  const { openCustomOrder } = useOrder();
  const [text, setText] = useState("");
  const [sent, setSent] = useState<Sent[]>([]);
  const [greetingTime] = useState(timeNow);
  const [lastDraftKey, setLastDraftKey] = useState<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // Apply a pre-written message (e.g. from "Request Consultation").
  if (draft && draft.key !== lastDraftKey) {
    setLastDraftKey(draft.key);
    setText(draft.text);
  }

  // Focus the message box on open; give focus back to the launcher on close.
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
      wasOpen.current = true;
      return () => window.clearTimeout(t);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      if (panelRef.current?.contains(document.activeElement) || document.activeElement === document.body) {
        launcherRef.current?.focus({ preventScroll: true });
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("[aria-modal='true']")) closeChat();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, closeChat]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [sent, open]);

  // Grow the message box with its content (up to ~5 lines).
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [text]);

  function send(e?: FormEvent) {
    e?.preventDefault();
    const message = text.trim();
    if (!message) {
      inputRef.current?.focus();
      return;
    }
    const webUrl = sendToWhatsApp(message);
    setSent((s) => [...s, { id: Date.now(), text: message, time: timeNow(), webUrl }]);
    setText("");
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !isMobileDevice()) {
      e.preventDefault();
      send();
    }
  }

  const last = sent[sent.length - 1];

  return (
    <>
      <div
        ref={panelRef}
        id="chat-panel"
        role="dialog"
        aria-label="Chat with Tip Top Consultancy"
        hidden={!open}
        className="animate-modal-in fixed inset-x-2 bottom-[5.5rem] z-50 flex max-h-[min(620px,calc(100dvh-7rem))] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_70px_rgb(0_0_0/0.3)] ring-1 ring-black/5 sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[380px]"
      >
        {/* Header */}
        <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
          <span className="relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-white/80 bg-white">
            <Image src={site.logo.nav} alt="" fill sizes="44px" className="object-cover" />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate font-display text-[1.02rem] font-semibold">Tip Top Consultancy</p>
            <p className="flex items-center gap-1.5 text-[0.78rem] text-white/85">
              <WhatsAppIcon size={12} />
              {WHATSAPP_DISPLAY}
            </p>
          </div>
          <button
            type="button"
            onClick={closeChat}
            aria-label="Close chat"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full transition hover:bg-white/15"
          >
            <X size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {/* Conversation */}
        <div
          ref={scrollRef}
          className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain bg-[#efeae2] px-3.5 py-4 [background-image:radial-gradient(rgb(0_0_0/0.035)_1px,transparent_1px)] [background-size:14px_14px]"
          aria-live="polite"
        >
          <p className="mx-auto rounded-lg bg-white/80 px-3 py-1 text-center text-[0.72rem] text-ink-soft shadow-sm">
            Messages go to our WhatsApp, {WHATSAPP_DISPLAY}
          </p>

          <div className="relative max-w-[85%] self-start rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-[0.93rem] leading-snug text-ink shadow-sm">
            <p className="text-[0.75rem] font-semibold text-[#075e54]">Tip Top Consultancy</p>
            <p className="mt-0.5">Hello! Welcome to Tip Top Consultancy. How can we help you today?</p>
            {open && <p className="mt-1 text-right text-[0.68rem] text-muted">{greetingTime}</p>}
          </div>

          {sent.length === 0 && (
            <div className="mt-1 flex flex-col items-start gap-2">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => {
                    setText(q);
                    inputRef.current?.focus();
                  }}
                  className="rounded-full border border-[#075e54]/25 bg-white px-3.5 py-2 text-left text-[0.85rem] font-medium text-[#075e54] shadow-sm transition hover:bg-[#dcf8c6]"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {sent.map((m) => (
            <div
              key={m.id}
              className="max-w-[85%] self-end rounded-2xl rounded-tr-sm bg-[#d9fdd3] px-3.5 py-2 text-[0.93rem] leading-snug whitespace-pre-wrap text-ink shadow-sm"
            >
              {m.text}
              <p className="mt-1 flex items-center justify-end gap-1 text-[0.68rem] text-muted">
                {m.time}
                <CheckCheck size={14} strokeWidth={2} aria-label="Sent to WhatsApp" className="text-[#53bdeb]" />
              </p>
            </div>
          ))}

          {last && (
            <p className="mx-auto max-w-[90%] rounded-lg bg-white/90 px-3 py-2 text-center text-[0.78rem] leading-snug text-ink-soft shadow-sm">
              WhatsApp is opening with your message. Tap <strong>Send</strong> there to deliver it.{" "}
              <a
                href={last.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#075e54] underline underline-offset-2"
                data-testid="chat-fallback"
              >
                WhatsApp didn&apos;t open? Tap here
              </a>
            </p>
          )}
        </div>

        <div className="border-t border-black/5 bg-[#f0f2f5] px-2.5 pt-2.5">
          <button
            type="button"
            onClick={() => {
              closeChat();
              openCustomOrder();
            }}
            className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#075e54]/25 bg-white px-3.5 text-[0.85rem] font-medium text-[#075e54] shadow-sm transition hover:bg-[#dcf8c6]"
          >
            <ShoppingCart size={15} strokeWidth={2} aria-hidden="true" />
            Place an order
          </button>
        </div>

        {/* Composer */}
        <form onSubmit={send} className="flex items-end gap-2 bg-[#f0f2f5] p-2.5">
          <label htmlFor="chat-message" className="sr-only">
            Your message
          </label>
          <textarea
            ref={inputRef}
            id="chat-message"
            rows={1}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a message"
            maxLength={2000}
            className="max-h-[120px] min-h-11 flex-1 resize-none rounded-3xl border-0 bg-white px-4 py-2.5 text-[0.95rem] leading-snug text-ink shadow-sm outline-none placeholder:text-muted/80 focus:ring-2 focus:ring-[#25d366]/60"
          />
          <button
            type="submit"
            aria-label="Send message on WhatsApp"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-sm transition hover:bg-[#178a49] disabled:opacity-50"
            disabled={!text.trim()}
          >
            <SendHorizontal size={20} strokeWidth={2} aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* Floating launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={toggleChat}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : `Chat with Tip Top Consultancy on WhatsApp (${WHATSAPP_DISPLAY})`}
        className="fixed right-4 bottom-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-[0_10px_30px_rgb(0_0_0/0.25)] ring-4 ring-white/70 transition hover:bg-[#178a49] motion-safe:hover:scale-105 sm:right-6 sm:bottom-6"
      >
        {open ? <X size={26} strokeWidth={2} aria-hidden="true" /> : <WhatsAppIcon size={28} />}
      </button>
    </>
  );
}
