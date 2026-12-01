"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Sparkles, Tag } from "lucide-react";
import { dishes } from "@/data/dishes";
import { formatPrice } from "@/lib/format";

export default function OfferSection() {
  const [copied, setCopied] = useState(false);
  const bundle = dishes[0];
  const saving = bundle.compareAt ? bundle.compareAt - bundle.price : 0;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("FEED10");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative z-10 py-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="panel edge-highlight relative overflow-hidden rounded-[1.75rem]"
        >
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-orange-500/25 blur-[100px] animate-drift" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-amber-400/10 blur-[90px] animate-glow" />

          <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:p-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-orange-200">
                <Sparkles className="h-3 w-3" />
                This week only
              </span>

              <h2 className="mt-5 text-3xl font-black leading-[1.05] tracking-tight text-balance sm:text-4xl lg:text-[3rem]">
                10% off your
                <br />
                first <span className="gradient-text">order.</span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">
                Use the code at checkout and we&apos;ll take a slice off the total. Free delivery on
                everything over {formatPrice(40)}.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copy}
                  className="group flex items-center gap-3 rounded-2xl border border-dashed border-orange-400/45 bg-orange-500/[0.07] px-4 py-3 transition-colors hover:border-orange-300/70"
                >
                  <Tag className="h-4 w-4 text-orange-400" />
                  <span className="font-mono text-sm font-bold tracking-[0.18em] text-orange-200">
                    FEED10
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/[0.06] text-white/60 transition-colors group-hover:text-white">
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </span>
                </button>

                <Link
                  href="/menu"
                  className="btn-flame btn-sheen inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                >
                  Use it now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-3 h-4 text-[11px] text-emerald-400" role="status">
                {copied ? "Code copied — paste it in your cart." : ""}
              </p>
            </div>

            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ rotate: [0, 6, 0], y: [0, -10, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full max-w-[360px]"
              >
                <div className="panel relative overflow-hidden rounded-[1.5rem] p-3">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.15rem]">
                    <img
                      src={bundle.image}
                      alt={bundle.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">
                      Save {formatPrice(saving)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-1.5 pb-1 pt-3">
                    <div>
                      <p className="text-xs font-bold">{bundle.name}</p>
                      <p className="text-[10px] text-white/40">Chef&apos;s pick · {bundle.prepTime}</p>
                    </div>
                    <span className="text-base font-black text-orange-400">
                      {formatPrice(bundle.price)}
                    </span>
                  </div>
                </div>
              </motion.div>

              <div className="pointer-events-none absolute -right-2 top-0 flex h-16 w-16 rotate-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-center text-[11px] font-black leading-tight text-black shadow-[0_20px_40px_-14px_rgba(249,115,22,0.9)]">
                SAVE
                <br />
                10%
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
