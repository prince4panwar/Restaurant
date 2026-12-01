"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useHydrated } from "@/hooks/useHydrated";
import { useResolvedTheme, useThemeMode } from "@/hooks/useTheme";
import { nextThemeMode, setThemeMode, type ThemeMode } from "@/lib/theme";

const labels: Record<ThemeMode, string> = {
  light: "Light",
  dark: "Dark",
  system: "System",
};

type ThemeToggleProps = {
  variant?: "icon" | "row";
  className?: string;
};

export default function ThemeToggle({ variant = "icon", className = "" }: ThemeToggleProps) {
  const mode = useThemeMode();
  const resolved = useResolvedTheme();
  const hydrated = useHydrated();

  const next = nextThemeMode(mode);
  const currentLabel = hydrated
    ? mode === "system"
      ? `System · ${labels[resolved]}`
      : labels[mode]
    : labels.system;
  const actionLabel = hydrated
    ? `Theme: ${labels[mode]}${mode === "system" ? ` (${labels[resolved]})` : ""}. Switch to ${labels[next]} mode.`
    : "Change color theme";

  const icons = (
    <>
      <Sun className="theme-sun h-[17px] w-[17px]" aria-hidden="true" />
      <Moon className="theme-moon h-[17px] w-[17px]" aria-hidden="true" />
    </>
  );

  const autoBadge = (
    <Monitor
      aria-hidden="true"
      className="theme-auto absolute -bottom-1 -right-1 h-3 w-3 rounded-full p-[2px] text-orange-400"
    />
  );

  if (variant === "row") {
    return (
      <button
        type="button"
        onClick={() => setThemeMode(next)}
        aria-label={actionLabel}
        title={actionLabel}
        className={`theme-toggle focus-ring flex w-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5 text-left transition-colors hover:border-orange-400/40 ${className}`}
      >
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70">
          {icons}
          {autoBadge}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-white/90">Appearance</span>
          <span className="mt-0.5 block text-[11px] text-white/40">{currentLabel}</span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setThemeMode(next)}
      aria-label={actionLabel}
      title={actionLabel}
      className={`theme-toggle focus-ring relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-orange-400/50 hover:text-orange-400 ${className}`}
    >
      {icons}
      {autoBadge}
    </button>
  );
}
