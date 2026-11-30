"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function MapStage() {
  return (
    <div
      className="relative mx-auto aspect-[4/3] w-full max-w-[540px]"
      style={{ perspective: 1200 }}
    >
      <div className="pointer-events-none absolute inset-[8%] rounded-full bg-orange-500/20 blur-[80px] animate-glow" />

      <motion.div
        className="absolute inset-[6%] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b0f0d] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]"
        style={{ rotateZ: -7 }}
        animate={{ rotateX: [24, 29, 24], y: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* map texture */}
        <div className="absolute inset-0 bg-dots opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.10),transparent_62%)]" />

        {/* roads */}
        <div className="absolute left-0 top-[38%] h-[3px] w-full rotate-[-8deg] bg-white/10" />
        <div className="absolute left-[28%] top-0 h-full w-[3px] rotate-[6deg] bg-white/10" />
        <div className="absolute left-0 top-[72%] h-[2px] w-full rotate-[4deg] bg-white/[0.07]" />
        <div className="absolute left-[68%] top-0 h-full w-[2px] rotate-[-4deg] bg-white/[0.07]" />

        {/* blocks */}
        <div className="absolute left-[10%] top-[14%] h-10 w-14 rounded-md bg-white/[0.04]" />
        <div className="absolute left-[12%] top-[52%] h-8 w-10 rounded-md bg-white/[0.035]" />
        <div className="absolute right-[12%] top-[22%] h-12 w-16 rounded-md bg-white/[0.04]" />
        <div className="absolute right-[16%] bottom-[14%] h-9 w-12 rounded-md bg-white/[0.035]" />

        {/* animated route */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" fill="none">
          <path
            d="M52 246 C 118 216, 146 158, 204 142 S 306 112, 332 58"
            stroke="rgba(249,115,22,0.85)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="10 12"
            className="animate-dash"
          />
        </svg>

        {/* pin */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div style={{ transform: "translateZ(80px)" }} className="relative">
            <span className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/30 animate-ping-soft" />
            <span
              className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/25 animate-ping-soft"
              style={{ animationDelay: "1.2s" }}
            />
            <motion.div
              className="relative flex flex-col items-center"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-orange-300/40 bg-orange-500/20 backdrop-blur-md shadow-[0_18px_40px_-12px_rgba(249,115,22,0.8)]">
                <MapPin className="h-9 w-9 text-orange-300" strokeWidth={2} />
              </div>
              <div className="mt-2 h-2 w-8 rounded-[100%] bg-black/60 blur-[2px]" />
            </motion.div>
          </div>
        </div>

        {/* location chip */}
        <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-black/70 px-3 py-2 backdrop-blur-md">
          <p className="text-[11px] font-semibold">WorldPlate · Mohali</p>
          <p className="text-[10px] text-white/45">Sector 70 · Open till 11 PM</p>
        </div>
      </motion.div>
    </div>
  );
}
