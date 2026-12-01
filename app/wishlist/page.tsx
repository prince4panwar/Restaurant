"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { dishes } from "@/data/dishes";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";

export default function WishlistPage() {
  const wishlist = useWishlist();
  const cart = useCart();
  const saved = dishes.filter((dish) => wishlist.ids.includes(dish.id));

  const addAll = () => {
    saved.forEach((dish) => cart.addItem(dish));
  };

  return (
    <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-28 sm:px-8 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.1),transparent_65%)]" />

      <div className="relative mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="eyebrow">Saved for later</span>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Your wishlist</h1>
          <p className="mt-2 text-sm text-white/45">
            {wishlist.hydrated
              ? `${saved.length} ${saved.length === 1 ? "dish" : "dishes"} saved in this browser`
              : "Loading your wishlist…"}
          </p>
        </div>

        {saved.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={addAll}
              className="btn-flame inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add all to bag
            </button>
            <button
              type="button"
              onClick={wishlist.clear}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-xs font-semibold text-white/55 transition-colors hover:border-red-400/40 hover:text-red-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear all
            </button>
          </div>
        ) : null}
      </div>

      {!wishlist.hydrated ? (
        <div className="panel h-64 animate-pulse" />
      ) : saved.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="panel flex flex-col items-center justify-center px-6 py-20 text-center"
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
            <Heart className="h-8 w-8 text-white/30" />
          </div>
          <h2 className="mt-5 text-xl font-bold">No favourites yet</h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/40">
            Tap the heart on any dish and it will wait here until you are ready to order.
          </p>
          <Link
            href="/menu"
            className="btn-flame mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            Find something good
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {saved.map((dish, index) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={dish} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
