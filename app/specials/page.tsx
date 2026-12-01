import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProductGrid from "@/components/ProductGrid";
import CtaBanner from "@/components/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/Reveal";
import { dishes, featuredDishes } from "@/data/dishes";

export const metadata = { title: "Specials" };

export default function SpecialsPage() {
  const onOffer = dishes.filter((dish) => dish.compareAt);
  const rest = dishes.filter((dish) => !dish.compareAt);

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
        description="Handpicked dishes made with the finest ingredients, just for you. Every plate is finished by hand and worth the wait."
        cta={{ href: "/menu", label: "Order These Specials" }}
        image="/images/hero-pasta.jpg"
        imageAlt="Twirl of spicy paneer pasta with parmesan"
      />

      <section className="relative z-10 pb-8 pt-2">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="On offer this week"
            title={
              <>
                Save on the <span className="gradient-text">good stuff.</span>
              </>
            }
            description="Discounted plates, applied automatically at checkout. No code needed."
            action={{ href: "/menu", label: "See the full menu" }}
          />
          <ProductGrid products={onOffer} />

          <div className="mt-14">
            <SectionHeading
              eyebrow="Chef's picks"
              title={
                <>
                  Our three <span className="gradient-text">favourites.</span>
                </>
              }
              description="If you are ordering for the first time, start here."
            />
            <ProductGrid products={featuredDishes} />
          </div>

          <div className="mt-14">
            <SectionHeading
              eyebrow="Everything else"
              title={
                <>
                  The rest of the <span className="gradient-text">menu.</span>
                </>
              }
            />
            <ProductGrid products={rest} />
          </div>

          <Reveal className="mt-10">
            <div className="panel flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold">Free delivery over $40</p>
                <p className="mt-1 text-xs text-white/45">
                  Spend a little more and the delivery is on us — the cart shows how close you are.
                </p>
              </div>
              <Link href="/menu" className="btn-flame rounded-full px-5 py-2.5 text-xs font-bold">
                Build your order
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
