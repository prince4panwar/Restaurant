import PageHero from "@/components/PageHero";
import DishGrid from "@/components/DishGrid";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import { dishes } from "@/data/dishes";

export const metadata = { title: "Specials" };

export default function SpecialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Specials"
        title={
          <>
            Chef&apos;s Special
            <br />
            <span className="gradient-text">Creations</span>
          </>
        }
        description="Handpicked dishes made with the finest ingredients, just for you. Each plate is finished by hand and worth the wait."
        cta={{ href: "/menu", label: "Order These Specials" }}
        image="/images/hero-pasta.jpg"
        imageAlt="Twirl of spicy paneer pasta with parmesan"
      />

      <section className="relative z-10 pb-8 pt-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                Made Fresh Today
              </span>
              <span className="h-px w-10 bg-gradient-to-r from-orange-500 to-transparent" />
            </div>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              This Month&apos;s <span className="gradient-text">Specials</span>
            </h2>
          </Reveal>

          <DishGrid dishes={dishes} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
