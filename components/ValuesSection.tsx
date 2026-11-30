"use client";

import { Heart, Leaf, Smile, Truck } from "lucide-react";
import Reveal from "./Reveal";

const values = [
  { icon: Leaf, title: "Fresh Ingredients", sub: "Only the best." },
  { icon: Heart, title: "Great Taste", sub: "In every bite." },
  { icon: Smile, title: "Customer First", sub: "Always." },
  { icon: Truck, title: "Fast Delivery", sub: "Right on time." },
];

export default function ValuesSection() {
  return (
    <section className="relative z-10 py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-10 text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-orange-400">
              Why WorldPlate
            </span>
            <span className="block h-px w-10 bg-gradient-to-r from-orange-500 to-transparent" />
          </div>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Our <span className="gradient-text">Values</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="panel grid grid-cols-2 gap-y-8 p-8 sm:p-10 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.06]">
            {values.map(({ icon: Icon, title, sub }, index) => (
              <div key={title} className="group flex flex-col items-center px-2 text-center lg:px-6">
                <div
                  className="animate-float-soft flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/25 bg-orange-500/[0.07] transition-colors duration-300 group-hover:border-orange-400/60 group-hover:bg-orange-500/15"
                  style={{ animationDelay: `${index * 0.7}s` }}
                >
                  <Icon className="h-6 w-6 text-orange-400" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 text-sm font-bold sm:text-[15px]">{title}</h3>
                <p className="mt-1 text-xs text-white/45">{sub}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
