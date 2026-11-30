export type Dish = {
  id: string;
  name: string;
  desc: string;
  price: string;
  rating: number;
  image: string;
  tag: string;
  tone: "flame" | "lime" | "sky" | "violet";
};

export const dishes: Dish[] = [
  {
    id: "truffle",
    name: "Truffle Mushroom Pizza",
    desc: "Creamy sauce, roasted mushrooms & fresh herbs.",
    price: "$14.99",
    rating: 4.9,
    image: "/images/dishes/truffle-pizza.jpg",
    tag: "Chef's Pick",
    tone: "flame",
  },
  {
    id: "paneer",
    name: "Spicy Paneer Pasta",
    desc: "A perfect blend of spices & tender paneer.",
    price: "$13.99",
    rating: 4.8,
    image: "/images/dishes/paneer-pasta.jpg",
    tag: "Bestseller",
    tone: "lime",
  },
  {
    id: "bbq",
    name: "BBQ Chicken Pizza",
    desc: "Smoky BBQ sauce with tender grilled chicken.",
    price: "$15.99",
    rating: 4.9,
    image: "/images/dishes/bbq-pizza.jpg",
    tag: "New",
    tone: "sky",
  },
  {
    id: "salad",
    name: "Garden Fresh Salad",
    desc: "Crisp veggies with our signature dressing.",
    price: "$8.99",
    rating: 4.7,
    image: "/images/dishes/garden-salad.jpg",
    tag: "Healthy",
    tone: "lime",
  },
  {
    id: "burger",
    name: "Cheese Burst Burger",
    desc: "Extra cheese, extra love, in every bite.",
    price: "$11.99",
    rating: 4.8,
    image: "/images/dishes/burger.jpg",
    tag: "Fan Favourite",
    tone: "violet",
  },
  {
    id: "margherita",
    name: "Classic Margherita Pizza",
    desc: "Simple. Fresh. Delicious. The original.",
    price: "$12.99",
    rating: 4.8,
    image: "/images/dishes/margherita.jpg",
    tag: "Classic",
    tone: "flame",
  },
];

export const featuredDishes = dishes.slice(0, 3);
