"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Award, ChevronDown, Clock, Star, Users, Utensils } from "lucide-react";
import Stage from "@/components/Stage";
import TickerBanner from "@/components/TickerBanner";
import DishGrid from "@/components/DishGrid";
import ValuesSection from "@/components/ValuesSection";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import { featuredDishes } from "@/data/dishes";

const stats = [
  { icon: Award, value: "5+", label: "Years of Service" },
  { icon: Users, value: "10K+", label: "Happy Customers" },
  { icon: Utensils, value: "50+", label: "Delicious Dishes" },
  { icon: Clock, value: "11 AM", label: "Open Daily" },
];

const guests = ["A", "R", "S", "M"];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const heroFade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen overflow-hidden pt-28 sm:pt-32"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-8 h-[26rem] w-[26rem] rounded-full bg-orange-600/15 blur-[130px] animate-drift" />
          <div
            className="absolute right-0 top-40 h-[22rem] w-[22rem] rounded-full bg-amber-500/10 blur-[120px] animate-drift"
            style={{ animationDelay: "-8s" }}
          />
          <div className="absolute inset-0 bg-dots opacity-[0.35] [mask-image:radial-gradient(ellipse_at_50%_25%,black,transparent_72%)]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-20 sm:px-8 lg:min-h-[calc(100vh-7rem)] lg:grid-cols-[1.02fr_0.98fr] lg:gap-4">
          <motion.div style={{ y: copyY, opacity: heroFade }}>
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
                Open Daily · 11 AM – 11 PM
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[2.7rem] font-black leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.2rem]"
            >
              Bold Flavours,
              <br />
              Warm <span className="gradient-text">Welcomes.</span>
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
              Handcrafted pizzas, pastas and small plates made with the finest ingredients — served
              with love, a little theatre and a lot of flavour.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/menu"
                className="btn-flame inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              >
                Explore Our Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              >
                Our Story
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <div className="flex -space-x-2.5">
                {guests.map((initial, index) => (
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

          <motion.div style={{ y: stageY }} className="relative">
            <Stage
              src="/images/hero-pizza.jpg"
              alt="Wood-fired margherita pizza at WorldPlate"
              badge={{ value: "4.9", label: "2,000+ happy guests" }}
            />
          </motion.div>
        </div>

        <motion.div
          style={{ opacity: heroFade }}
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/35">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4 text-orange-400" />
          </motion.div>
        </motion.div>
      </section>

      <TickerBanner />

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="relative z-10 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }, index) => (
              <Reveal key={label} delay={index * 0.08}>
                <div className="panel group h-full p-5 text-center transition-transform duration-500 hover:-translate-y-1.5">
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 transition-colors group-hover:bg-orange-500/20">
                    <Icon className="h-5 w-5 text-orange-400" />
                  </div>
                  <div className="gradient-text text-2xl font-black sm:text-3xl">{value}</div>
                  <div className="mt-1 text-[11px] text-white/45 sm:text-xs">{label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED DISHES ──────────────────────────────── */}
      <section className="relative z-10 pb-6 sm:pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                  This Month&apos;s Specials
                </span>
                <span className="h-px w-10 bg-gradient-to-r from-orange-500 to-transparent" />
              </div>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Chef&apos;s Special <span className="gradient-text">Creations</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-orange-400"
              >
                View Full Menu
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </Reveal>
          </div>

          <DishGrid dishes={featuredDishes} />
        </div>
      </section>

      <ValuesSection />
      <CtaBanner />
    </div>
  );
}
