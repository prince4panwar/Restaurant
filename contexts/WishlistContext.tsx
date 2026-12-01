"use client";

import { createContext, useCallback, useMemo, type ReactNode } from "react";
import { useHydrated } from "@/hooks/useHydrated";
import { usePersistentStore } from "@/hooks/usePersistentStore";
import { createPersistentStore } from "@/lib/local-store";
import { STORAGE_KEYS } from "@/lib/storage";

type WishlistContextValue = {
  ids: string[];
  hydrated: boolean;
  count: number;
  has: (id: string) => boolean;
  toggle: (id: string) => boolean;
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export const WishlistContext = createContext<WishlistContextValue | null>(null);

const wishlistStore = createPersistentStore<string[]>(STORAGE_KEYS.wishlist, [], (value) =>
  Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [],
);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const ids = usePersistentStore(wishlistStore);
  const hydrated = useHydrated();

  const has = useCallback((id: string) => ids.includes(id), [ids]);

  const toggle = useCallback((id: string) => {
    const alreadySaved = wishlistStore.getSnapshot().includes(id);
    wishlistStore.setValue((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );
    return !alreadySaved;
  }, []);

  const add = useCallback((id: string) => {
    wishlistStore.setValue((current) => (current.includes(id) ? current : [...current, id]));
  }, []);

  const remove = useCallback((id: string) => {
    wishlistStore.setValue((current) => current.filter((entry) => entry !== id));
  }, []);

  const value = useMemo<WishlistContextValue>(
    () => ({
      ids,
      hydrated,
      count: ids.length,
      has,
      toggle,
      add,
      remove,
      clear: () => wishlistStore.setValue([]),
    }),
    [ids, hydrated, has, toggle, add, remove],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
