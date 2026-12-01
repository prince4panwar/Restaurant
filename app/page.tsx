import Link from "next/link";
import { ArrowRight, Award, Clock, Star, Users, Utensils } from "lucide-react";
import Hero from "@/components/home/Hero";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import HorizontalRail from "@/components/home/HorizontalRail";
import StickyShowcase from "@/components/home/StickyShowcase";
import OfferSection from "@/components/home/OfferSection";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import TickerBanner from "@/components/TickerBanner";
import ValuesSection from "@/components/ValuesSection";
import CtaBanner from "@/components/CtaBanner";
import ProductGrid from "@/components/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/Reveal";
import { bestSellers, trendingDishes } from "@/data/dishes";

const stats = [
  { icon: Award, value: "5+", label: "Years of service" },
  { icon: Users, value: "10K+", label: "Orders delivered" },
  { icon: Utensils, value: "12", label: "Dishes on rotation" },
  { icon: Clock, value: "30 min", label: "Average delivery" },
];

export default function HomePage() {
  return (
    <div>
      <Hero />
      <TickerBanner />

      {/* ── STATS ─────────────────────────────────────────── */}
      <section className="relative z-10 py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }, index) => (
              <Reveal key={label} delay={index * 0.08}>
                <div className="panel panel-hover group h-full p-5 text-center">
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 transition-colors group-hover:bg-orange-500/20">
                    <Icon className="h-5 w-5 text-orange-400" />
                  </div>
                  <div className="gradient-text text-2xl font-black sm:text-3xl">{value}</div>
                  <div className="mt-1 text-[11px] text-white/45 sm:text-xs">{label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ────────────────────────────────────── */}
      <section className="relative z-10 pb-6 pt-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Explore the menu"
            title={
              <>
                Find your <span className="gradient-text">craving.</span>
              </>
            }
            description="Seven sections, one open kitchen. Start with a category and build the order from there."
          />
          <Parallax speed={26}>
            <CategoryShowcase />
          </Parallax>
        </div>
      </section>

      {/* ── TRENDING ──────────────────────────────────────── */}
      <section className="relative z-10 py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Trending now"
            title={
              <>
                Ordered most <span className="gradient-text">this week.</span>
              </>
            }
            description="Live from the last seven days of orders. Drag or scroll sideways to browse."
            action={{ href: "/menu", label: "See all dishes" }}
          />
          <HorizontalRail products={trendingDishes} />
        </div>
      </section>

      <StickyShowcase />

      <OfferSection />

      {/* ── BEST SELLERS ──────────────────────────────────── */}
      <section className="relative z-10 py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Best sellers"
            title={
              <>
                The ones that <span className="gradient-text">never leave.</span>
              </>
            }
            description="Our most reviewed plates — the safest order on the menu, and the one we are proudest of."
            action={{ href: "/menu?sort=popular", label: "Shop best sellers" }}
          />
          <ProductGrid products={bestSellers} />
        </div>
      </section>

      <ValuesSection />
      <Parallax speed={20}>
        <div className="relative z-10 py-8">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="panel grain relative overflow-hidden rounded-[1.75rem] px-6 py-10 sm:px-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(249,115,22,0.12),transparent_55%)]" />
              <div className="relative">
                <Testimonials />
              </div>
            </div>
          </div>
        </div>
      </Parallax>

      <Newsletter />

      {/* ── CLOSING CTA ───────────────────────────────────── */}
      <section className="relative z-10 pb-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 rounded-[1.5rem] border border-white/[0.07] bg-white/[0.02] px-6 py-7 sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15">
                  <Star className="h-5 w-5 fill-orange-400 text-orange-400" />
                </span>
                <div>
                  <p className="text-sm font-bold">Not sure where to start?</p>
                  <p className="mt-0.5 text-xs text-white/45">
                    The chef&apos;s picks are always a safe bet.
                  </p>
                </div>
              </div>
              <Link
                href="/menu"
                className="link-arrow inline-flex items-center gap-2 text-sm font-semibold text-orange-400"
              >
                Browse the full menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
