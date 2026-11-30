import PageHero from "@/components/PageHero";
import DishGrid from "@/components/DishGrid";
import CtaBanner from "@/components/CtaBanner";
import Reveal from "@/components/Reveal";
import { dishes } from "@/data/dishes";

export const metadata = { title: "Menu" };

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Menu"
        title={
          <>
            Every Craving,
            <br />
            Beautifully <span className="gradient-text">Crafted.</span>
          </>
        }
        description="Seasonal ingredients, bold spices and a kitchen that never stops experimenting. Here is what is coming out of the oven right now."
        cta={{ href: "/specials", label: "See Chef's Specials" }}
        image="/images/dishes/margherita.jpg"
        imageAlt="Classic margherita pizza sliced on a tray"
      />

      <section className="relative z-10 pb-8 pt-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                  House Favourites
                </span>
                <span className="h-px w-10 bg-gradient-to-r from-orange-500 to-transparent" />
              </div>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                This Month&apos;s <span className="gradient-text">Specials</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/45">
              Six house favourites, baked fresh daily. All prices include taxes.
            </p>
          </Reveal>

          <DishGrid dishes={dishes} />
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
