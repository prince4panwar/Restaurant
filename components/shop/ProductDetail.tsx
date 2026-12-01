"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Clock,
  Flame,
  Heart,
  Leaf,
  ShieldCheck,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import ProductGrid from "@/components/ProductGrid";
import Stars from "@/components/ui/Stars";
import QtyStepper from "@/components/ui/QtyStepper";
import SectionHeading from "@/components/ui/SectionHeading";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

const tabs = ["Details", "Ingredients", "Reviews"] as const;
type Tab = (typeof tabs)[number];

export default function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const cart = useCart();
  const wishlist = useWishlist();
  const router = useRouter();

  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const [spice, setSpice] = useState(product.spice?.[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [tab, setTab] = useState<Tab>("Details");
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 });
  const [justAdded, setJustAdded] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  const size = product.sizes.find((option) => option.id === sizeId) ?? product.sizes[0];
  const unitPrice = useMemo(() => Number((product.price + size.priceDelta).toFixed(2)), [product.price, size]);
  const saved = wishlist.hydrated && wishlist.has(product.id);
  const soldOut = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const discount = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;

  useLockBodyScroll(lightbox);

  const handleZoomMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = imageRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setZoom({
      active: true,
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  const addToCart = () => {
    cart.addItem(product, { sizeId, spice: spice || undefined, quantity });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const buyNow = () => {
    cart.addItem(product, { sizeId, spice: spice || undefined, quantity });
    router.push("/checkout");
  };

  return (
    <div className="relative pb-4">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.12),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-28">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] text-white/35">
          <Link href="/" className="hover:text-orange-400">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/menu" className="hover:text-orange-400">
            Menu
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            href={`/menu?category=${encodeURIComponent(product.category)}`}
            className="hover:text-orange-400"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white/60">{product.name}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* ── Gallery ─────────────────────────────────── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1200 }}
              className="panel relative overflow-hidden rounded-[1.75rem] p-3"
            >
              <div
                ref={imageRef}
                onMouseMove={handleZoomMove}
                onMouseLeave={() => setZoom((current) => ({ ...current, active: false }))}
                onClick={() => setLightbox(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") setLightbox(true);
                }}
                aria-label={`Zoom ${product.name} image`}
                className="group relative aspect-square cursor-zoom-in overflow-hidden rounded-[1.35rem] bg-black"
              >
                <motion.img
                  src={product.gallery[activeImage] ?? product.image}
                  alt={`${product.name} — view ${activeImage + 1}`}
                  animate={
                    zoom.active
                      ? { scale: 1.85, transformOrigin: `${zoom.x}% ${zoom.y}%` }
                      : { scale: 1, transformOrigin: "50% 50%" }
                  }
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  {product.tag}
                </span>

                {discount > 0 ? (
                  <span className="pointer-events-none absolute left-4 top-12 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-bold text-emerald-300 ring-1 ring-emerald-400/30 backdrop-blur">
                    Save {discount}%
                  </span>
                ) : null}

                <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-[10px] font-semibold text-white/80 backdrop-blur">
                  <ZoomIn className="h-3 w-3" />
                  Hover to zoom · click to expand
                </span>
              </div>

              <div className="mt-3 flex gap-2">
                {product.gallery.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show image ${index + 1}`}
                    aria-pressed={activeImage === index}
                    className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                      activeImage === index
                        ? "border-orange-500"
                        : "border-white/10 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                { icon: Clock, label: "Prep time", value: product.prepTime },
                { icon: Flame, label: "Energy", value: `${product.calories} kcal` },
                { icon: Truck, label: "Delivery", value: "30 min" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
                  <Icon className="h-3.5 w-3.5 text-orange-400" />
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.12em] text-white/30">{label}</p>
                  <p className="text-[11px] font-semibold text-white/80">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Info ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:py-1"
          >
            <div className="flex items-center gap-3">
              <span className="eyebrow">{product.category}</span>
              <span className="h-px w-8 bg-gradient-to-r from-orange-500 to-transparent" />
            </div>

            <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[2.7rem]">
              {product.name}
            </h1>

            <button
              type="button"
              onClick={() => {
                setTab("Reviews");
                document.getElementById("product-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="mt-3 flex items-center gap-2 text-left"
            >
              <Stars rating={product.rating} />
              <span className="text-sm font-bold">{product.rating}</span>
              <span className="text-xs text-white/40 underline-offset-2 hover:underline">
                ({product.reviewCount} reviews)
              </span>
            </button>

            <p className="mt-4 text-sm leading-relaxed text-white/55">{product.desc}</p>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <span className="text-3xl font-black text-orange-400">{formatPrice(unitPrice)}</span>
              {product.compareAt ? (
                <span className="text-base text-white/30 line-through">
                  {formatPrice(product.compareAt + size.priceDelta)}
                </span>
              ) : null}
              <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-white/40">
                taxes included
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2 text-[11px]">
              {soldOut ? (
                <span className="flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 font-semibold text-red-300">
                  Sold out for today
                </span>
              ) : lowStock ? (
                <span className="flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 font-semibold text-amber-300">
                  Only {product.stock} left
                </span>
              ) : (
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-semibold text-emerald-300">
                  <Check className="h-3 w-3" /> In stock · made to order
                </span>
              )}
            </div>

            {/* Size */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="field-label mb-0">Choose a size</span>
                <span className="text-[10px] text-white/30">{size.label}</span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {product.sizes.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSizeId(option.id)}
                    aria-pressed={sizeId === option.id}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                      sizeId === option.id
                        ? "border-orange-400/70 bg-orange-500/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <span className="block text-[11px] font-semibold">{option.label}</span>
                    <span className="mt-0.5 block text-[10px] text-white/40">
                      {option.priceDelta === 0
                        ? "Included"
                        : `+${formatPrice(option.priceDelta)}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Spice */}
            {product.spice?.length ? (
              <div className="mt-5">
                <span className="field-label">Spice level</span>
                <div className="flex flex-wrap gap-2">
                  {product.spice.map((level, index) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSpice(level)}
                      aria-pressed={spice === level}
                      className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-semibold transition-all ${
                        spice === level
                          ? "border-orange-400/70 bg-orange-500/10 text-orange-200"
                          : "border-white/10 text-white/55 hover:border-white/25"
                      }`}
                    >
                      {Array.from({ length: index + 1 }).map((_, flame) => (
                        <Flame key={flame} className="h-3 w-3 text-orange-400" />
                      ))}
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Qty + actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <QtyStepper
                value={quantity}
                onDecrease={() => setQuantity((value) => Math.max(1, value - 1))}
                onIncrease={() => setQuantity((value) => Math.min(20, value + 1))}
              />

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                disabled={soldOut}
                onClick={addToCart}
                className={`flex h-11 flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white transition-colors ${
                  soldOut
                    ? "cursor-not-allowed bg-white/10 text-white/40"
                    : justAdded
                      ? "bg-emerald-500"
                      : "bg-orange-500 hover:bg-orange-400"
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" /> Added to bag
                  </>
                ) : (
                  <>Add to bag · {formatPrice(unitPrice * quantity)}</>
                )}
              </motion.button>

              <motion.button
                type="button"
                onClick={() => wishlist.toggle(product.id)}
                whileTap={{ scale: 0.9 }}
                aria-pressed={saved}
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                  saved
                    ? "border-orange-400/60 bg-orange-500/10 text-orange-400"
                    : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white"
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? "fill-orange-400" : ""}`} />
              </motion.button>
            </div>

            <button
              type="button"
              onClick={buyNow}
              disabled={soldOut}
              className="btn-ghost mt-2.5 w-full rounded-xl px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
            >
              Order now — go to checkout
            </button>

            <div className="mt-6 grid gap-2 border-t border-white/[0.07] pt-5 text-[11px] text-white/45 sm:grid-cols-2">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Demo checkout · no real payment
              </span>
              <span className="flex items-center gap-2">
                <Truck className="h-3.5 w-3.5 text-orange-400" />
                Free delivery over $40
              </span>
              <span className="flex items-center gap-2">
                <Leaf className="h-3.5 w-3.5 text-lime-400" />
                Vegetarian options available
              </span>
              <span className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                Made fresh, never reheated
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── Tabs ──────────────────────────────────────── */}
        <div id="product-tabs" className="mt-14 scroll-mt-28">
          <div className="flex flex-wrap gap-1.5 border-b border-white/[0.07] pb-0">
            {tabs.map((entry) => (
              <button
                key={entry}
                type="button"
                onClick={() => setTab(entry)}
                aria-pressed={tab === entry}
                className={`relative px-4 py-3 text-sm font-semibold transition-colors ${
                  tab === entry ? "text-white" : "text-white/40 hover:text-white/70"
                }`}
              >
                {entry}
                {entry === "Reviews" ? ` (${product.reviews.length})` : ""}
                {tab === entry ? (
                  <motion.span
                    layoutId="product-tab"
                    className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-orange-500"
                  />
                ) : null}
              </button>
            ))}
          </div>

          <div className="pt-6">
            {tab === "Details" ? (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]"
                >
                  <div>
                    <h2 className="text-lg font-bold">About this dish</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55">
                      {product.longDescription}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {product.ingredients.map((ingredient) => (
                        <span
                          key={ingredient}
                          className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-[11px] text-white/55"
                        >
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                  <dl className="panel space-y-2.5 p-5 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-white/40">Category</dt>
                      <dd className="font-semibold">{product.category}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/40">Prep time</dt>
                      <dd className="font-semibold">{product.prepTime}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/40">Energy</dt>
                      <dd className="font-semibold">{product.calories} kcal</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/40">Rating</dt>
                      <dd className="font-semibold">{product.rating} / 5</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-white/40">Stock today</dt>
                      <dd className="font-semibold">{product.stock} portions</dd>
                    </div>
                  </dl>
                </motion.div>
              ) : tab === "Ingredients" ? (
                <motion.div
                  key="ingredients"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <h2 className="text-lg font-bold">What goes in</h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {product.ingredients.map((ingredient) => (
                      <li
                        key={ingredient}
                        className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 text-sm text-white/70"
                      >
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15 text-[10px] font-bold text-orange-400">
                          <Check className="h-3 w-3" />
                        </span>
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-xs leading-relaxed text-white/35">
                    Allergens: prepared in a kitchen that handles gluten, dairy, eggs and nuts. Tell
                    us about allergies in the order notes and the kitchen will adjust where possible.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-6 lg:grid-cols-[260px_1fr]"
                >
                  <div className="panel h-fit p-5 text-center">
                    <p className="text-5xl font-black text-orange-400">{product.rating}</p>
                    <div className="mt-2 flex justify-center">
                      <Stars rating={product.rating} className="h-4 w-4" />
                    </div>
                    <p className="mt-2 text-xs text-white/40">
                      Based on {product.reviewCount} verified orders
                    </p>
                    <div className="mt-4 space-y-1.5 text-left">
                      {[5, 4, 3].map((star) => (
                        <div key={star} className="flex items-center gap-2 text-[10px] text-white/35">
                          <span className="w-3">{star}</span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-orange-500"
                              style={{ width: `${star === 5 ? 82 : star === 4 ? 14 : 4}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {product.reviews.map((review) => (
                      <li key={review.id} className="panel p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-bold">{review.author}</p>
                            <p className="mt-0.5 text-[11px] text-white/35">
                              Verified order · {new Date(review.date).toLocaleDateString("en-US", {
                                month: "short",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                          <Stars rating={review.rating} />
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-white/60">{review.body}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
          </div>
        </div>

        {/* ── Related ───────────────────────────────────── */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Goes well with"
            title={
              <>
                You might also <span className="gradient-text">like.</span>
              </>
            }
            action={{ href: "/menu", label: "Browse everything" }}
          />
          <ProductGrid products={related} />
        </div>

        <div className="mt-10">
          <Link href="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-white/50 hover:text-orange-400">
            <ArrowLeft className="h-4 w-4" />
            Back to the menu
          </Link>
        </div>
      </div>

      {/* ── Lightbox ────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} enlarged image`}
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close image"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              src={product.gallery[activeImage] ?? product.image}
              alt={product.name}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[86vh] w-auto max-w-full rounded-2xl object-contain"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
