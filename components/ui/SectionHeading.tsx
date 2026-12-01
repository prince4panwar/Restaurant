"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  action?: { href: string; label: string };
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between ${
        centered ? "sm:flex-col sm:items-center" : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={centered ? "text-center" : ""}
      >
        <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
          <span className="eyebrow">{eyebrow}</span>
          <span className="h-px w-10 bg-gradient-to-r from-orange-500 to-transparent" />
        </div>
        <h2 className="mt-3 text-3xl font-black tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-3 max-w-xl text-sm leading-relaxed text-white/50 ${
              centered ? "mx-auto" : ""
            }`}
          >
            {description}
          </p>
        ) : null}
      </motion.div>

      {action ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Link
            href={action.href}
            className="link-arrow group inline-flex items-center gap-2 text-sm font-semibold text-orange-400"
          >
            {action.label}
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      ) : null}
    </div>
  );
}
