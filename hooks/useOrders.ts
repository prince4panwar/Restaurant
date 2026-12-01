"use client";

import { useCallback } from "react";
import { useHydrated } from "@/hooks/useHydrated";
import { usePersistentStore } from "@/hooks/usePersistentStore";
import { createPersistentStore } from "@/lib/local-store";
import { STORAGE_KEYS } from "@/lib/storage";
import type { Order } from "@/lib/types";

const ordersStore = createPersistentStore<Order[]>(STORAGE_KEYS.orders, [], (value) =>
  Array.isArray(value) ? (value as Order[]) : [],
);

export function useOrders() {
  const orders = usePersistentStore(ordersStore);
  const hydrated = useHydrated();

  const addOrder = useCallback((order: Order) => {
    ordersStore.setValue((current) => [order, ...current]);
  }, []);

  return { orders, hydrated, addOrder };
}
