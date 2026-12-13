"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type ChatContextValue = {
  open: boolean;
  /** Text to put in the message box when the panel opens (e.g. from "Request Consultation"). */
  draft: { text: string; key: number } | null;
  openChat: (draftText?: string) => void;
  closeChat: () => void;
  toggleChat: () => void;
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ChatContextValue["draft"]>(null);

  const openChat = useCallback((draftText?: string) => {
    if (draftText) setDraft({ text: draftText, key: Date.now() });
    setOpen(true);
  }, []);
  const closeChat = useCallback(() => setOpen(false), []);
  const toggleChat = useCallback(() => setOpen((v) => !v), []);

  const value = useMemo(
    () => ({ open, draft, openChat, closeChat, toggleChat }),
    [open, draft, openChat, closeChat, toggleChat],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside <ChatProvider>");
  return ctx;
}
