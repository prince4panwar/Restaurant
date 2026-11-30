"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import Stage from "./Stage";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  cta: { href: string; label: string };
  image?: string;
  imageAlt?: string;
  stage?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  cta,
  image,
  imageAlt,
  stage,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-12 pt-32 sm:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[6%] top-24 h-72 w-72 rounded-full bg-orange-600/20 blur-[110px] animate-drift" />
        <div
          className="absolute right-[8%] top-48 h-64 w-64 rounded-full bg-amber-500/10 blur-[120px] animate-drift"
          style={{ animationDelay: "-7s" }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
        <div>
          <motion.div
            className="mb-5 flex items-center gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-orange-400">
              {eyebrow}
            </span>
            <motion.span
              className="block h-px bg-gradient-to-r from-orange-500 to-transparent"
              initial={{ width: 0 }}
              animate={{ width: 56 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>

          <motion.h1
            className="text-4xl font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.6rem]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            {title}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/60 sm:text-base"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {description}
          </motion.p>

          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            <Link
              href={cta.href}
              className="btn-flame inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
            >
              {cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="[perspective:1400px]"
          initial={{ opacity: 0, scale: 0.9, rotateY: 14 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {stage ?? (image ? <Stage src={image} alt={imageAlt ?? ""} /> : null)}
        </motion.div>
      </div>
    </section>
  );
}
