"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChefHat, Menu, Search, ShoppingBag, ShoppingCart, X } from "lucide-react";
import { categories, dishes, getSearchResults } from "@/data/dishes";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { formatPrice } from "@/lib/format";
import ThemeToggle from "@/components/ui/ThemeToggle";

type SearchOverlayProps = {
  open: boolean;
  onClose: () => void;
};

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  useLockBodyScroll(open);

  const results = useMemo(() => getSearchResults(query, 6), [query]);
  const popular = dishes.slice(0, 4);

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setQuery("");
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    handleClose();
    router.push(`/menu?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="surface-scrim fixed inset-0 z-[70] overflow-y-auto backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Search the menu"
        >
          <div className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-16">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Search the kitchen</span>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <motion.form
              onSubmit={submit}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 focus-within:border-orange-400/50">
                <Search className="h-5 w-5 shrink-0 text-orange-400" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try “truffle”, “burger” or “dessert”"
                  aria-label="Search dishes"
                  className="w-full bg-transparent text-lg text-white outline-none placeholder:text-white/30"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="text-white/40 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
                <button
                  type="submit"
                  className="hidden shrink-0 items-center gap-1 rounded-xl bg-orange-500 px-3 py-2 text-xs font-bold sm:flex"
                >
                  Search
                </button>
              </div>
            </motion.form>

            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/menu?category=${encodeURIComponent(category)}`}
                  onClick={handleClose}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/60 transition-colors hover:border-orange-400/40 hover:text-orange-300"
                >
                  {category}
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">
                {query ? (results.length ? "Matching dishes" : "No matches") : "Most ordered right now"}
              </p>

              <div className="mt-4 space-y-2">
                {(query ? results : popular).map((product) => (
                  <Link
                    key={product.id}
                    href={`/menu/${product.slug}`}
                    onClick={handleClose}
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2.5 transition-colors hover:border-orange-400/30 hover:bg-white/[0.05]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold group-hover:text-orange-300">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/40">
                        {product.category} · {product.prepTime}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-orange-400">{formatPrice(product.price)}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-white/25 transition-transform group-hover:translate-x-1 group-hover:text-orange-400" />
                  </Link>
                ))}
              </div>

              {query ? (
                <Link
                  href={`/menu?q=${encodeURIComponent(query)}`}
                  onClick={handleClose}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-400"
                >
                  See all results for “{query}”
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : null}

              {query && results.length === 0 ? (
                <p className="mt-4 text-sm text-white/45">
                  Nothing matched “{query}”. Try a different dish, ingredient or category.
                </p>
              ) : null}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu", dropdown: true },
  { label: "Specials", href: "/specials" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const cart = useCart();
  const wishlist = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useLockBodyScroll(mobileOpen);

  return (
    <>
      <motion.nav
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || mobileOpen || searchOpen
            ? "surface-nav border-b border-white/[0.07] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link href="/" className="group flex items-center gap-2.5" aria-label="WorldPlate home">
            <motion.span
              whileHover={{ rotate: -8, scale: 1.06 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-[0_10px_24px_-8px_rgba(249,115,22,0.9)]"
            >
              <ChefHat className="h-[18px] w-[18px] text-white" />
            </motion.span>
            <span className="text-lg font-black tracking-tight">
              World<span className="text-orange-500">Plate</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isMenu = "dropdown" in link && link.dropdown;
              return (
                <li
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => isMenu && setDropdown(true)}
                  onMouseLeave={() => isMenu && setDropdown(false)}
                >
                  {isMenu ? (
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        className="block py-2 pl-3.5 pr-1 text-[13px] font-medium text-white/65 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Show menu categories"
                        aria-expanded={dropdown}
                        onClick={() => setDropdown((value) => !value)}
                        className="flex h-6 w-5 items-center justify-center text-white/45"
                      >
                        <motion.span animate={{ rotate: dropdown ? 180 : 0 }} className="text-[10px]">
                          ▾
                        </motion.span>
                      </button>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className="block px-3.5 py-2 text-[13px] font-medium text-white/65 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  )}

                  <AnimatePresence>
                    {isMenu && dropdown ? (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="glass absolute left-0 top-full w-[320px] overflow-hidden rounded-2xl p-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
                      >
                        <p className="px-3 pb-1 pt-2 text-[10px] uppercase tracking-[0.18em] text-white/30">
                          Shop by category
                        </p>
                        <div className="grid grid-cols-2 gap-1">
                          {categories.map((category) => (
                            <Link
                              key={category}
                              href={`/menu?category=${encodeURIComponent(category)}`}
                              onClick={() => setDropdown(false)}
                              className="rounded-xl px-3 py-2 text-xs font-medium text-white/70 transition-colors hover:bg-orange-500/10 hover:text-orange-300"
                            >
                              {category}
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/menu"
                          onClick={() => setDropdown(false)}
                          className="mt-1 flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-white/80 hover:bg-white/[0.07]"
                        >
                          Browse the full menu
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setDropdown(false);
                setSearchOpen(true);
              }}
              aria-label="Search dishes"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-orange-400/50 hover:text-orange-400"
            >
              <Search className="h-[17px] w-[17px]" />
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlist.count} items`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-orange-400/50 hover:text-orange-400"
            >
              <motion.span whileHover={{ scale: 1.12 }}>
                <HeartIcon />
              </motion.span>
              <AnimatePresence>
                {wishlist.hydrated && wishlist.count > 0 ? (
                  <motion.span
                    key={wishlist.count}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold"
                  >
                    {wishlist.count}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </Link>

            <button
              type="button"
              onClick={cart.openCart}
              aria-label={`Open cart, ${cart.itemCount} items`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-orange-400/50 hover:text-orange-400"
            >
              <motion.span
                key={cart.itemCount}
                animate={cart.itemCount > 0 ? { rotate: [0, -12, 12, 0] } : {}}
                transition={{ duration: 0.45 }}
              >
                <ShoppingCart className="h-[17px] w-[17px]" />
              </motion.span>
              <AnimatePresence>
                {cart.hydrated && cart.itemCount > 0 ? (
                  <motion.span
                    key={cart.itemCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold"
                  >
                    {cart.itemCount}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </button>

            <Link
              href="/menu"
              className="btn-flame btn-sheen ml-1 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              Order Now
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search dishes"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              onClick={cart.openCart}
              aria-label={`Open cart, ${cart.itemCount} items`}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5"
            >
              <ShoppingCart className="h-[18px] w-[18px]" />
              {cart.hydrated && cart.itemCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold">
                  {cart.itemCount}
                </span>
              ) : null}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="surface-sheet fixed inset-0 z-40 flex flex-col overflow-y-auto px-6 pb-10 pt-24 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col divide-y divide-white/[0.06]">
              {navLinks.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * index + 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 text-2xl font-bold text-white/90"
                  >
                    {link.label}
                    <ArrowRight className="h-5 w-5 text-white/25" />
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-2">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/menu?category=${encodeURIComponent(category)}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-xs text-white/60"
                >
                  {category}
                </Link>
              ))}
            </div>

            <ThemeToggle variant="row" className="mt-8" />

            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/cart"
                onClick={() => setMobileOpen(false)}
                className="btn-flame flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
              >
                <ShoppingCart className="h-4 w-4" /> View Cart
                {cart.hydrated && cart.itemCount > 0 ? `(${cart.itemCount})` : ""}
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setMobileOpen(false)}
                className="btn-ghost flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
              >
                Wishlist
                {wishlist.hydrated && wishlist.count > 0 ? `(${wishlist.count})` : ""}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-[17px] w-[17px]">
      <path d="M12 20s-7-4.35-7-9.5A4 4 0 0 1 12 7a4 4 0 0 1 7 3.5C19 15.65 12 20 12 20z" />
    </svg>
  );
}
