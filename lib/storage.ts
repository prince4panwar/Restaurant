export const STORAGE_KEYS = {
  cart: "worldplate:cart:v1",
  wishlist: "worldplate:wishlist:v1",
  orders: "worldplate:orders:v1",
  newsletter: "worldplate:newsletter:v1",
} as const;

const canUseStorage = () => typeof window !== "undefined" && !!window.localStorage;

export function readJSON<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked — the UI keeps working in memory */
  }
}

export function removeKey(key: string): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}
