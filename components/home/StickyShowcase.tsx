"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Flame, Leaf, Timer } from "lucide-react";
import { dishes } from "@/data/dishes";
import { scrollToPosition } from "@/lib/scroll";
import { formatPrice } from "@/lib/format";
import Stars from "@/components/ui/Stars";

const steps = [
  {
    icon: Leaf,
    title: "Sourced that morning",
    body: "Mushrooms, herbs and greens arrive from the market before service. Nothing sits, nothing is frozen.",
  },
  {
    icon: Flame,
    title: "Wood-fired at 430°C",
    body: "Ninety seconds in the oven gives the crust its blistered edge and that faint smoke you can taste.",
  },
  {
    icon: Timer,
    title: "Boxed and moving",
    body: "Truffle oil goes on last, the box is vented, and a rider leaves within four minutes of the bake.",
  },
];

export default function StickyShowcase() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const product = dishes[0];
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const rotate = useTransform(smooth, [0, 1], [-24, 24]);
  const scale = useTransform(smooth, [0, 0.5, 1], [0.86, 1.04, 0.92]);
  const floatY = useTransform(smooth, [0, 1], [30, -30]);
  const ringRotate = useTransform(smooth, [0, 1], [0, 180]);

  const [step, setStep] = useState(0);
  useMotionValueEvent(smooth, "change", (value) => {
    const next = value < 0.34 ? 0 : value < 0.68 ? 1 : 2;
    setStep((current) => (current === next ? current : next));
  });

  return (
    <section ref={wrapRef} className="relative h-[280vh]" aria-labelledby="signature-heading">
      <div className="sticky top-0 flex min-h-[100svh] items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/10 blur-[140px]" />
          <div className="absolute inset-0 bg-dots opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Signature dish</span>
            <h2
              id="signature-heading"
              className="mt-3 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-[3rem]"
            >
              The one people
              <br />
              come back <span className="gradient-text">for.</span>
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="text-2xl font-black text-orange-400">{formatPrice(product.price)}</span>
              {product.compareAt ? (
                <span className="text-sm text-white/30 line-through">{formatPrice(product.compareAt)}</span>
              ) : null}
              <Stars rating={product.rating} showValue reviews={product.reviewCount} />
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">{product.longDescription}</p>

            <div className="mt-8 space-y-3">
              {steps.map(({ icon: Icon, title, body }, index) => {
                const active = step === index;
                return (
                  <button
                    key={title}
                    type="button"
                    onClick={() => {
                      const node = wrapRef.current;
                      if (!node) return;
                      const top = node.offsetTop + (node.offsetHeight - window.innerHeight) * (index / 2.2);
                      scrollToPosition(top);
                    }}
                    aria-pressed={active}
                    className={`flex w-full items-start gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-500 ${
                      active
                        ? "border-orange-500/35 bg-orange-500/[0.07]"
                        : "border-white/[0.06] bg-white/[0.015] hover:border-white/15"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        active ? "bg-orange-500 text-white" : "bg-white/[0.05] text-white/45"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className={`block text-sm font-semibold ${active ? "text-white" : "text-white/65"}`}>
                        {title}
                      </span>
                      <motion.span
                        initial={false}
                        animate={{ height: active ? "auto" : 0, opacity: active ? 1 : 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="block overflow-hidden"
                      >
                        <span className="mt-1 block text-xs leading-relaxed text-white/45">{body}</span>
                      </motion.span>
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href={`/menu/${product.slug}`}
              className="btn-flame btn-sheen mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Order this dish
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <motion.div
              style={reduce ? undefined : { rotate: ringRotate }}
              className="absolute inset-[2%] rounded-full border border-dashed border-orange-400/20"
            />
            <div className="absolute inset-[12%] rounded-full border border-white/[0.06]" />
            <div className="absolute inset-[12%] rounded-full bg-orange-500/20 blur-[70px]" />

            <motion.div
              style={reduce ? undefined : { rotate, scale, y: floatY }}
              className="absolute inset-[14%] overflow-hidden rounded-full border border-white/10 shadow-[0_60px_140px_-50px_rgba(249,115,22,0.75)]"
            >
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="h-full w-full scale-105 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/10" />
              <div
                className="absolute inset-0"
                style={{
                  background: "radial-gradient(circle at 32% 22%, rgba(255,255,255,0.22), transparent 48%)",
                }}
              />
            </motion.div>

            <motion.div
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-2 top-8"
            >
              <div className="glass rounded-2xl px-3.5 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-white/40">Bake time</p>
                <p className="mt-0.5 text-sm font-bold">90 seconds</p>
              </div>
            </motion.div>

            <motion.div
              animate={reduce ? undefined : { y: [0, 14, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute -right-1 bottom-10"
            >
              <div className="glass rounded-2xl px-3.5 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.16em] text-white/40">Rating</p>
                <p className="mt-0.5 text-sm font-bold">
                  {product.rating} <span className="text-orange-400">★</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 flex w-40 -translate-x-1/2 gap-1.5">
          {steps.map((stepItem, index) => (
            <span
              key={stepItem.title}
              className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                step >= index ? "bg-orange-500" : "bg-white/12"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
