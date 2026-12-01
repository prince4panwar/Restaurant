"use client";

import { useSyncExternalStore } from "react";
import {
  getThemeMode,
  resolveTheme,
  subscribeTheme,
  type ResolvedTheme,
  type ThemeMode,
} from "@/lib/theme";

export function useThemeMode(): ThemeMode {
  return useSyncExternalStore(subscribeTheme, getThemeMode, () => "system" as ThemeMode);
}

export function useResolvedTheme(): ResolvedTheme {
  return useSyncExternalStore(
    subscribeTheme,
    () => resolveTheme(getThemeMode()),
    () => "dark" as ResolvedTheme,
  );
}
