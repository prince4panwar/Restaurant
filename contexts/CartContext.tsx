"use client";

import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";
import { useHydrated } from "@/hooks/useHydrated";
import { usePersistentStore } from "@/hooks/usePersistentStore";
import { createPersistentStore } from "@/lib/local-store";
import { STORAGE_KEYS } from "@/lib/storage";
import type { CartItem, Product, Promo } from "@/lib/types";

export const PROMOS: Promo[] = [
  { code: "FEED10", label: "10% off your order", kind: "percent", value: 10 },
  { code: "FAMILY25", label: "25% off orders over $60", kind: "percent", value: 25 },
  { code: "FREESHIP", label: "Free delivery", kind: "freeship", value: 0 },
];

export const FREE_DELIVERY_THRESHOLD = 40;
export const DELIVERY_FEE = 4.99;

type AddOptions = {
  sizeId?: string;
  spice?: string;
  quantity?: number;
};

type PromoResult = { ok: boolean; message: string };

type CartContextValue = {
  items: CartItem[];
  hydrated: boolean;
  isOpen: boolean;
  promo: Promo | null;
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  amountToFreeDelivery: number;
  addItem: (product: Product, options?: AddOptions) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  clearCart: () => void;
  applyPromo: (code: string) => PromoResult;
  removePromo: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  restoreItems: (items: CartItem[]) => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<CartItem>;
  return (
    typeof item.key === "string" &&
    typeof item.productId === "string" &&
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.unitPrice === "number" &&
    typeof item.quantity === "number" &&
    item.quantity > 0
  );
}

const cartStore = createPersistentStore<CartItem[]>(STORAGE_KEYS.cart, [], (value) =>
  Array.isArray(value) ? value.filter(isCartItem) : [],
);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = usePersistentStore(cartStore);
  const hydrated = useHydrated();
  const [promo, setPromo] = useState<Promo | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((product: Product, options: AddOptions = {}) => {
    const size = product.sizes.find((option) => option.id === options.sizeId) ?? product.sizes[0];
    const spice = product.spice && product.spice.length > 0 ? options.spice ?? product.spice[0] : undefined;
    const quantity = Math.max(1, Math.min(20, options.quantity ?? 1));
    const key = `${product.id}|${size.id}|${spice ?? "classic"}`;
    const unitPrice = Number((product.price + size.priceDelta).toFixed(2));

    cartStore.setValue((current) => {
      const existing = current.find((item) => item.key === key);
      if (existing) {
        return current.map((item) =>
          item.key === key ? { ...item, quantity: Math.min(20, item.quantity + quantity) } : item,
        );
      }
      return [
        ...current,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          unitPrice,
          quantity,
          sizeId: size.id,
          sizeLabel: size.label,
          spice,
        },
      ];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((key: string) => {
    cartStore.setValue((current) => current.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    cartStore.setValue((current) =>
      quantity <= 0
        ? current.filter((item) => item.key !== key)
        : current.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(20, Math.round(quantity)) } : item,
          ),
    );
  }, []);

  const increment = useCallback((key: string) => {
    cartStore.setValue((current) =>
      current.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(20, item.quantity + 1) } : item,
      ),
    );
  }, []);

  const decrement = useCallback((key: string) => {
    cartStore.setValue((current) =>
      current.flatMap((item) => {
        if (item.key !== key) return [item];
        if (item.quantity <= 1) return [];
        return [{ ...item, quantity: item.quantity - 1 }];
      }),
    );
  }, []);

  const clearCart = useCallback(() => {
    cartStore.setValue([]);
    setPromo(null);
  }, []);

  const restoreItems = useCallback((nextItems: CartItem[]) => {
    cartStore.setValue(nextItems.filter(isCartItem));
    setIsOpen(true);
  }, []);

  const subtotal = useMemo(
    () => Number(items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0).toFixed(2)),
    [items],
  );

  const discount = useMemo(() => {
    if (!promo) return 0;
    if (promo.kind === "freeship") return 0;
    if (promo.code === "FAMILY25" && subtotal < 60) return 0;
    return Number(((subtotal * promo.value) / 100).toFixed(2));
  }, [promo, subtotal]);

  const shipping = useMemo(() => {
    if (items.length === 0) return 0;
    if (promo?.kind === "freeship") return 0;
    return subtotal - discount >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  }, [items.length, promo, subtotal, discount]);

  const total = useMemo(
    () => Number(Math.max(0, subtotal - discount + shipping).toFixed(2)),
    [subtotal, discount, shipping],
  );

  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
  const amountToFreeDelivery = Math.max(0, Number((FREE_DELIVERY_THRESHOLD - subtotal).toFixed(2)));

  const applyPromo = useCallback(
    (code: string): PromoResult => {
      const normalized = code.trim().toUpperCase();
      if (!normalized) return { ok: false, message: "Enter a promo code first." };
      const found = PROMOS.find((entry) => entry.code === normalized);
      if (!found) {
        setPromo(null);
        return { ok: false, message: "That code isn't valid." };
      }
      if (found.code === "FAMILY25" && subtotal < 60) {
        setPromo(null);
        return { ok: false, message: "FAMILY25 needs a $60 subtotal." };
      }
      setPromo(found);
      return { ok: true, message: `${found.code} applied — ${found.label}.` };
    },
    [subtotal],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      hydrated,
      isOpen,
      promo,
      itemCount,
      subtotal,
      discount,
      shipping,
      total,
      amountToFreeDelivery,
      addItem,
      removeItem,
      updateQuantity,
      increment,
      decrement,
      clearCart,
      applyPromo,
      removePromo: () => setPromo(null),
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      toggleCart: () => setIsOpen((open) => !open),
      restoreItems,
    }),
    [
      items,
      hydrated,
      isOpen,
      promo,
      itemCount,
      subtotal,
      discount,
      shipping,
      total,
      amountToFreeDelivery,
      addItem,
      removeItem,
      updateQuantity,
      increment,
      decrement,
      clearCart,
      applyPromo,
      restoreItems,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
