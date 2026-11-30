"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CtaBanner() {
  return (
    <section className="relative z-10 py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="panel relative overflow-hidden">
            <div className="pointer-events-none absolute -left-16 top-0 h-64 w-64 rounded-full bg-orange-500/25 blur-[90px] animate-drift" />
            <div className="pointer-events-none absolute bottom-0 right-1/3 h-40 w-40 rounded-full bg-amber-500/10 blur-[80px] animate-glow" />

            <div className="relative grid items-center gap-6 p-8 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
              <div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                  Limited Time
                </span>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  Don&apos;t Miss Out!
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60 sm:text-[15px]">
                  Treat yourself to our exclusive specials — freshly baked, generously topped and
                  made for sharing.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/menu"
                    className="btn-flame inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                  >
                    Order Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="text-xs text-white/45">Free delivery over $30</span>
                </div>
              </div>

              <div className="relative flex h-44 items-center justify-center lg:h-56">
                <div className="absolute right-1/2 h-52 w-52 translate-x-1/2 lg:right-[-1.5rem] lg:h-[21rem] lg:w-[21rem] lg:translate-x-0">
                  <motion.img
                    src="/images/hero-pizza.jpg"
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full rounded-full object-cover opacity-95 [mask-image:radial-gradient(circle,black_56%,transparent_74%)]"
                    animate={{ rotate: [0, 7, 0], y: [0, -12, 0] }}
                    transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
