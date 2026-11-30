const items = [
  "Truffle Mushroom Pizza",
  "Spicy Paneer Pasta",
  "Cheese Burst Burger",
  "Garden Fresh Salad",
  "BBQ Chicken Pizza",
  "Classic Margherita",
  "Fresh Ingredients",
  "Cooked With Love",
];

export default function TickerBanner() {
  return (
    <div className="relative z-10 border-y border-white/[0.07] bg-[#0c0c0d] py-4">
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
