"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Heart, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { formatPrice } from "@/lib/format";
import type { Product, Tone } from "@/lib/types";

const tones: Record<Tone, string> = {
  flame: "bg-orange-500/90",
  lime: "bg-lime-500/90",
  sky: "bg-sky-500/90",
  violet: "bg-violet-500/90",
};

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(50);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 20 });
  const glareX = useSpring(rawGlareX, { stiffness: 180, damping: 24 });
  const glareY = useSpring(rawGlareY, { stiffness: 180, damping: 24 });
  const [hovered, setHovered] = useState(false);

  const glare = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.16), transparent 62%)`;

  const cart = useCart();
  const wishlist = useWishlist();
  const saved = wishlist.hydrated && wishlist.has(product.id);
  const soldOut = product.stock === 0;
  const discount = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node || reduce) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 13);
    rotateX.set(-(py - 0.5) * 13);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
    setHovered(false);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: Math.min(index, 6) * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="h-full [perspective:1200px]"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={reset}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="panel panel-hover group relative flex h-full flex-col overflow-hidden p-3"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.15rem] bg-black/40">
          <Link href={`/menu/${product.slug}`} aria-label={`View ${product.name}`} className="block h-full w-full">
            <motion.img
              src={product.image}
              alt={product.name}
              loading="lazy"
              decoding="async"
              animate={hovered && !reduce ? { scale: 1.09, y: -6 } : { scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover"
            />
          </Link>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />

          <span
            className={`pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg ${tones[product.tone]}`}
          >
            {product.tag}
          </span>

          {discount > 0 ? (
            <span className="pointer-events-none absolute left-3 top-10 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-bold text-emerald-300 ring-1 ring-emerald-400/30 backdrop-blur">
              −{discount}%
            </span>
          ) : null}

          <motion.button
            type="button"
            onClick={() => wishlist.toggle(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
            whileTap={{ scale: 0.82 }}
            animate={saved ? { scale: [1, 1.25, 1] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-orange-500/90"
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                saved ? "fill-orange-400 text-orange-400" : "text-white"
              }`}
            />
          </motion.button>

          <div
            className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm"
            style={{ transform: "translateZ(30px)" }}
          >
            ★ {product.rating}
          </div>

          {soldOut ? (
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-red-500/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
              Sold out
            </span>
          ) : product.stock <= 5 ? (
            <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-amber-300">
              Only {product.stock} left
            </span>
          ) : null}

          <motion.div
            aria-hidden="true"
            style={{ background: glare }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-0"
          />
        </div>

        <div className="flex flex-1 flex-col px-1.5 pb-1 pt-4" style={{ transform: "translateZ(28px)" }}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35">
              {product.category}
            </span>
            <span className="text-[10px] text-white/35">{product.prepTime}</span>
          </div>

          <Link href={`/menu/${product.slug}`} className="mt-1.5 block">
            <h3 className="text-[15px] font-bold leading-snug transition-colors group-hover:text-orange-400">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/45">{product.desc}</p>

          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-orange-400">{formatPrice(product.price)}</span>
                {product.compareAt ? (
                  <span className="text-xs text-white/30 line-through">{formatPrice(product.compareAt)}</span>
                ) : null}
              </div>
              <span className="text-[10px] text-white/30">from · taxes included</span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href={`/menu/${product.slug}`}
                className="hidden h-9 items-center gap-1.5 rounded-xl border border-white/10 px-2.5 text-[11px] font-semibold text-white/70 transition-colors hover:border-orange-400/40 hover:text-white sm:inline-flex"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Options
              </Link>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                disabled={soldOut}
                onClick={() => cart.addItem(product)}
                aria-label={`Add ${product.name} to cart`}
                className={`flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold text-white transition-colors ${
                  soldOut
                    ? "cursor-not-allowed bg-white/10 text-white/40"
                    : "bg-orange-500 hover:bg-orange-400"
                }`}
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
