"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react";
import { FREE_DELIVERY_THRESHOLD } from "@/contexts/CartContext";
import { useCart } from "@/hooks/useCart";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { formatPrice } from "@/lib/format";
import QtyStepper from "@/components/ui/QtyStepper";

export default function CartDrawer() {
  const cart = useCart();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  useLockBodyScroll(cart.isOpen);

  useEffect(() => {
    if (!cart.isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") cart.closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cart.isOpen, cart.closeCart]);

  const progress = Math.min(100, (cart.subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handlePromo = (event: React.FormEvent) => {
    event.preventDefault();
    const result = cart.applyPromo(code);
    setMessage({ ok: result.ok, text: result.message });
  };

  return (
    <AnimatePresence>
      {cart.isOpen ? (
        <div className="fixed inset-0 z-[80]">
          <motion.button
            type="button"
            aria-label="Close cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={cart.closeCart}
            className="absolute inset-0 h-full w-full cursor-default bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col surface-panel border-l border-white/10"
          >
            <header className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15">
                  <ShoppingBag className="h-4 w-4 text-orange-400" />
                </span>
                <div>
                  <p className="text-sm font-bold leading-none">Your bag</p>
                  <p className="mt-1 text-[11px] text-white/40">
                    {cart.itemCount} {cart.itemCount === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={cart.closeCart}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            {cart.items.length > 0 ? (
              <div className="border-b border-white/[0.07] px-5 py-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-white/55">
                    <Truck className="h-3.5 w-3.5 text-orange-400" />
                    {cart.shipping === 0 && cart.promo?.kind !== "freeship"
                      ? "Free delivery unlocked"
                      : cart.amountToFreeDelivery > 0
                        ? `${formatPrice(cart.amountToFreeDelivery)} away from free delivery`
                        : "Delivery on us"}
                  </span>
                  <span className="font-semibold text-orange-300">
                    {Math.round(progress)}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-300"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ) : null}

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {cart.items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]"
                  >
                    <ShoppingBag className="h-8 w-8 text-white/30" />
                  </motion.div>
                  <p className="mt-5 text-base font-bold">Your bag is empty</p>
                  <p className="mt-1 max-w-[240px] text-xs leading-relaxed text-white/40">
                    Hot pizza, fresh pasta and molten dessert are only a few taps away.
                  </p>
                  <Link
                    href="/menu"
                    onClick={cart.closeCart}
                    className="btn-flame mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    Browse the menu
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  <AnimatePresence initial={false}>
                    {cart.items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.28 }}
                        className="flex gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2.5"
                      >
                        <Link
                          href={`/menu/${item.slug}`}
                          onClick={cart.closeCart}
                          className="shrink-0"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            className="h-[72px] w-[72px] rounded-xl object-cover"
                          />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/menu/${item.slug}`}
                              onClick={cart.closeCart}
                              className="text-[13px] font-semibold leading-snug hover:text-orange-300"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => cart.removeItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="shrink-0 text-white/30 transition-colors hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-[11px] text-white/40">
                            {item.sizeLabel}
                            {item.spice ? ` · ${item.spice}` : ""}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <QtyStepper
                              size="sm"
                              value={item.quantity}
                              onDecrease={() => cart.decrement(item.key)}
                              onIncrease={() => cart.increment(item.key)}
                              label={item.name}
                            />
                            <span className="text-sm font-bold text-orange-400">
                              {formatPrice(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {cart.items.length > 0 ? (
              <footer className="surface-panel-2 border-t border-white/[0.07] px-5 py-4">
                <form onSubmit={handlePromo} className="flex gap-2">
                  <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3">
                    <Tag className="h-3.5 w-3.5 text-white/35" />
                    <input
                      value={code}
                      onChange={(event) => {
                        setCode(event.target.value);
                        setMessage(null);
                      }}
                      placeholder="Promo code"
                      aria-label="Promo code"
                      className="w-full bg-transparent py-2 text-xs uppercase tracking-wide outline-none placeholder:normal-case placeholder:text-white/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl border border-white/10 bg-white/[0.05] px-3 text-xs font-semibold text-white/80 transition-colors hover:border-orange-400/40 hover:text-white"
                  >
                    Apply
                  </button>
                </form>

                <AnimatePresence>
                  {message ? (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className={`mt-2 flex items-center gap-1.5 text-[11px] ${
                        message.ok ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {message.ok ? <Check className="h-3 w-3" /> : null}
                      {message.text}
                    </motion.p>
                  ) : null}
                </AnimatePresence>

                {cart.promo ? (
                  <div className="mt-2 flex items-center justify-between rounded-lg bg-emerald-400/10 px-2.5 py-1.5 text-[11px] text-emerald-300">
                    <span>
                      {cart.promo.code} · {cart.promo.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        cart.removePromo();
                        setCode("");
                        setMessage(null);
                      }}
                      className="text-emerald-200/70 underline-offset-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : null}

                <dl className="mt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between text-white/55">
                    <dt>Subtotal</dt>
                    <dd>{formatPrice(cart.subtotal)}</dd>
                  </div>
                  {cart.discount > 0 ? (
                    <div className="flex justify-between text-emerald-400">
                      <dt>Discount</dt>
                      <dd>−{formatPrice(cart.discount)}</dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between text-white/55">
                    <dt>Delivery</dt>
                    <dd>{cart.shipping === 0 ? "Free" : formatPrice(cart.shipping)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-white/[0.07] pt-2 text-sm font-bold text-white">
                    <dt>Total</dt>
                    <dd className="text-orange-400">{formatPrice(cart.total)}</dd>
                  </div>
                </dl>

                <div className="mt-4 space-y-2">
                  <Link
                    href="/checkout"
                    onClick={cart.closeCart}
                    className="btn-flame btn-sheen flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white"
                  >
                    Checkout · {formatPrice(cart.total)}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/cart"
                    onClick={cart.closeCart}
                    className="flex items-center justify-center rounded-full border border-white/10 px-5 py-2.5 text-xs font-semibold text-white/70 transition-colors hover:border-orange-400/40 hover:text-white"
                  >
                    View full cart
                  </Link>
                </div>
              </footer>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
