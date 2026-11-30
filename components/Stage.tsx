"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Chip = {
  emoji: string;
  className: string;
  delay?: number;
};

type StageProps = {
  src: string;
  alt: string;
  chips?: Chip[];
  badge?: { value: string; label: string };
};

const defaultChips: Chip[] = [
  { emoji: "🍅", className: "left-[1%] top-[18%]", delay: 0 },
  { emoji: "🌿", className: "right-[3%] top-[28%]", delay: 0.9 },
  { emoji: "🧄", className: "left-[4%] bottom-[24%]", delay: 1.7 },
  { emoji: "🌶️", className: "right-[1%] bottom-[16%]", delay: 2.3 },
  { emoji: "🧀", className: "left-[36%] top-[0%]", delay: 1.2 },
];

export default function Stage({ src, alt, chips = defaultChips, badge }: StageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18, mass: 0.6 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-13, 13]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [11, -11]);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        pointerX.set(0);
        pointerY.set(0);
      }}
      className="relative mx-auto aspect-square w-full max-w-[540px]"
      style={{ perspective: 1300 }}
    >
      {/* ambient halo */}
      <div className="pointer-events-none absolute inset-[10%] rounded-full bg-orange-500/25 blur-[80px] animate-glow" />

      <motion.div className="preserve-3d relative h-full w-full" style={{ rotateX, rotateY }}>
        {/* depth rings */}
        <div
          className="absolute inset-[3%] rounded-full border border-white/[0.06]"
          style={{ transform: "translateZ(-80px)" }}
        />
        <div className="absolute inset-[10%] rounded-full border border-dashed border-orange-400/25 animate-spin-slow" />
        <div
          className="absolute inset-[19%] rounded-full border border-white/[0.05] animate-spin-reverse"
          style={{ transform: "translateZ(-40px)" }}
        />

        {/* sparks */}
        {[
          "left-1/2 top-[2%] h-2 w-2",
          "right-[5%] top-1/2 h-1.5 w-1.5",
          "left-1/2 bottom-[1%] h-2.5 w-2.5",
          "left-[3%] top-[38%] h-1.5 w-1.5",
        ].map((spark, i) => (
          <span
            key={spark}
            className={`absolute ${spark} rounded-full bg-orange-400 shadow-[0_0_18px_4px_rgba(249,115,22,0.55)] animate-glow`}
            style={{ animationDelay: `${i * 1.3}s` }}
          />
        ))}

        {/* floating photo disc */}
        <motion.div
          className="preserve-3d absolute inset-[13%]"
          animate={{ y: [-12, 12, -12], rotate: [-1.6, 1.6, -1.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-full border border-white/10 shadow-[0_50px_120px_-40px_rgba(249,115,22,0.7)]"
            style={{ transform: "translateZ(55px)" }}
          >
            <img src={src} alt={alt} className="h-full w-full scale-105 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-white/10" />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 32% 22%, rgba(255,255,255,0.2), transparent 48%)",
              }}
            />
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20" />
          </div>
        </motion.div>

        {/* floating garnish */}
        {chips.map((chip, i) => (
          <motion.div
            key={`${chip.emoji}-${i}`}
            className={`absolute ${chip.className}`}
            animate={{ y: [0, -14, 0], rotate: [-6, 6, -6] }}
            transition={{
              duration: 4.6 + i * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: chip.delay ?? 0,
            }}
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-2xl shadow-[0_16px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-md sm:h-14 sm:w-14"
              style={{ transform: "translateZ(95px)" }}
            >
              {chip.emoji}
            </div>
          </motion.div>
        ))}

        {/* rating card */}
        <motion.div
          className="absolute -bottom-1 left-[1%]"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        >
          <div className="panel flex items-center gap-3 px-4 py-3" style={{ transform: "translateZ(120px)" }}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500/15 text-sm font-black text-orange-300">
              ★
            </div>
            <div>
              <p className="text-sm font-bold leading-none">{badge?.value ?? "4.9"}</p>
              <p className="mt-1 text-[11px] leading-none text-white/50">
                {badge?.label ?? "2,000+ reviews"}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* floor shadow */}
      <motion.div
        className="pointer-events-none absolute bottom-[3%] left-1/2 h-10 w-[58%] -translate-x-1/2 rounded-[100%] bg-orange-600/25 blur-2xl"
        animate={{ scaleX: [1, 0.82, 1], opacity: [0.55, 0.3, 0.55] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
