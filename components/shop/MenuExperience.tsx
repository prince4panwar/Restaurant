"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, Star, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { categories, dishes } from "@/data/dishes";
import type { Category } from "@/lib/types";

type SortKey = "popular" | "newest" | "price-asc" | "price-desc" | "rating";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Highest rated" },
];

const ratings = [
  { value: 0, label: "Any rating" },
  { value: 4.5, label: "4.5+" },
  { value: 4.8, label: "4.8+" },
];

const MAX_PRICE = 20;
const categoryOptions: (Category | "All")[] = ["All", ...categories];

type SearchParams = ReturnType<typeof useSearchParams>;

export default function MenuExperience() {
  const params = useSearchParams();
  const signature = `${params.get("category") ?? ""}|${params.get("q") ?? ""}|${params.get("sort") ?? ""}`;

  // Remount when the URL filters change so deep links reset the controls.
  return <MenuFilters key={signature} params={params} />;
}

function MenuFilters({ params }: { params: SearchParams }) {
  const [query, setQuery] = useState(() => params.get("q") ?? "");
  const [category, setCategory] = useState<Category | "All">(() => {
    const url = params.get("category");
    return url && (categories as string[]).includes(url) ? (url as Category) : "All";
  });
  const [sort, setSort] = useState<SortKey>(() => {
    const url = params.get("sort");
    return url && sortOptions.some((option) => option.value === url) ? (url as SortKey) : "popular";
  });
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const list = dishes.filter((dish) => {
      const matchesCategory = category === "All" || dish.category === category;
      const matchesQuery =
        !term ||
        [dish.name, dish.desc, dish.category, ...dish.ingredients]
          .join(" ")
          .toLowerCase()
          .includes(term);
      const matchesPrice = dish.price <= maxPrice;
      const matchesRating = dish.rating >= minRating;
      return matchesCategory && matchesQuery && matchesPrice && matchesRating;
    });

    return list.sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "rating":
          return b.rating - a.rating;
        default:
          return b.popularity - a.popularity;
      }
    });
  }, [category, query, maxPrice, minRating, sort]);

  const hasFilters =
    category !== "All" || query.trim() !== "" || maxPrice !== MAX_PRICE || minRating !== 0;

  const clearAll = () => {
    setCategory("All");
    setQuery("");
    setMaxPrice(MAX_PRICE);
    setMinRating(0);
    setSort("popular");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[262px_1fr] lg:items-start">
      {/* ── Filters ─────────────────────────────────────── */}
      <div className="lg:sticky lg:top-24">
        <div className="mb-3 flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() => setFiltersOpen((value) => !value)}
            aria-expanded={filtersOpen}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-orange-400" />
            Filters
            {hasFilters ? <span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> : null}
          </button>
          <span className="text-xs text-white/40">{filtered.length} dishes</span>
        </div>

        <div
          className={`panel space-y-6 p-5 ${
            filtersOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div>
            <label className="field-label" htmlFor="menu-search">
              Search
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 focus-within:border-orange-400/50">
              <Search className="h-3.5 w-3.5 shrink-0 text-white/35" />
              <input
                id="menu-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Dish or ingredient"
                className="w-full bg-transparent py-2.5 text-xs outline-none placeholder:text-white/30"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-white/35 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
          </div>

          <div>
            <p className="field-label">Category</p>
            <div className="flex flex-wrap gap-1.5">
              {categoryOptions.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  onClick={() => setCategory(entry)}
                  aria-pressed={category === entry}
                  className={`rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                    category === entry
                      ? "bg-orange-500 text-white"
                      : "border border-white/10 bg-white/[0.03] text-white/55 hover:text-white"
                  }`}
                >
                  {entry}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <p className="field-label mb-0">Max price</p>
              <span className="text-[11px] font-bold text-orange-400">${maxPrice}</span>
            </div>
            <input
              type="range"
              min={5}
              max={MAX_PRICE}
              step={1}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              aria-label="Maximum price"
              className="mt-3 w-full"
            />
            <div className="mt-1 flex justify-between text-[10px] text-white/30">
              <span>$5</span>
              <span>${MAX_PRICE}</span>
            </div>
          </div>

          <div>
            <p className="field-label">Rating</p>
            <div className="space-y-1.5">
              {ratings.map((entry) => (
                <button
                  key={entry.value}
                  type="button"
                  onClick={() => setMinRating(entry.value)}
                  aria-pressed={minRating === entry.value}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[11px] transition-colors ${
                    minRating === entry.value
                      ? "bg-orange-500/15 text-orange-200"
                      : "text-white/50 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {entry.value > 0 ? <Star className="h-3 w-3 fill-orange-400 text-orange-400" /> : null}
                    {entry.label}
                  </span>
                  {minRating === entry.value ? <span className="text-[10px]">Active</span> : null}
                </button>
              ))}
            </div>
          </div>

          {hasFilters ? (
            <button
              type="button"
              onClick={clearAll}
              className="w-full rounded-xl border border-white/10 py-2 text-[11px] font-semibold text-white/60 transition-colors hover:border-red-400/40 hover:text-red-300"
            >
              Clear all filters
            </button>
          ) : null}
        </div>
      </div>

      {/* ── Results ─────────────────────────────────────── */}
      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            <span className="font-bold text-white">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "dish" : "dishes"}
            {category !== "All" ? ` in ${category}` : ""}
            {query.trim() ? ` matching “${query.trim()}”` : ""}
          </p>

          <label className="flex items-center gap-2 text-xs text-white/40">
            Sort
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="surface-select rounded-xl border border-white/10 px-2.5 py-2 text-xs text-white outline-none focus:border-orange-400/50"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {filtered.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} index={index % 6} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="panel flex flex-col items-center justify-center px-6 py-16 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
              <Search className="h-7 w-7 text-white/25" />
            </div>
            <p className="mt-5 text-base font-bold">Nothing matches those filters</p>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-white/40">
              Try widening the price range, choosing another category, or searching for an
              ingredient like “mushroom”.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="btn-flame mt-6 rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
