"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ChefHat, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { categories } from "@/data/dishes";
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from "./SocialIcons";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Full Menu", href: "/menu" },
  { label: "Specials", href: "/specials" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Order History", href: "/orders" },
];

const support = [
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/faq#privacy" },
  { label: "Terms & Conditions", href: "/faq#terms" },
  { label: "Delivery & Returns", href: "/faq#delivery" },
];

const contactDetails = [
  { icon: MapPin, text: "123 Food Street, Mohali, Punjab" },
  { icon: Phone, text: "+91 98765 43210" },
  { icon: Mail, text: "hello@worldplate.com" },
  { icon: Clock, text: "Mon – Sun: 11:00 AM – 11:00 PM" },
];

const socials = [
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Instagram", Icon: InstagramIcon },
  { label: "X", Icon: XIcon },
  { label: "YouTube", Icon: YoutubeIcon },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-10 overflow-hidden surface-footer border-t border-white/[0.07]">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-orange-600/10 blur-[90px] animate-glow" />
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-20 [mask-image:radial-gradient(ellipse_at_50%_100%,black,transparent_70%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600">
              <ChefHat className="h-[18px] w-[18px] text-white" />
            </span>
            <span className="text-lg font-black tracking-tight">
              World<span className="text-orange-500">Plate</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/45">
            Eat Good. Feel Good.
            <br />
            Great food brings people together.
          </p>

          <div className="mt-5 flex items-center gap-2 text-[11px] text-white/40">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Demo checkout · no real payments
          </div>

          <div className="mt-6 flex items-center gap-2.5">
            {socials.map(({ label, Icon }) => (
              <motion.a
                key={label}
                href="https://worldplate.example.com"
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                whileHover={{ y: -3, scale: 1.08 }}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/5 text-white/70 transition-colors hover:border-orange-400/40 hover:text-orange-400"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold">Explore</h4>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/45 transition-colors hover:text-orange-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold">Shop by Category</h4>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/menu?category=${encodeURIComponent(category)}`}
                  className="text-sm text-white/45 transition-colors hover:text-orange-400"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>

          <h4 className="mt-6 text-sm font-bold">Help</h4>
          <ul className="mt-4 space-y-2.5">
            {support.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-sm text-white/45 transition-colors hover:text-orange-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold">Find Us</h4>
          <ul className="mt-4 space-y-3">
            {contactDetails.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5 text-sm text-white/45">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                {text}
              </li>
            ))}
          </ul>

          <a
            href="https://maps.google.com/?q=Mohali+Punjab"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white"
          >
            Get directions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <div className="mt-7 flex flex-wrap gap-2 text-[10px] uppercase tracking-wider text-white/30">
            <span className="rounded-md border border-white/[0.08] px-2 py-1">Visa</span>
            <span className="rounded-md border border-white/[0.08] px-2 py-1">Mastercard</span>
            <span className="rounded-md border border-white/[0.08] px-2 py-1">UPI</span>
            <span className="rounded-md border border-white/[0.08] px-2 py-1">Cash</span>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/[0.06] px-5 py-5 text-center text-xs text-white/35">
        © 2026 WorldPlate. All rights reserved. Crafted for demo purposes.
      </div>
    </footer>
  );
}
