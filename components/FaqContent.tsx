"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How does ordering work?",
    a: "Pick your dishes, choose a size and spice level, and add them to your bag. The bag is saved in your browser, so refreshing or coming back later keeps your order intact. Checkout is a three-step demo flow.",
  },
  {
    q: "Is this a real store?",
    a: "No. This is a frontend portfolio experience. The cart, wishlist and checkout are fully functional in the browser, but no payment is processed, no order is sent to a kitchen and no personal data leaves your device.",
  },
  {
    q: "Where are my cart and orders saved?",
    a: "In the browser's localStorage under keys beginning with worldplate:. Clearing site data or using a private window resets everything. Different browsers do not share a bag.",
  },
  {
    q: "Do you offer vegetarian options?",
    a: "Yes — the margherita, truffle mushroom pizza, paneer pasta, salad, garlic knots, loaded fries, lava cake and cold brew are all vegetarian. You can filter by category and search ingredients on the menu page.",
  },
  {
    q: "Can I change my order after placing it?",
    a: "Because this is a demo, orders are snapshots in local storage. Open Order History, expand an order and use Reorder to rebuild the same bag, then adjust quantities in the cart.",
  },
  {
    q: "What promo codes exist?",
    a: "FEED10 takes 10% off any order. FAMILY25 takes 25% off orders over $60. FREESHIP removes the delivery fee. All three are validated in the browser.",
  },
];

export default function FaqContent() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="relative mx-auto max-w-4xl px-5 pb-10 pt-28 sm:px-8 sm:pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.1),transparent_65%)]" />

      <div className="relative">
        <span className="eyebrow">Help centre</span>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          Questions, <span className="gradient-text">answered.</span>
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/45">
          Everything about ordering, delivery and how this demo storefront handles your data.
        </p>
      </div>

      <section className="relative mt-8">
        <ul className="space-y-2.5">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <motion.li
                key={item.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="panel overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold">{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-orange-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-[13px] leading-relaxed text-white/50">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </section>

      <PolicySection
        id="delivery"
        eyebrow="Delivery & returns"
        title="Delivery & returns"
        body={[
          "Delivery is $4.99 and free on orders over $40. Estimated delivery is roughly thirty minutes from confirmation, depending on the kitchen queue.",
          "Because this is a demo storefront, no physical order is dispatched. In a real restaurant, if something arrives wrong we replace the dish or refund that item — talk to us within the same day and we will sort it out.",
        ]}
      />

      <PolicySection
        id="privacy"
        eyebrow="Privacy"
        title="Privacy policy"
        body={[
          "This frontend does not send your data anywhere. There is no analytics script, no backend call and no payment gateway. Cart, wishlist, newsletter email and demo orders are written to localStorage in your own browser.",
          "You can delete everything by clearing site data for this domain. Nothing is recoverable after that, because nothing was stored on a server.",
        ]}
      />

      <PolicySection
        id="terms"
        eyebrow="Terms"
        title="Terms & conditions"
        body={[
          "This site is a demonstration of a premium restaurant storefront and is provided as-is for portfolio purposes. Prices, availability and delivery times are illustrative.",
          "The checkout is explicitly a demo: payment method selection is for interface demonstration only and no charge is ever made. Do not enter real card details.",
        ]}
      />

      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4">
        <p className="text-xs text-white/45">Still stuck? The kitchen replies fastest on the phone.</p>
        <Link
          href="/contact"
          className="link-arrow inline-flex items-center gap-2 text-xs font-semibold text-orange-400"
        >
          Contact us
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

function PolicySection({
  id,
  eyebrow,
  title,
  body,
}: {
  id: string;
  eyebrow: string;
  title: string;
  body: string[];
}) {
  return (
    <section id={id} className="relative mt-10 scroll-mt-28">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">
        {body.map((paragraph) => (
          <p key={paragraph} className="text-[13px] leading-relaxed text-white/45">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
