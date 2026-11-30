import DishCard from "./DishCard";
import type { Dish } from "@/data/dishes";

export default function DishGrid({ dishes }: { dishes: Dish[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {dishes.map((dish, index) => (
        <DishCard key={dish.id} dish={dish} index={index} />
      ))}
    </div>
  );
}
