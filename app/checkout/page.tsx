"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  Mail,
  MapPin,
  Package,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tag,
  Truck,
  User,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useOrders } from "@/hooks/useOrders";
import { createOrderId } from "@/lib/orders";
import { estimatedDelivery, formatPrice } from "@/lib/format";
import type { Order, OrderAddress, OrderCustomer } from "@/lib/types";

const steps = ["Contact", "Shipping", "Payment"];

const paymentMethods = [
  { id: "Card (demo)", label: "Credit / debit card", icon: CreditCard, hint: "Demo only — no charge" },
  { id: "UPI (demo)", label: "UPI", icon: Smartphone, hint: "Demo only — no charge" },
  { id: "Cash on delivery", label: "Cash on delivery", icon: Banknote, hint: "Pay the rider" },
];

const emptyCustomer: OrderCustomer = { firstName: "", lastName: "", email: "", phone: "" };
const emptyAddress: OrderAddress = { address: "", apartment: "", city: "", postalCode: "", notes: "" };

export default function CheckoutPage() {
  const cart = useCart();
  const { addOrder } = useOrders();

  const [step, setStep] = useState(0);
  const [customer, setCustomer] = useState<OrderCustomer>(emptyCustomer);
  const [address, setAddress] = useState<OrderAddress>(emptyAddress);
  const [payment, setPayment] = useState(paymentMethods[0].id);
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvc: "" });
  const [upi, setUpi] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [promoInput, setPromoInput] = useState("");
  const [promoMessage, setPromoMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [placed, setPlaced] = useState<Order | null>(null);

  const updateCustomer = (key: keyof OrderCustomer, value: string) => {
    setCustomer((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const updateAddress = (key: keyof OrderAddress, value: string) => {
    setAddress((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const validate = (target: number) => {
    const next: Record<string, string> = {};

    if (target === 0) {
      if (!customer.firstName.trim()) next.firstName = "First name is required.";
      if (!customer.lastName.trim()) next.lastName = "Last name is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email.trim()))
        next.email = "Enter a valid email address.";
      if (customer.phone.replace(/\D/g, "").length < 7) next.phone = "Enter a valid phone number.";
    }

    if (target === 1) {
      if (!address.address.trim()) next.address = "Street address is required.";
      if (!address.city.trim()) next.city = "City is required.";
      if (address.postalCode.trim().length < 3) next.postalCode = "Enter a valid postal code.";
    }

    if (target === 2) {
      if (payment.startsWith("Card")) {
        if (card.number.replace(/\D/g, "").length < 12) next.number = "Enter a demo card number.";
        if (!card.name.trim()) next.name = "Name on card is required.";
        if (!/^\d{2}\s?\/\s?\d{2}$/.test(card.expiry.trim())) next.expiry = "Use MM/YY.";
        if (card.cvc.replace(/\D/g, "").length < 3) next.cvc = "3–4 digits.";
      }
      if (payment.startsWith("UPI") && !/^[\w.-]+@[\w.-]+$/.test(upi.trim()))
        next.upi = "Enter a UPI ID like name@bank.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validate(step)) return;
    setStep((current) => Math.min(steps.length - 1, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => setStep((current) => Math.max(0, current - 1));

  const applyPromo = (event: React.FormEvent) => {
    event.preventDefault();
    const result = cart.applyPromo(promoInput);
    setPromoMessage({ ok: result.ok, text: result.message });
  };

  const placeOrder = () => {
    if (!validate(2)) return;
    const order: Order = {
      id: createOrderId(),
      createdAt: new Date().toISOString(),
      items: cart.items,
      customer,
      address,
      paymentMethod: payment,
      subtotal: cart.subtotal,
      discount: cart.discount,
      shipping: cart.shipping,
      total: cart.total,
      promoCode: cart.promo?.code ?? null,
    };
    addOrder(order);
    setPlaced(order);
    cart.clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placed) {
    return (
      <div className="relative mx-auto max-w-3xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="panel edge-highlight relative overflow-hidden rounded-[1.75rem] p-7 text-center sm:p-10"
        >
          <div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[80px]" />
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 16 }}
            className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/40"
          >
            <Check className="h-9 w-9 text-emerald-400" />
          </motion.div>

          <p className="eyebrow mt-6 justify-center">Order confirmed</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Thanks, {placed.customer.firstName || "friend"}!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/50">
            Your order <span className="font-mono font-bold text-orange-300">{placed.id}</span> is in
            the kitchen. Estimated arrival around{" "}
            <span className="font-semibold text-white">{estimatedDelivery()}</span>.
          </p>

          <div className="mt-7 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-left">
            <div className="flex items-center justify-between text-[11px] text-white/40">
              <span>{placed.items.length} items</span>
              <span>Paid via {placed.paymentMethod}</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {placed.items.map((item) => (
                <li key={item.key} className="flex items-center gap-3">
                  <img src={item.image} alt="" className="h-11 w-11 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">{item.name}</p>
                    <p className="text-[10px] text-white/40">
                      {item.quantity} × {item.sizeLabel}
                      {item.spice ? ` · ${item.spice}` : ""}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-orange-400">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t border-white/[0.08] pt-3 text-sm font-black">
              <span>Total</span>
              <span className="text-orange-400">{formatPrice(placed.total)}</span>
            </div>
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-white/30">
            <ShieldCheck className="h-3 w-3 text-emerald-400" />
            Demo order — no payment was processed. Saved in this browser only.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/orders"
              className="btn-flame inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Package className="h-4 w-4" />
              View order history
            </Link>
            <Link href="/menu" className="btn-ghost rounded-full px-6 py-3 text-sm font-semibold">
              Order something else
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.hydrated && cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 pb-16 pt-32 text-center sm:px-8">
        <div className="panel flex flex-col items-center px-6 py-16">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
            <ShoppingBag className="h-8 w-8 text-white/30" />
          </div>
          <h1 className="mt-5 text-xl font-bold">Nothing to check out yet</h1>
          <p className="mt-2 max-w-sm text-sm text-white/40">
            Add a few dishes to your bag and the checkout will be waiting.
          </p>
          <Link href="/menu" className="btn-flame mt-7 rounded-full px-6 py-3 text-sm font-semibold">
            Browse the menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-28 sm:px-8 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.1),transparent_65%)]" />

      <div className="relative mb-7">
        <span className="eyebrow">Demo checkout</span>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Complete your order</h1>
        <p className="mt-2 text-sm text-white/45">
          Frontend only — nothing is charged and no data leaves this browser.
        </p>
      </div>

      <div className="mb-6 flex items-center gap-2">
        {steps.map((label, index) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (index < step) setStep(index);
              }}
              disabled={index > step}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                index === step
                  ? "bg-orange-500 text-white"
                  : index < step
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-white/[0.04] text-white/35"
              }`}
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-black/20 text-[9px]">
                {index < step ? <Check className="h-2.5 w-2.5" /> : index + 1}
              </span>
              {label}
            </button>
            {index < steps.length - 1 ? (
              <span
                className={`h-px flex-1 ${index < step ? "bg-emerald-500/40" : "bg-white/[0.08]"}`}
              />
            ) : null}
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="panel overflow-hidden">
          <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="p-5 sm:p-7"
            >
              {step === 0 ? (
                <div>
                  <div className="flex items-center gap-2.5">
                    <User className="h-4 w-4 text-orange-400" />
                    <h2 className="text-base font-bold">Your details</h2>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="field-label">First name</span>
                      <input
                        value={customer.firstName}
                        onChange={(event) => updateCustomer("firstName", event.target.value)}
                        autoComplete="given-name"
                        className={`field ${errors.firstName ? "field-error" : ""}`}
                        placeholder="Jane"
                      />
                      {errors.firstName ? (
                        <span className="mt-1 block text-[10px] text-red-400">{errors.firstName}</span>
                      ) : null}
                    </label>
                    <label className="block">
                      <span className="field-label">Last name</span>
                      <input
                        value={customer.lastName}
                        onChange={(event) => updateCustomer("lastName", event.target.value)}
                        autoComplete="family-name"
                        className={`field ${errors.lastName ? "field-error" : ""}`}
                        placeholder="Doe"
                      />
                      {errors.lastName ? (
                        <span className="mt-1 block text-[10px] text-red-400">{errors.lastName}</span>
                      ) : null}
                    </label>
                    <label className="block">
                      <span className="field-label">Email</span>
                      <input
                        type="email"
                        value={customer.email}
                        onChange={(event) => updateCustomer("email", event.target.value)}
                        autoComplete="email"
                        className={`field ${errors.email ? "field-error" : ""}`}
                        placeholder="jane@example.com"
                      />
                      {errors.email ? (
                        <span className="mt-1 block text-[10px] text-red-400">{errors.email}</span>
                      ) : null}
                    </label>
                    <label className="block">
                      <span className="field-label">Phone</span>
                      <input
                        type="tel"
                        value={customer.phone}
                        onChange={(event) => updateCustomer("phone", event.target.value)}
                        autoComplete="tel"
                        className={`field ${errors.phone ? "field-error" : ""}`}
                        placeholder="+91 98765 43210"
                      />
                      {errors.phone ? (
                        <span className="mt-1 block text-[10px] text-red-400">{errors.phone}</span>
                      ) : null}
                    </label>
                  </div>

                  <p className="mt-5 flex items-start gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[11px] leading-relaxed text-white/35">
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" />
                    This demo never sends email. Your details are stored in localStorage so the order
                    history can display them.
                  </p>
                </div>
              ) : null}

              {step === 1 ? (
                <div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-orange-400" />
                    <h2 className="text-base font-bold">Delivery address</h2>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="block sm:col-span-2">
                      <span className="field-label">Street address</span>
                      <input
                        value={address.address}
                        onChange={(event) => updateAddress("address", event.target.value)}
                        autoComplete="street-address"
                        className={`field ${errors.address ? "field-error" : ""}`}
                        placeholder="123 Food Street"
                      />
                      {errors.address ? (
                        <span className="mt-1 block text-[10px] text-red-400">{errors.address}</span>
                      ) : null}
                    </label>
                    <label className="block">
                      <span className="field-label">Apartment / floor (optional)</span>
                      <input
                        value={address.apartment}
                        onChange={(event) => updateAddress("apartment", event.target.value)}
                        className="field"
                        placeholder="Flat 4B"
                      />
                    </label>
                    <label className="block">
                      <span className="field-label">City</span>
                      <input
                        value={address.city}
                        onChange={(event) => updateAddress("city", event.target.value)}
                        autoComplete="address-level2"
                        className={`field ${errors.city ? "field-error" : ""}`}
                        placeholder="Mohali"
                      />
                      {errors.city ? (
                        <span className="mt-1 block text-[10px] text-red-400">{errors.city}</span>
                      ) : null}
                    </label>
                    <label className="block">
                      <span className="field-label">Postal code</span>
                      <input
                        value={address.postalCode}
                        onChange={(event) => updateAddress("postalCode", event.target.value)}
                        autoComplete="postal-code"
                        className={`field ${errors.postalCode ? "field-error" : ""}`}
                        placeholder="160071"
                      />
                      {errors.postalCode ? (
                        <span className="mt-1 block text-[10px] text-red-400">{errors.postalCode}</span>
                      ) : null}
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="field-label">Delivery notes (optional)</span>
                      <textarea
                        value={address.notes}
                        onChange={(event) => updateAddress("notes", event.target.value)}
                        rows={3}
                        className="field resize-none"
                        placeholder="Ring the bell twice, leave at the door…"
                      />
                    </label>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-orange-400/25 bg-orange-500/[0.06] p-3 text-[11px] text-orange-200/80">
                    <Truck className="h-4 w-4 shrink-0 text-orange-400" />
                    {cart.shipping === 0
                      ? "Free delivery unlocked on this order."
                      : `Delivery ${formatPrice(cart.shipping)} — free over $40.`}
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div>
                  <div className="flex items-center gap-2.5">
                    <CreditCard className="h-4 w-4 text-orange-400" />
                    <h2 className="text-base font-bold">Payment method</h2>
                  </div>

                  <div className="mt-5 space-y-2">
                    {paymentMethods.map(({ id, label, icon: Icon, hint }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPayment(id)}
                        aria-pressed={payment === id}
                        className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
                          payment === id
                            ? "border-orange-400/60 bg-orange-500/[0.07]"
                            : "border-white/10 bg-white/[0.02] hover:border-white/25"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                            payment === id ? "bg-orange-500 text-white" : "bg-white/[0.05] text-white/50"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-semibold">{label}</span>
                          <span className="text-[10px] text-white/35">{hint}</span>
                        </span>
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                            payment === id ? "border-orange-400 bg-orange-500" : "border-white/20"
                          }`}
                        >
                          {payment === id ? <Check className="h-2.5 w-2.5" /> : null}
                        </span>
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    {payment.startsWith("Card") ? (
                      <motion.div
                        key="card"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          <label className="block sm:col-span-2">
                            <span className="field-label">Demo card number</span>
                            <input
                              value={card.number}
                              onChange={(event) => {
                                setCard((current) => ({ ...current, number: event.target.value }));
                                setErrors((current) => ({ ...current, number: "" }));
                              }}
                              inputMode="numeric"
                              className={`field ${errors.number ? "field-error" : ""}`}
                              placeholder="4242 4242 4242 4242"
                            />
                            {errors.number ? (
                              <span className="mt-1 block text-[10px] text-red-400">{errors.number}</span>
                            ) : null}
                          </label>
                          <label className="block sm:col-span-2">
                            <span className="field-label">Name on card</span>
                            <input
                              value={card.name}
                              onChange={(event) => {
                                setCard((current) => ({ ...current, name: event.target.value }));
                                setErrors((current) => ({ ...current, name: "" }));
                              }}
                              className={`field ${errors.name ? "field-error" : ""}`}
                              placeholder="Jane Doe"
                            />
                            {errors.name ? (
                              <span className="mt-1 block text-[10px] text-red-400">{errors.name}</span>
                            ) : null}
                          </label>
                          <label className="block">
                            <span className="field-label">Expiry</span>
                            <input
                              value={card.expiry}
                              onChange={(event) => {
                                setCard((current) => ({ ...current, expiry: event.target.value }));
                                setErrors((current) => ({ ...current, expiry: "" }));
                              }}
                              className={`field ${errors.expiry ? "field-error" : ""}`}
                              placeholder="12/28"
                            />
                            {errors.expiry ? (
                              <span className="mt-1 block text-[10px] text-red-400">{errors.expiry}</span>
                            ) : null}
                          </label>
                          <label className="block">
                            <span className="field-label">CVC</span>
                            <input
                              value={card.cvc}
                              onChange={(event) => {
                                setCard((current) => ({ ...current, cvc: event.target.value }));
                                setErrors((current) => ({ ...current, cvc: "" }));
                              }}
                              inputMode="numeric"
                              className={`field ${errors.cvc ? "field-error" : ""}`}
                              placeholder="123"
                            />
                            {errors.cvc ? (
                              <span className="mt-1 block text-[10px] text-red-400">{errors.cvc}</span>
                            ) : null}
                          </label>
                        </div>
                      </motion.div>
                    ) : null}

                    {payment.startsWith("UPI") ? (
                      <motion.div
                        key="upi"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <label className="mt-4 block">
                          <span className="field-label">UPI ID (demo)</span>
                          <input
                            value={upi}
                            onChange={(event) => {
                              setUpi(event.target.value);
                              setErrors((current) => ({ ...current, upi: "" }));
                            }}
                            className={`field ${errors.upi ? "field-error" : ""}`}
                            placeholder="jane@okbank"
                          />
                          {errors.upi ? (
                            <span className="mt-1 block text-[10px] text-red-400">{errors.upi}</span>
                          ) : null}
                        </label>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-3 text-[11px] leading-relaxed text-amber-200/70">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    This is a demo payment flow. No card is charged, no gateway is contacted and no
                    card details are stored.
                  </p>
                </div>
              ) : null}

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/60 transition-colors hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back
                  </button>
                ) : (
                  <Link
                    href="/cart"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white/45 hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to bag
                  </Link>
                )}

                {step < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="btn-flame btn-sheen inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
                  >
                    Continue
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={placeOrder}
                    className="btn-flame btn-sheen inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
                  >
                    Place demo order · {formatPrice(cart.total)}
                    <Check className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
        </div>

        {/* ── Summary ───────────────────────────────────── */}
        <div className="lg:sticky lg:top-24">
          <div className="panel p-5">
            <h2 className="text-base font-bold">Order summary</h2>

            <ul className="mt-4 max-h-[280px] space-y-3 overflow-y-auto pr-1">
              {cart.items.map((item) => (
                <li key={item.key} className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <img src={item.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[9px] font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold">{item.name}</p>
                    <p className="text-[10px] text-white/35">
                      {item.sizeLabel}
                      {item.spice ? ` · ${item.spice}` : ""}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-orange-400">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <form onSubmit={applyPromo} className="mt-4 flex gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3">
                <Tag className="h-3.5 w-3.5 text-white/35" />
                <input
                  value={promoInput}
                  onChange={(event) => {
                    setPromoInput(event.target.value);
                    setPromoMessage(null);
                  }}
                  placeholder="Promo code"
                  aria-label="Promo code"
                  className="w-full bg-transparent py-2 text-[11px] uppercase outline-none placeholder:normal-case placeholder:text-white/30"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl border border-white/10 bg-white/[0.05] px-3 text-[11px] font-semibold text-white/80 hover:border-orange-400/40"
              >
                Apply
              </button>
            </form>

            {promoMessage ? (
              <p
                role="status"
                className={`mt-2 flex items-center gap-1.5 text-[10px] ${
                  promoMessage.ok ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {promoMessage.ok ? <Check className="h-3 w-3" /> : null}
                {promoMessage.text}
              </p>
            ) : null}

            <dl className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 text-xs">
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
              <div className="flex justify-between border-t border-white/[0.07] pt-2.5 text-base font-black">
                <dt>Total</dt>
                <dd className="text-orange-400">{formatPrice(cart.total)}</dd>
              </div>
            </dl>

            <p className="mt-3 text-[10px] leading-relaxed text-white/30">
              Prices include taxes. This is a portfolio demo — nothing is charged and no data leaves
              your browser.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
