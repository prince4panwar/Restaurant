"use client";

import { Minus, Plus } from "lucide-react";

type QtyStepperProps = {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  label?: string;
  size?: "sm" | "md";
};

export default function QtyStepper({
  value,
  onDecrease,
  onIncrease,
  label = "Quantity",
  size = "md",
}: QtyStepperProps) {
  const button =
    size === "sm"
      ? "h-7 w-7 rounded-lg"
      : "h-9 w-9 rounded-xl";

  return (
    <div className="inline-flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1">
      <button
        type="button"
        onClick={onDecrease}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className={`${button} flex items-center justify-center text-white/70 transition-colors hover:bg-white/10 hover:text-white active:scale-95`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span
        aria-live="polite"
        className={`min-w-7 text-center font-bold ${size === "sm" ? "text-xs" : "text-sm"}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label={`Increase ${label.toLowerCase()}`}
        className={`${button} flex items-center justify-center text-white/70 transition-colors hover:bg-white/10 hover:text-white active:scale-95`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
