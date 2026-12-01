"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categoryMeta, dishes } from "@/data/dishes";
import type { Category } from "@/lib/types";

const shown: Category[] = ["Pizza", "Pasta", "Burgers", "Sides", "Desserts"];

function CategoryTile({ category, index }: { category: Category; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0, mx: 50, my: 50 });
  const meta = categoryMeta[category];
  const count = dishes.filter((dish) => dish.category === category).length;

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({ x: -(py - 0.5) * 10, y: (px - 0.5) * 12, mx: px * 100, my: py * 100 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 48, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1200 }}
      className={`h-[240px] sm:h-[280px] ${index === 0 ? "sm:col-span-2 sm:h-[320px]" : ""}`}
    >
      <Link
        ref={ref}
        href={`/menu?category=${encodeURIComponent(category)}`}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0, mx: 50, my: 50 })}
        className="on-scrim group relative flex h-full flex-col justify-end overflow-hidden rounded-[1.5rem] border border-white/[0.08] p-5"
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.35s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <img
          src={meta.image}
          alt=""
          loading="lazy"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition-all duration-[900ms] group-hover:scale-110 group-hover:opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-transparent" />
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(300px circle at ${tilt.mx}% ${tilt.my}%, rgba(249,115,22,0.22), transparent 65%)`,
          }}
        />

        <div className="relative" style={{ transform: "translateZ(40px)" }}>
          <span className="text-[10px] uppercase tracking-[0.2em] text-orange-300/90">
            {count} {count === 1 ? "dish" : "dishes"}
          </span>
          <h3 className={`mt-1 font-black tracking-tight ${index === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
            {category}
          </h3>
          <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-white/55">{meta.blurb}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/70 transition-colors group-hover:text-orange-300">
            Shop {category.toLowerCase()}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function CategoryShowcase() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {shown.map((category, index) => (
        <CategoryTile key={category} category={category} index={index} />
      ))}
    </div>
  );
}
