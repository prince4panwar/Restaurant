import { Star } from "lucide-react";

export default function Stars({
  rating,
  className = "h-3.5 w-3.5",
  showValue = false,
  reviews,
}: {
  rating: number;
  className?: string;
  showValue?: boolean;
  reviews?: number;
}) {
  return (
    <div className="flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((index) => (
        <Star
          key={index}
          className={`${className} ${
            index < Math.round(rating) ? "fill-orange-400 text-orange-400" : "text-white/20"
          }`}
        />
      ))}
      {showValue ? (
        <span className="ml-1 text-xs font-semibold text-white/80">
          {rating.toFixed(1)}
          {typeof reviews === "number" ? (
            <span className="ml-1 font-normal text-white/40">({reviews})</span>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}
