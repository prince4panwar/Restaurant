import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import MenuExperience from "@/components/shop/MenuExperience";

export const metadata = {
  title: "Menu",
  description:
    "Browse every WorldPlate dish — wood-fired pizza, fresh pasta, burgers, sides and desserts. Filter by category, price and rating.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Order online"
        title={
          <>
            Every Craving,
            <br />
            Beautifully <span className="gradient-text">Crafted.</span>
          </>
        }
        description="Seasonal ingredients, bold spices and a kitchen that never stops experimenting. Filter the menu, build your order and we will handle the rest."
        cta={{ href: "/specials", label: "See Chef's Specials" }}
        image="/images/dishes/margherita.jpg"
        imageAlt="Classic margherita pizza sliced on a tray"
      />

      <section className="relative z-10 pb-8 pt-2">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Suspense
            fallback={
              <div className="panel flex h-64 items-center justify-center text-sm text-white/40">
                Loading the menu…
              </div>
            }
          >
            <MenuExperience />
          </Suspense>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
