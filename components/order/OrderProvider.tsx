"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { OrderModal } from "./OrderModal";

export type OrderState =
  | { open: false }
  | { open: true; mode: "product"; productId: string; key: number }
  | { open: true; mode: "custom"; key: number };

type OrderContextValue = {
  openOrder: (productId: string) => void;
  openCustomOrder: () => void;
  close: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OrderState>({ open: false });

  const openOrder = useCallback(
    (productId: string) => setState({ open: true, mode: "product", productId, key: Date.now() }),
    [],
  );
  const openCustomOrder = useCallback(() => setState({ open: true, mode: "custom", key: Date.now() }), []);
  const close = useCallback(() => setState({ open: false }), []);

  const value = useMemo(() => ({ openOrder, openCustomOrder, close }), [openOrder, openCustomOrder, close]);

  return (
    <OrderContext.Provider value={value}>
      {children}
      {state.open && <OrderModal key={state.key} state={state} onClose={close} />}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside <OrderProvider>");
  return ctx;
}
