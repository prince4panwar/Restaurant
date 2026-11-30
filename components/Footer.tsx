"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChefHat, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from "./SocialIcons";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
  { label: "Specials", href: "/specials" },
  { label: "Contact", href: "/contact" },
];

const support = ["FAQ", "Privacy Policy", "Terms & Conditions", "Refund Policy"];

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
    <footer className="relative z-10 mt-10 overflow-hidden border-t border-white/[0.07] bg-[#080808]">
      <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-orange-600/10 blur-[90px] animate-glow" />
      <span className="pointer-events-none absolute right-6 top-8 text-3xl opacity-70 animate-bob">🍅</span>
      <span
        className="pointer-events-none absolute bottom-16 left-6 text-2xl opacity-60 animate-bob"
        style={{ animationDelay: "-2.5s" }}
      >
        🌿
      </span>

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
          <h4 className="text-sm font-bold">Quick Links</h4>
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
          <h4 className="text-sm font-bold">Support</h4>
          <ul className="mt-4 space-y-2.5">
            {support.map((item) => (
              <li key={item} className="text-sm text-white/45">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold">Contact Us</h4>
          <ul className="mt-4 space-y-3">
            {contactDetails.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5 text-sm text-white/45">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/[0.06] py-5 text-center text-xs text-white/35">
        © 2026 WorldPlate. All rights reserved.
      </div>
    </footer>
  );
}
