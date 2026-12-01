"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import Stars from "@/components/ui/Stars";

const testimonials = [
  {
    quote:
      "We ordered for six people and everything arrived hot, boxed properly and exactly on time. The truffle pizza is the best thing on the menu.",
    name: "Aditi Mehta",
    role: "Regular since 2023",
    rating: 5,
    initials: "AM",
  },
  {
    quote:
      "The checkout took less than a minute and the order history meant reordering the same thing the next week was two taps. Small thing, big difference.",
    name: "Marcus Lee",
    role: "Ordered 14 times",
    rating: 5,
    initials: "ML",
  },
  {
    quote:
      "I came for the pasta and stayed for the lava cake. It is genuinely the sort of place you recommend before you have finished your plate.",
    name: "Sara Nair",
    role: "First-time guest",
    rating: 5,
    initials: "SN",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const active = testimonials[index];

  useEffect(() => {
    if (paused || reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, reduce]);

  const go = (direction: 1 | -1) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <div
      className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div>
        <span className="eyebrow">Guest book</span>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-balance sm:text-4xl">
          2,000+ guests,
          <br />
          one <span className="gradient-text">verdict.</span>
        </h2>
        <div className="mt-6 flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Stars rating={5} className="h-4 w-4" />
            <span className="ml-1 text-sm font-bold">4.9</span>
          </div>
          <span className="h-4 w-px bg-white/15" />
          <span className="text-xs text-white/45">2,148 verified reviews</span>
        </div>

        <div className="mt-7 flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:border-orange-400/40 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-colors hover:border-orange-400/40 hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <div className="ml-2 flex items-center gap-1.5">
            {testimonials.map((item, dot) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setIndex(dot)}
                aria-label={`Show testimonial from ${item.name}`}
                aria-current={dot === index}
                className={`h-1.5 rounded-full transition-all ${
                  dot === index ? "w-6 bg-orange-500" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative min-h-[290px] sm:min-h-[250px]">
        <motion.figure
            key={active.name}
            initial={{ opacity: 0, y: 24, rotateX: 6 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="panel edge-highlight relative h-full overflow-hidden rounded-[1.5rem] p-7 sm:p-9"
            style={{ transformPerspective: 1000 }}
          >
            <Quote className="h-9 w-9 text-orange-500/30" />
            <blockquote className="mt-4 text-[17px] font-medium leading-relaxed text-white/85 sm:text-lg">
              “{active.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.07] pt-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-700 text-sm font-bold">
                {active.initials}
              </span>
              <span>
                <span className="block text-sm font-bold">{active.name}</span>
                <span className="mt-0.5 flex items-center gap-2 text-[11px] text-white/40">
                  {active.role}
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                  <Stars rating={active.rating} className="h-3 w-3" />
                </span>
              </span>
            </figcaption>
        </motion.figure>
      </div>
    </div>
  );
}
