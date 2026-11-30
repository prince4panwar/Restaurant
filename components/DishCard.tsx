"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Check, Heart, Plus, Star } from "lucide-react";
import type { Dish } from "@/data/dishes";

const tones: Record<Dish["tone"], string> = {
  flame: "bg-orange-500/90",
  lime: "bg-lime-500/90",
  sky: "bg-sky-500/90",
  violet: "bg-violet-500/90",
};

export default function DishCard({ dish, index = 0 }: { dish: Dish; index?: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 200, damping: 18 });
  const smoothY = useSpring(rotateY, { stiffness: 200, damping: 18 });
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 14);
    rotateX.set(-((event.clientY - rect.top) / rect.height - 0.5) * 14);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={{
          rotateX: smoothX,
          rotateY: smoothY,
          transformPerspective: 1100,
          transformStyle: "preserve-3d",
        }}
        className="panel group relative h-full overflow-hidden p-3 transition-shadow duration-500 hover:shadow-[0_36px_80px_-36px_rgba(249,115,22,0.6)]"
      >
        <div className="relative h-44 overflow-hidden rounded-[1.1rem]">
          <img
            src={dish.image}
            alt={dish.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />

          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white ${tones[dish.tone]}`}
          >
            {dish.tag}
          </span>

          <button
            type="button"
            onClick={() => setSaved((value) => !value)}
            aria-label={saved ? `Remove ${dish.name} from favourites` : `Save ${dish.name}`}
            aria-pressed={saved}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 backdrop-blur-sm transition-colors hover:bg-orange-500/80"
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-orange-400 text-orange-400" : "text-white"}`} />
          </button>

          <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 backdrop-blur-sm">
            <Star className="h-3 w-3 fill-orange-400 text-orange-400" />
            <span className="text-[11px] font-semibold">{dish.rating}</span>
          </div>
        </div>

        <div className="px-2 pb-1 pt-4">
          <h3 className="text-[15px] font-bold transition-colors group-hover:text-orange-400">
            {dish.name}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-white/45">{dish.desc}</p>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-lg font-black text-orange-400">{dish.price}</span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setAdded((value) => !value)}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-white transition-colors ${
                added ? "bg-emerald-500" : "bg-orange-500 hover:bg-orange-400"
              }`}
            >
              {added ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {added ? "Added" : "Add"}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
