"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import QtyStepper from "@/components/ui/QtyStepper";
import { FREE_DELIVERY_THRESHOLD } from "@/contexts/CartContext";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const cart = useCart();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const progress = Math.min(100, (cart.subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handlePromo = (event: React.FormEvent) => {
    event.preventDefault();
    const result = cart.applyPromo(code);
    setMessage({ ok: result.ok, text: result.message });
  };

  return (
    <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-28 sm:px-8 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.1),transparent_65%)]" />

      <div className="relative mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Your order</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Shopping bag</h1>
          <p className="mt-2 text-sm text-white/45">
            {cart.hydrated
              ? `${cart.itemCount} ${cart.itemCount === 1 ? "item" : "items"} · saved in this browser`
              : "Loading your bag…"}
          </p>
        </div>
        <Link
          href="/menu"
          className="link-arrow inline-flex items-center gap-2 text-sm font-semibold text-orange-400"
        >
          Continue shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {!cart.hydrated ? (
        <div className="panel h-64 animate-pulse" />
      ) : cart.items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="panel flex flex-col items-center justify-center px-6 py-20 text-center"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
            <ShoppingBag className="h-8 w-8 text-white/30" />
          </div>
          <h2 className="mt-5 text-xl font-bold">Your bag is empty</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/40">
            Nothing in here yet. Start with a chef&apos;s pick or browse the whole menu.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/menu" className="btn-flame rounded-full px-6 py-3 text-sm font-semibold">
              Browse the menu
            </Link>
            <Link href="/specials" className="btn-ghost rounded-full px-6 py-3 text-sm font-semibold">
              See specials
            </Link>
          </div>
        </motion.div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="panel overflow-hidden">
            <ul className="divide-y divide-white/[0.06]">
              <AnimatePresence initial={false}>
                {cart.items.map((item) => (
                  <motion.li
                    key={item.key}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 30, height: 0 }}
                    transition={{ duration: 0.28 }}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5"
                  >
                    <Link href={`/menu/${item.slug}`} className="shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-20 w-20 rounded-xl object-cover sm:h-24 sm:w-24"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            href={`/menu/${item.slug}`}
                            className="text-sm font-bold hover:text-orange-300"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-[11px] text-white/40">
                            {item.sizeLabel}
                            {item.spice ? ` · ${item.spice}` : ""}
                          </p>
                          <p className="mt-1 text-[11px] text-white/30">
                            {formatPrice(item.unitPrice)} each
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => cart.removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-white/30 transition-colors hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <QtyStepper
                          size="sm"
                          value={item.quantity}
                          onDecrease={() => cart.decrement(item.key)}
                          onIncrease={() => cart.increment(item.key)}
                          label={item.name}
                        />
                        <span className="text-base font-black text-orange-400">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] bg-white/[0.015] px-5 py-4">
              <button
                type="button"
                onClick={cart.clearCart}
                className="text-[11px] font-semibold text-white/40 transition-colors hover:text-red-400"
              >
                Clear bag
              </button>
              <Link
                href="/wishlist"
                className="flex items-center gap-1.5 text-[11px] font-semibold text-white/40 transition-colors hover:text-orange-400"
              >
                <Heart className="h-3.5 w-3.5" />
                Move something from wishlist
              </Link>
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="panel p-5 sm:p-6">
              <h2 className="text-base font-bold">Order summary</h2>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-1.5 text-white/50">
                    <Truck className="h-3.5 w-3.5 text-orange-400" />
                    {cart.amountToFreeDelivery > 0
                      ? `${formatPrice(cart.amountToFreeDelivery)} from free delivery`
                      : "Free delivery applied"}
                  </span>
                  <span className="font-semibold text-orange-300">{Math.round(progress)}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-300"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </div>

              <form onSubmit={handlePromo} className="mt-5 flex gap-2">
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
                    className="w-full bg-transparent py-2.5 text-xs uppercase tracking-wide outline-none placeholder:normal-case placeholder:text-white/30"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl border border-white/10 bg-white/[0.05] px-3 text-xs font-semibold text-white/80 transition-colors hover:border-orange-400/40"
                >
                  Apply
                </button>
              </form>

              <div className="mt-2 min-h-[18px]">
                <AnimatePresence>
                  {message ? (
                    <motion.p
                      initial={{ opacity: 0, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className={`flex items-center gap-1.5 text-[11px] ${
                        message.ok ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {message.ok ? <Check className="h-3 w-3" /> : null}
                      {message.text}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>

              <dl className="mt-2 space-y-2 text-sm">
                <div className="flex justify-between text-white/55">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(cart.subtotal)}</dd>
                </div>
                {cart.discount > 0 ? (
                  <div className="flex justify-between text-emerald-400">
                    <dt>Discount{cart.promo ? ` (${cart.promo.code})` : ""}</dt>
                    <dd>−{formatPrice(cart.discount)}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between text-white/55">
                  <dt>Delivery</dt>
                  <dd>{cart.shipping === 0 ? "Free" : formatPrice(cart.shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-white/[0.08] pt-3 text-base font-black">
                  <dt>Total</dt>
                  <dd className="text-orange-400">{formatPrice(cart.total)}</dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="btn-flame btn-sheen mt-5 flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold"
              >
                Proceed to checkout
                <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-white/30">
                <ShieldCheck className="h-3 w-3 text-emerald-400" />
                Demo checkout — no payment is processed
              </p>
            </div>

            <div className="mt-3 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-4 text-[11px] leading-relaxed text-white/35">
              Try <span className="font-mono font-semibold text-orange-300">FEED10</span> for 10% off,
              or <span className="font-mono font-semibold text-orange-300">FREESHIP</span> for free
              delivery.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
