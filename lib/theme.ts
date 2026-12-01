export type ThemeMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "worldplate-theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";
const TRANSITION_MS = 320;

const listeners = new Set<() => void>();
let mediaBound = false;
let transitionTimer: number | undefined;

function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

/** Theme saved by the user, or "system" when they have not chosen one. */
export function getStoredThemeMode(): ThemeMode {
  if (typeof window === "undefined") return "system";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeMode(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

export function resolveTheme(mode: ThemeMode): ResolvedTheme {
  return mode === "system" ? getSystemTheme() : mode;
}

/** Writes the resolved theme to <html> so the CSS token layer can switch. */
export function applyTheme(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  const resolved = resolveTheme(mode);
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.dataset.themeMode = mode;
  root.style.colorScheme = resolved;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function bindGlobalListeners() {
  if (mediaBound || typeof window === "undefined") return;
  mediaBound = true;

  window.matchMedia(DARK_QUERY).addEventListener("change", () => {
    const mode = getStoredThemeMode();
    if (mode !== "system") return;
    beginColorTransition();
    applyTheme(mode);
    notify();
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    applyTheme(getStoredThemeMode());
    notify();
  });
}

/** Enables color transitions only for the duration of a theme switch. */
function beginColorTransition() {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.themeSwitching = "";
  window.clearTimeout(transitionTimer);
  transitionTimer = window.setTimeout(() => {
    delete document.documentElement.dataset.themeSwitching;
  }, TRANSITION_MS);
}

export function subscribeTheme(listener: () => void) {
  bindGlobalListeners();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getThemeMode(): ThemeMode {
  return getStoredThemeMode();
}

export function setThemeMode(mode: ThemeMode) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this session.
  }
  beginColorTransition();
  applyTheme(mode);
  notify();
}

const NEXT_MODE: Record<ThemeMode, ThemeMode> = {
  light: "dark",
  dark: "system",
  system: "light",
};

export function nextThemeMode(mode: ThemeMode): ThemeMode {
  return NEXT_MODE[mode];
}
