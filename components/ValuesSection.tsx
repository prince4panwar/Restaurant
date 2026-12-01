"use client";

import { Heart, Leaf, Smile, Truck } from "lucide-react";
import Reveal from "./Reveal";

const values = [
  { icon: Leaf, title: "Fresh ingredients", sub: "Market produce, nothing frozen.", stat: "Daily" },
  { icon: Heart, title: "Made by hand", sub: "Dough, pasta and sauces from scratch.", stat: "100%" },
  { icon: Smile, title: "Guests first", sub: "If a plate is not right, we remake it.", stat: "4.9★" },
  { icon: Truck, title: "Fast delivery", sub: "Boxed, vented and out the door.", stat: "30 min" },
];

export default function ValuesSection() {
  return (
    <section className="relative z-10 py-16" aria-labelledby="values-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-10 text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="eyebrow">Why WorldPlate</span>
            <span className="block h-px w-10 bg-gradient-to-r from-orange-500 to-transparent" />
          </div>
          <h2
            id="values-heading"
            className="mt-3 text-3xl font-black tracking-tight sm:text-4xl"
          >
            Made the <span className="gradient-text">slow way.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/45">
            Four things we refuse to rush — even when the Friday queue is out of the door.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="panel grid grid-cols-2 gap-y-8 overflow-hidden p-8 sm:p-10 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.06]">
            {values.map(({ icon: Icon, title, sub, stat }, index) => (
              <div key={title} className="group relative flex flex-col items-center px-2 text-center lg:px-6">
                <div
                  className="animate-float-soft flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/25 bg-orange-500/[0.07] transition-colors duration-300 group-hover:border-orange-400/60 group-hover:bg-orange-500/15"
                  style={{ animationDelay: `${index * 0.7}s` }}
                >
                  <Icon className="h-6 w-6 text-orange-400" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 text-sm font-bold sm:text-[15px]">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-white/45">{sub}</p>
                <span className="mt-3 rounded-full border border-white/[0.08] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/40 transition-colors group-hover:border-orange-400/30 group-hover:text-orange-300">
                  {stat}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
