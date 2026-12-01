"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Package,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useOrders } from "@/hooks/useOrders";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function OrdersPage() {
  const { orders, hydrated } = useOrders();
  const cart = useCart();
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);

  const reorder = (order: Order) => {
    cart.restoreItems(order.items);
    router.push("/cart");
  };

  return (
    <div className="relative mx-auto max-w-5xl px-5 pb-10 pt-28 sm:px-8 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.1),transparent_65%)]" />

      <div className="relative mb-8">
        <span className="eyebrow">Saved locally</span>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Order history</h1>
        <p className="mt-2 text-sm text-white/45">
          Demo orders placed in this browser. Clearing site data removes them.
        </p>
      </div>

      {!hydrated ? (
        <div className="panel h-56 animate-pulse" />
      ) : orders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="panel flex flex-col items-center justify-center px-6 py-20 text-center"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
            <Package className="h-8 w-8 text-white/30" />
          </div>
          <h2 className="mt-5 text-xl font-bold">No orders yet</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/40">
            Once you complete the demo checkout, your order will appear here so you can reorder it
            in two taps.
          </p>
          <Link
            href="/menu"
            className="btn-flame mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <ShoppingBag className="h-4 w-4" />
            Start an order
          </Link>
        </motion.div>
      ) : (
        <ul className="space-y-3">
          {orders.map((order, index) => {
            const open = openId === order.id;
            return (
              <motion.li
                key={order.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index, 5) * 0.06, duration: 0.5 }}
                className="panel overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : order.id)}
                  aria-expanded={open}
                  className="flex w-full flex-wrap items-center gap-3 p-4 text-left transition-colors hover:bg-white/[0.02] sm:p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-400">
                    <Package className="h-5 w-5" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold">{order.id}</span>
                      <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-emerald-300">
                        Confirmed
                      </span>
                    </span>
                    <span className="mt-1 block text-[11px] text-white/40">
                      {formatDate(order.createdAt)} · {order.items.length} items ·{" "}
                      {order.paymentMethod}
                    </span>
                  </span>

                  <span className="text-base font-black text-orange-400">
                    {formatPrice(order.total)}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-white/35 transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/[0.07] p-4 sm:p-5">
                        <ul className="space-y-2.5">
                          {order.items.map((item) => (
                            <li key={item.key} className="flex items-center gap-3">
                              <img
                                src={item.image}
                                alt=""
                                loading="lazy"
                                className="h-12 w-12 rounded-lg object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-semibold">{item.name}</p>
                                <p className="text-[10px] text-white/35">
                                  {item.quantity} × {item.sizeLabel}
                                  {item.spice ? ` · ${item.spice}` : ""}
                                </p>
                              </div>
                              <span className="text-xs font-bold text-white/70">
                                {formatPrice(item.unitPrice * item.quantity)}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 grid gap-4 border-t border-white/[0.07] pt-4 sm:grid-cols-2">
                          <div className="text-[11px] leading-relaxed text-white/40">
                            <p className="flex items-center gap-1.5 font-semibold text-white/70">
                              <MapPin className="h-3.5 w-3.5 text-orange-400" />
                              Delivering to
                            </p>
                            <p className="mt-1">
                              {order.customer.firstName} {order.customer.lastName}
                              <br />
                              {order.address.address}
                              {order.address.apartment ? `, ${order.address.apartment}` : ""}
                              <br />
                              {order.address.city} {order.address.postalCode}
                            </p>
                            {order.address.notes ? (
                              <p className="mt-1 italic text-white/30">“{order.address.notes}”</p>
                            ) : null}
                          </div>

                          <dl className="space-y-1.5 text-[11px]">
                            <div className="flex justify-between text-white/45">
                              <dt>Subtotal</dt>
                              <dd>{formatPrice(order.subtotal)}</dd>
                            </div>
                            {order.discount > 0 ? (
                              <div className="flex justify-between text-emerald-400">
                                <dt>Discount {order.promoCode ? `(${order.promoCode})` : ""}</dt>
                                <dd>−{formatPrice(order.discount)}</dd>
                              </div>
                            ) : null}
                            <div className="flex justify-between text-white/45">
                              <dt>Delivery</dt>
                              <dd>{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</dd>
                            </div>
                            <div className="flex justify-between border-t border-white/[0.07] pt-1.5 text-xs font-bold text-white">
                              <dt>Total</dt>
                              <dd className="text-orange-400">{formatPrice(order.total)}</dd>
                            </div>
                          </dl>
                        </div>

                        <button
                          type="button"
                          onClick={() => reorder(order)}
                          className="btn-flame mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Reorder these items
                        </button>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      )}

      <div className="mt-8">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white/45 hover:text-orange-400"
        >
          Back to the menu
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
