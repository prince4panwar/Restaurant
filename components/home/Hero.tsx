"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown, Clock, Plus, ShieldCheck, Star, Truck } from "lucide-react";
import Stage from "@/components/Stage";
import HeroScene from "@/components/three/HeroScene";
import { dishes } from "@/data/dishes";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/format";

const trust = [
  { icon: Star, label: "4.9 average rating" },
  { icon: Truck, label: "30 min delivery" },
  { icon: ShieldCheck, label: "Demo checkout" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const cart = useCart();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const spotlight = useTransform(scrollYProgress, [0, 1], [0.55, 0]);

  const spotlightDish = dishes[0];

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden pb-10 pt-24 sm:pt-28 lg:pb-0"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-8 h-[26rem] w-[26rem] rounded-full bg-orange-600/15 blur-[130px] animate-drift" />
        <div
          className="absolute right-0 top-40 h-[22rem] w-[22rem] rounded-full bg-amber-500/10 blur-[120px] animate-drift"
          style={{ animationDelay: "-8s" }}
        />
        <div className="absolute inset-0 bg-dots opacity-[0.35] [mask-image:radial-gradient(ellipse_at_50%_25%,black,transparent_72%)]" />
        <motion.div
          style={reduce ? undefined : { opacity: spotlight }}
          className="absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.14),transparent_65%)] blur-2xl"
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-16 sm:px-8 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.04fr_0.96fr] lg:gap-4 lg:pb-0">
        <motion.div style={reduce ? undefined : { y: copyY, opacity: fade }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/[0.08] px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-orange-400 animate-ping-soft" />
              <span className="relative h-2 w-2 rounded-full bg-orange-500" />
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-200 sm:text-[11px]">
              Open daily · 11 AM – 11 PM
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-[2.9rem] font-black leading-[0.98] tracking-tight text-balance sm:text-6xl lg:text-[4.35rem]"
          >
            Bold Flavours,
            <br />
            Delivered <span className="gradient-text">Hot.</span>
          </motion.h1>

          <svg viewBox="0 0 220 14" className="mt-3 h-3 w-48 sm:w-56" fill="none" aria-hidden="true">
            <motion.path
              d="M2 9 C 40 2, 70 14, 110 7 S 180 2, 218 9"
              stroke="#f97316"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 5.5,
                times: [0, 0.35, 0.85, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </svg>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/60 sm:text-base"
          >
            48-hour sourdough, hand-rolled pasta and desserts worth saving room for. Built in the
            open kitchen, at your door in about thirty minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              href="/menu"
              className="btn-flame btn-sheen inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
            >
              Order Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/specials"
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
            >
              Today&apos;s Specials
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[11px] text-white/45"
          >
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 text-orange-400" />
                {label}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-7 flex items-center gap-4"
          >
            <div className="flex -space-x-2.5">
              {["A", "R", "S", "M"].map((initial, index) => (
                <div
                  key={initial}
                  className="animate-float-soft flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0b0b0b] bg-gradient-to-br from-orange-500/85 to-orange-700 text-[11px] font-bold"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  {initial}
                </div>
              ))}
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#0b0b0b] bg-white/10 text-[10px] font-semibold">
                10K
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-3.5 w-3.5 fill-orange-400 text-orange-400" />
                ))}
                <span className="ml-1.5 text-sm font-bold">4.9</span>
              </div>
              <p className="mt-1 text-[11px] text-white/45">From 2,000+ happy guests</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={reduce ? undefined : { y: stageY }} className="relative">
          <HeroScene />
          <Stage
            src="/images/hero-pizza.jpg"
            alt="Wood-fired margherita pizza at WorldPlate"
            badge={{ value: "4.9", label: "2,000+ happy guests" }}
          />

          <motion.div
            initial={{ opacity: 0, x: 24, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -bottom-2 right-0 z-20 w-[228px] sm:right-2 sm:w-[260px]"
          >
            <div className="glass panel edge-highlight relative overflow-hidden rounded-2xl p-3">
              <div className="flex items-center gap-3">
                <img
                  src={spotlightDish.image}
                  alt={spotlightDish.name}
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold">{spotlightDish.name}</p>
                  <p className="mt-0.5 text-[10px] text-white/45">
                    ★ {spotlightDish.rating} · {formatPrice(spotlightDish.price)}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => cart.addItem(spotlightDish)}
                  aria-label={`Add ${spotlightDish.name} to cart`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white transition-colors hover:bg-orange-400"
                >
                  <Plus className="h-4 w-4" />
                </motion.button>
              </div>
              <div className="mt-2.5 flex items-center gap-1.5 border-t border-white/[0.07] pt-2.5 text-[10px] text-white/40">
                <Clock className="h-3 w-3 text-orange-400" />
                Ready in 18–22 min
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        style={reduce ? undefined : { opacity: fade }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/35">Scroll to taste</span>
        <motion.div
          animate={{ y: [0, 7, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-orange-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
