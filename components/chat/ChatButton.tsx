"use client";

import type { ComponentProps } from "react";
import { useChat } from "./ChatProvider";

/** A button that opens the in-page WhatsApp chat panel, optionally with a message already written. */
export function ChatButton({
  draft,
  onClick,
  type = "button",
  ...props
}: ComponentProps<"button"> & { draft?: string }) {
  const { openChat } = useChat();
  return (
    <button
      type={type}
      aria-haspopup="dialog"
      aria-controls="chat-panel"
      onClick={(e) => {
        onClick?.(e);
        openChat(draft);
      }}
      {...props}
    />
  );
}
