import type { OrderSummaryRow } from "@aster/react";
import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { phones, plans, type Phone, type Plan } from "./data.ts";

/** Stored by id, so a saved cart always shows current names and prices. */
type Item = { id: string; phone?: string; color?: string; plan?: string };
export type CartItem = { id: string; phone?: Phone; color?: string; plan?: Plan };

type Cart = {
  items: CartItem[];
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  add: (item: Omit<Item, "id">) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "aster-cart";
const CartContext = createContext<Cart | null>(null);

function load(): Item[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(load);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(items)), [items]);

  const cart: Cart = {
    items: items.map((item) => ({
      id: item.id,
      color: item.color,
      phone: phones.find((phone) => phone.slug === item.phone),
      plan: plans.find((plan) => plan.id === item.plan),
    })),
    isOpen,
    setOpen,
    add: (item) => {
      setItems([...items, { ...item, id: crypto.randomUUID() }]);
      setOpen(true);
    },
    remove: (id) => setItems(items.filter((item) => item.id !== id)),
    clear: () => setItems([]),
  };

  return <CartContext value={cart}>{children}</CartContext>;
}

export function useCart() {
  const cart = use(CartContext);
  if (!cart) throw new Error("useCart needs a CartProvider");
  return cart;
}

// A real shop prices the cart on the server. This demo has none.
export function totals(items: CartItem[]) {
  const phonesCents = items.reduce((sum, { phone }) => sum + (phone?.priceCents ?? 0), 0);
  const monthlyCents = items.reduce((sum, { plan }) => sum + (plan?.monthlyCents ?? 0), 0);
  const savingsCents = items.reduce(
    (sum, { phone }) => sum + (phone?.wasCents ? phone.wasCents - phone.priceCents : 0),
    0,
  );
  const rows: OrderSummaryRow[] = [
    { label: "Due today", cents: phonesCents, total: true },
    ...(monthlyCents > 0
      ? [{ label: "Then monthly", cents: monthlyCents, per: "month" as const, total: true }]
      : []),
  ];
  return { rows, savingsCents };
}

/** One row per thing that is paid for, so the totals below can be checked. */
export const itemRows = (items: CartItem[]) =>
  items.flatMap(({ phone, plan }): OrderSummaryRow[] => [
    ...(phone ? [{ label: phone.name, cents: phone.priceCents }] : []),
    ...(plan ? [{ label: plan.name, cents: plan.monthlyCents, per: "month" as const }] : []),
  ]);

export const itemName = ({ phone, plan }: CartItem) => phone?.name ?? `${plan?.name}, your own phone`;
