"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail, Send } from "lucide-react";
import { usePersistentStore } from "@/hooks/usePersistentStore";
import { createPersistentStore } from "@/lib/local-store";
import { STORAGE_KEYS } from "@/lib/storage";

const newsletterStore = createPersistentStore<string | null>(
  STORAGE_KEYS.newsletter,
  null,
  (value) => (typeof value === "string" ? value : null),
);

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");
  const subscribed = usePersistentStore(newsletterStore);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    newsletterStore.setValue(email.trim());
    setStatus("done");
    setEmail("");
  };

  return (
    <section className="relative z-10 py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="panel grain relative overflow-hidden rounded-[1.75rem] p-7 sm:p-10 lg:p-12"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/15 blur-[90px] animate-glow" />

          <div className="relative grid gap-7 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <span className="eyebrow">The Sunday slice</span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-balance sm:text-4xl">
                First dibs on <span className="gradient-text">new dishes.</span>
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/50">
                One short email a week: what the kitchen is testing, what is on offer, and the
                occasional free dessert code. No noise.
              </p>
            </div>

            <div>
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 sm:flex-row">
                <label className="relative flex flex-1 items-center gap-2.5 rounded-xl border border-white/10 bg-black/30 px-3.5 focus-within:border-orange-400/50">
                  <Mail className="h-4 w-4 shrink-0 text-white/35" />
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setStatus("idle");
                    }}
                    placeholder="you@example.com"
                    aria-label="Email address"
                    aria-invalid={status === "error"}
                    className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-white/30"
                  />
                </label>
                <button
                  type="submit"
                  className="btn-flame btn-sheen inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  Subscribe
                  <Send className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-2 min-h-[20px]">
                <AnimatePresence mode="popLayout">
                  {status === "error" ? (
                    <motion.p
                      key="error"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="text-[11px] text-red-400"
                    >
                      That email doesn&apos;t look right — mind checking it?
                    </motion.p>
                  ) : subscribed ? (
                    <motion.p
                      key="done"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className="flex items-center gap-1.5 text-[11px] text-emerald-400"
                    >
                      <Check className="h-3 w-3" />
                      You&apos;re on the list as {subscribed}. Saved in this browser only.
                    </motion.p>
                  ) : (
                    <p key="idle" className="text-[11px] text-white/25">
                      Demo signup — stored locally, never sent.
                    </p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
