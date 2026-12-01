"use client";

import { readJSON, writeJSON } from "@/lib/storage";

type Listener = () => void;

export type PersistentStore<T> = {
  subscribe: (listener: Listener) => () => void;
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  setValue: (next: T | ((previous: T) => T)) => T;
};

/**
 * A tiny external store backed by localStorage.
 *
 * Reads happen lazily on the client, so the server render and the first
 * hydration pass both use the fallback value (no hydration mismatch), and
 * React re-renders with the stored value immediately after hydration.
 * Storage events keep multiple tabs in sync.
 */
export function createPersistentStore<T>(
  key: string,
  fallback: T,
  sanitize?: (value: unknown) => T,
): PersistentStore<T> {
  let cache: T = fallback;
  let loaded = false;
  const listeners = new Set<Listener>();

  const read = (): T => {
    const raw = readJSON<unknown>(key, fallback);
    return sanitize ? sanitize(raw) : (raw as T);
  };

  const getSnapshot = (): T => {
    if (!loaded && typeof window !== "undefined") {
      cache = read();
      loaded = true;
    }
    return cache;
  };

  const emit = () => listeners.forEach((listener) => listener());

  const readAndEmit = () => {
    cache = read();
    loaded = true;
    emit();
  };

  return {
    subscribe(listener: Listener) {
      listeners.add(listener);
      const onStorage = (event: StorageEvent) => {
        if (event.key === key) readAndEmit();
      };
      if (typeof window !== "undefined") {
        window.addEventListener("storage", onStorage);
      }
      return () => {
        listeners.delete(listener);
        if (typeof window !== "undefined") {
          window.removeEventListener("storage", onStorage);
        }
      };
    },
    getSnapshot,
    getServerSnapshot: () => fallback,
    setValue(next) {
      const previous = getSnapshot();
      const value = typeof next === "function" ? (next as (current: T) => T)(previous) : next;
      cache = value;
      loaded = true;
      writeJSON(key, value);
      emit();
      return value;
    },
  };
}
