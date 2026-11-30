"use client";

import { motion } from "framer-motion";
import { Clock, Users, Utensils } from "lucide-react";
import PageHero from "@/components/PageHero";
import ValuesSection from "@/components/ValuesSection";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";

const journeyStats = [
  { icon: Clock, value: "5+", label: "Years of Service" },
  { icon: Users, value: "10K+", label: "Happy Customers" },
  { icon: Utensils, value: "50+", label: "Delicious Dishes" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Our Story,
            <br />
            Our <span className="gradient-text">Passion</span>
          </>
        }
        description="At WorldPlate, we believe great food brings people together. Our journey is all about serving delicious meals with love and care."
        cta={{ href: "/menu", label: "Explore Our Menu" }}
        image="/images/hero-pizza.jpg"
        imageAlt="Wood-fired pizza fresh from the oven"
      />

      <section className="relative z-10 py-8">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal className="h-full">
            <div className="panel relative h-full overflow-hidden p-3">
              <div className="relative h-[340px] overflow-hidden rounded-[1.1rem] sm:h-[460px]">
                <motion.img
                  src="/images/chef.jpg"
                  alt="WorldPlate chef plating a dish in the kitchen"
                  className="h-full w-full object-cover"
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>

              <motion.p
                className="pointer-events-none absolute left-7 top-7 font-serif text-2xl italic text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
                animate={{ rotate: [-2, 2, -2], y: [0, -6, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              >
                Cooked with Love <span className="text-orange-400">♡</span>
              </motion.p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="panel flex h-full flex-col justify-center p-7 sm:p-9">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                Since 2021
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                Our <span className="gradient-text">Journey</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/60 sm:text-[15px]">
                What started as a small kitchen with a big dream has grown into a favourite food
                destination for food lovers. We are committed to quality, taste and a memorable
                dining experience — one plate at a time.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {journeyStats.map(({ icon: Icon, value, label }, index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + index * 0.1, duration: 0.6 }}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 text-center"
                  >
                    <Icon className="mx-auto h-5 w-5 text-orange-400" />
                    <div className="mt-2 text-xl font-black text-white">{value}</div>
                    <div className="mt-0.5 text-[10px] leading-tight text-white/45">{label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ValuesSection />
      <CtaBanner />
    </>
  );
}
