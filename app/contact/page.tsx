"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import PageHero from "@/components/PageHero";
import MapStage from "@/components/MapStage";
import Reveal from "@/components/Reveal";
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from "@/components/SocialIcons";

const details = [
  { icon: MapPin, label: "Address", value: "123 Food Street, Mohali, Punjab" },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Mail, label: "Email", value: "hello@worldplate.com" },
  { icon: Clock, label: "Hours", value: "Mon – Sun: 11:00 AM – 11:00 PM" },
];

const socials = [
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Instagram", Icon: InstagramIcon },
  { label: "X", Icon: XIcon },
  { label: "YouTube", Icon: YoutubeIcon },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    form.reset();
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Get in Touch
            <br />
            With <span className="gradient-text">Us</span>
          </>
        }
        description="We would love to hear from you! Whether you have a question, feedback or just want to say hi — our inbox is always open."
        cta={{ href: "#message", label: "Send a Message" }}
        stage={<MapStage />}
      />

      <section id="message" className="relative z-10 scroll-mt-28 pb-4">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="h-full">
            <div className="panel h-full p-7 sm:p-8">
              <h2 className="text-xl font-bold">Contact Information</h2>
              <ul className="mt-6 space-y-5">
                {details.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/[0.08]">
                      <Icon className="h-[18px] w-[18px] text-orange-400" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-white/35">
                        {label}
                      </p>
                      <p className="mt-0.5 text-sm text-white/80">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-white/[0.07] pt-6">
                <p className="text-sm font-semibold">Follow Us</p>
                <div className="mt-4 flex items-center gap-2.5">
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
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="panel h-full p-7 sm:p-8">
              <h2 className="text-xl font-bold">Send Us a Message</h2>
              <p className="mt-1 text-sm text-white/45">We usually reply within a few hours.</p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs text-white/50">Your Name</span>
                    <input name="name" required className="field" placeholder="Jane Doe" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs text-white/50">Your Email</span>
                    <input
                      name="email"
                      type="email"
                      required
                      className="field"
                      placeholder="jane@example.com"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-xs text-white/50">Your Message</span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="field resize-none"
                    placeholder="Tell us what is on your mind…"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="btn-flame inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                  >
                    Send Message
                    <Send className="h-4 w-4" />
                  </button>

                  <AnimatePresence>
                    {sent && (
                      <motion.p
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-emerald-400"
                        role="status"
                      >
                        Thanks! Your message is on its way.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative z-10 py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="panel grid overflow-hidden lg:grid-cols-2">
              <div className="relative h-56 overflow-hidden sm:h-72 lg:h-full lg:min-h-[320px]">
                <motion.img
                  src="/images/interior.jpg"
                  alt="Inside the WorldPlate dining room"
                  className="h-full w-full object-cover"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r" />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                  Dine In
                </span>
                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  Visit Our Restaurant
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                  Come dine with us and enjoy a wonderful food experience. Walk-ins are always
                  welcome — reservations recommended on weekends.
                </p>
                <a
                  href="https://maps.google.com/?q=Mohali+Punjab"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost mt-6 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                >
                  Find Us
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
