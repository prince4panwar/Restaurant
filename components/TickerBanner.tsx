import { dishes } from "@/data/dishes";

const items = [
  ...dishes.slice(0, 8).map((dish) => dish.name),
  "Free delivery over $40",
  "Cooked with love",
];

export default function TickerBanner() {
  return (
    <div className="relative z-10 surface-ticker border-y border-white/[0.07] py-4">
      <div className="ticker-mask overflow-hidden">
        <div className="flex w-max animate-marquee items-center">
          {[...items, ...items].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center text-[11px] font-semibold uppercase tracking-[0.24em] text-white/45"
            >
              <span className="px-5">{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
