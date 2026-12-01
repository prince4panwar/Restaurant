import type { Category, Product, SizeOption } from "@/lib/types";

const pizzaSizes: SizeOption[] = [
  { id: "personal", label: 'Personal · 10"', priceDelta: 0 },
  { id: "medium", label: 'Medium · 12"', priceDelta: 3 },
  { id: "large", label: 'Large · 14"', priceDelta: 6 },
];

const pastaSizes: SizeOption[] = [
  { id: "regular", label: "Regular", priceDelta: 0 },
  { id: "large", label: "Large", priceDelta: 3.5 },
];

const plateSizes: SizeOption[] = [
  { id: "single", label: "Single", priceDelta: 0 },
  { id: "double", label: "Double", priceDelta: 4 },
];

const drinkSizes: SizeOption[] = [
  { id: "regular", label: "Regular · 12oz", priceDelta: 0 },
  { id: "large", label: "Large · 16oz", priceDelta: 1.5 },
];

const spiceLevels = ["Mild", "Medium", "Hot"];

export const dishes: Product[] = [
  {
    id: "truffle",
    slug: "truffle-mushroom-pizza",
    name: "Truffle Mushroom Pizza",
    desc: "Creamy sauce, roasted mushrooms & fresh herbs.",
    longDescription:
      "A sourdough base rested for 48 hours, spread with black truffle cream and layered with three kinds of roasted mushroom. Finished with aged mozzarella, thyme and a drizzle of truffle oil the moment it leaves the oven.",
    price: 14.99,
    compareAt: 18.99,
    category: "Pizza",
    rating: 4.9,
    reviewCount: 214,
    image: "/images/dishes/truffle-pizza.jpg",
    gallery: ["/images/dishes/truffle-pizza.jpg", "/images/hero-pizza.jpg", "/images/chef.jpg"],
    tag: "Chef's Pick",
    tone: "flame",
    stock: 18,
    calories: 860,
    prepTime: "18–22 min",
    ingredients: [
      "48-hour sourdough",
      "Black truffle cream",
      "Roasted cremini & shiitake",
      "Aged mozzarella",
      "Fresh thyme",
    ],
    sizes: pizzaSizes,
    spice: spiceLevels,
    popularity: 98,
    createdAt: "2026-11-02",
    reviews: [
      {
        id: "r1",
        author: "Aditi M.",
        rating: 5,
        date: "2026-11-18",
        body: "The crust is unreal — crisp at the edge, soft in the middle. Truffle is generous without being overpowering.",
      },
      {
        id: "r2",
        author: "Marcus L.",
        rating: 5,
        date: "2026-11-09",
        body: "Ordered the large for two people and it disappeared in ten minutes. Best pizza I've had in Mohali.",
      },
      {
        id: "r3",
        author: "Priya S.",
        rating: 4,
        date: "2026-10-28",
        body: "Lovely earthy flavour. Would love a little more cheese pull, but the mushrooms are perfect.",
      },
    ],
  },
  {
    id: "paneer",
    slug: "spicy-paneer-pasta",
    name: "Spicy Paneer Pasta",
    desc: "A perfect blend of spices & tender paneer.",
    longDescription:
      "Penne tossed in a fiery tomato-cream sauce with cubes of house paneer, toasted kasuri methi and a hit of chilli. Comforting, bold and just the right amount of heat.",
    price: 13.99,
    category: "Pasta",
    rating: 4.8,
    reviewCount: 168,
    image: "/images/dishes/paneer-pasta.jpg",
    gallery: ["/images/dishes/paneer-pasta.jpg", "/images/hero-pasta.jpg", "/images/chef.jpg"],
    tag: "Bestseller",
    tone: "lime",
    stock: 26,
    calories: 720,
    prepTime: "14–18 min",
    ingredients: ["Penne rigate", "House paneer", "Tomato-cream sauce", "Kasuri methi", "Bird's eye chilli"],
    sizes: pastaSizes,
    spice: spiceLevels,
    popularity: 95,
    createdAt: "2026-10-14",
    reviews: [
      {
        id: "r1",
        author: "Rohan K.",
        rating: 5,
        date: "2026-11-21",
        body: "Proper spice, not just heat. The paneer soaks up the sauce beautifully.",
      },
      {
        id: "r2",
        author: "Neha T.",
        rating: 4,
        date: "2026-11-03",
        body: "Great portion size. I asked for mild and it was still packed with flavour.",
      },
    ],
  },
  {
    id: "bbq",
    slug: "bbq-chicken-pizza",
    name: "BBQ Chicken Pizza",
    desc: "Smoky BBQ sauce with tender grilled chicken.",
    longDescription:
      "Smoked over applewood, brushed with our house BBQ glaze and topped with grilled chicken, red onion, smoked gouda and a tangle of pickled slaw after the bake.",
    price: 15.99,
    compareAt: 17.99,
    category: "Pizza",
    rating: 4.9,
    reviewCount: 189,
    image: "/images/dishes/bbq-pizza.jpg",
    gallery: ["/images/dishes/bbq-pizza.jpg", "/images/hero-pizza.jpg", "/images/interior.jpg"],
    tag: "New",
    tone: "sky",
    stock: 12,
    calories: 940,
    prepTime: "18–22 min",
    ingredients: ["Applewood smoked chicken", "House BBQ glaze", "Smoked gouda", "Pickled slaw", "Red onion"],
    sizes: pizzaSizes,
    spice: spiceLevels,
    popularity: 93,
    createdAt: "2026-11-20",
    reviews: [
      {
        id: "r1",
        author: "Daniel R.",
        rating: 5,
        date: "2026-11-25",
        body: "That pickled slaw on top makes it. Smoky, tangy, and the chicken is juicy.",
      },
      {
        id: "r2",
        author: "Simran B.",
        rating: 5,
        date: "2026-11-24",
        body: "New favourite. Please never take this off the menu.",
      },
    ],
  },
  {
    id: "salad",
    slug: "garden-fresh-salad",
    name: "Garden Fresh Salad",
    desc: "Crisp veggies with our signature dressing.",
    longDescription:
      "Leaves from the morning market, shaved fennel, cucumber ribbons, radish and toasted seeds dressed in a bright citrus vinaigrette. Light, crunchy and packed with colour.",
    price: 8.99,
    category: "Salads",
    rating: 4.7,
    reviewCount: 96,
    image: "/images/dishes/garden-salad.jpg",
    gallery: ["/images/dishes/garden-salad.jpg", "/images/interior.jpg", "/images/chef.jpg"],
    tag: "Healthy",
    tone: "lime",
    stock: 30,
    calories: 310,
    prepTime: "8–10 min",
    ingredients: ["Market greens", "Shaved fennel", "Cucumber", "Radish", "Citrus vinaigrette", "Toasted seeds"],
    sizes: plateSizes,
    popularity: 78,
    createdAt: "2026-09-30",
    reviews: [
      {
        id: "r1",
        author: "Elena V.",
        rating: 5,
        date: "2026-11-11",
        body: "Actually fresh, not the sad bagged stuff. The dressing is excellent.",
      },
    ],
  },
  {
    id: "burger",
    slug: "cheese-burst-burger",
    name: "Cheese Burst Burger",
    desc: "Extra cheese, extra love, in every bite.",
    longDescription:
      "A double-smashed patty with molten cheddar in the middle, caramelised onion, house pickles and smoky mayo in a toasted brioche bun. Served with a side of our house sauce.",
    price: 11.99,
    category: "Burgers",
    rating: 4.8,
    reviewCount: 243,
    image: "/images/dishes/burger.jpg",
    gallery: ["/images/dishes/burger.jpg", "/images/interior.jpg", "/images/chef.jpg"],
    tag: "Fan Favourite",
    tone: "violet",
    stock: 20,
    calories: 810,
    prepTime: "12–15 min",
    ingredients: ["Double smashed patty", "Molten cheddar", "Brioche bun", "House pickles", "Smoky mayo"],
    sizes: plateSizes,
    popularity: 92,
    createdAt: "2026-10-02",
    reviews: [
      {
        id: "r1",
        author: "Kabir J.",
        rating: 5,
        date: "2026-11-19",
        body: "The cheese centre is dangerous and I mean that as a compliment.",
      },
      {
        id: "r2",
        author: "Hannah W.",
        rating: 4,
        date: "2026-11-06",
        body: "Really good bun-to-patty ratio. Ask for extra pickles.",
      },
    ],
  },
  {
    id: "margherita",
    slug: "classic-margherita-pizza",
    name: "Classic Margherita Pizza",
    desc: "Simple. Fresh. Delicious. The original.",
    longDescription:
      "San Marzano tomatoes crushed by hand, fior di latte, fresh basil and a thread of Sicilian olive oil. Nothing to hide behind — just the pizza Naples would recognise.",
    price: 12.99,
    category: "Pizza",
    rating: 4.8,
    reviewCount: 302,
    image: "/images/dishes/margherita.jpg",
    gallery: ["/images/dishes/margherita.jpg", "/images/hero-pizza.jpg", "/images/interior.jpg"],
    tag: "Classic",
    tone: "flame",
    stock: 26,
    calories: 780,
    prepTime: "15–18 min",
    ingredients: ["San Marzano tomato", "Fior di latte", "Fresh basil", "Sicilian olive oil", "Sea salt"],
    sizes: pizzaSizes,
    spice: spiceLevels,
    popularity: 90,
    createdAt: "2026-08-12",
    reviews: [
      {
        id: "r1",
        author: "Giorgio P.",
        rating: 5,
        date: "2026-11-16",
        body: "This is how margherita should taste. Beautiful leoparding on the crust.",
      },
      {
        id: "r2",
        author: "Ananya D.",
        rating: 5,
        date: "2026-10-22",
        body: "My go-to order every single week. Consistent and delicious.",
      },
    ],
  },
  {
    id: "alfredo",
    slug: "creamy-alfredo-pasta",
    name: "Creamy Alfredo Pasta",
    desc: "Silky parmesan cream with fettuccine.",
    longDescription:
      "Fresh fettuccine folded through a parmesan cream built with roasted garlic and cracked pepper. Rich, glossy and finished with basil and a snowfall of parmesan.",
    price: 14.49,
    category: "Pasta",
    rating: 4.7,
    reviewCount: 141,
    image: "/images/dishes/alfredo-pasta.jpg",
    gallery: ["/images/dishes/alfredo-pasta.jpg", "/images/hero-pasta.jpg", "/images/chef.jpg"],
    tag: "Comfort",
    tone: "sky",
    stock: 22,
    calories: 890,
    prepTime: "14–18 min",
    ingredients: ["Fresh fettuccine", "Parmesan cream", "Roasted garlic", "Cracked pepper", "Basil"],
    sizes: pastaSizes,
    spice: spiceLevels,
    popularity: 85,
    createdAt: "2026-10-25",
    reviews: [
      {
        id: "r1",
        author: "Meera G.",
        rating: 5,
        date: "2026-11-20",
        body: "So silky. The roasted garlic comes through perfectly.",
      },
    ],
  },
  {
    id: "wings",
    slug: "peri-peri-wings",
    name: "Peri Peri Wings",
    desc: "Charred, glazed and properly fiery.",
    longDescription:
      "Chicken wings marinated overnight, grilled over high heat and tossed in peri peri butter. Served with lemon and a cooling herb dip.",
    price: 10.99,
    compareAt: 13.49,
    category: "Sides",
    rating: 4.6,
    reviewCount: 127,
    image: "/images/dishes/peri-wings.jpg",
    gallery: ["/images/dishes/peri-wings.jpg", "/images/interior.jpg", "/images/chef.jpg"],
    tag: "Spicy",
    tone: "flame",
    stock: 16,
    calories: 620,
    prepTime: "16–20 min",
    ingredients: ["Overnight marinated wings", "Peri peri butter", "Chilli flakes", "Coriander", "Herb dip"],
    sizes: plateSizes,
    spice: spiceLevels,
    popularity: 88,
    createdAt: "2026-11-05",
    reviews: [
      {
        id: "r1",
        author: "Tomas H.",
        rating: 5,
        date: "2026-11-23",
        body: "Serious heat but still tastes of the grill. Get the double portion.",
      },
    ],
  },
  {
    id: "fries",
    slug: "loaded-cheese-fries",
    name: "Loaded Cheese Fries",
    desc: "Golden fries under molten cheddar.",
    longDescription:
      "Skin-on fries fried twice for crunch, drowned in cheddar sauce with jalapeños, chives and a dusting of smoked paprika. Built for sharing, usually not shared.",
    price: 7.49,
    category: "Sides",
    rating: 4.5,
    reviewCount: 174,
    image: "/images/dishes/cheese-fries.jpg",
    gallery: ["/images/dishes/cheese-fries.jpg", "/images/interior.jpg", "/images/chef.jpg"],
    tag: "Sharing",
    tone: "lime",
    stock: 34,
    calories: 540,
    prepTime: "10–12 min",
    ingredients: ["Skin-on fries", "Cheddar sauce", "Jalapeño", "Chives", "Smoked paprika"],
    sizes: plateSizes,
    popularity: 82,
    createdAt: "2026-10-18",
    reviews: [
      {
        id: "r1",
        author: "Yash P.",
        rating: 5,
        date: "2026-11-14",
        body: "Cheese sauce is dangerously good. Add these to every order.",
      },
    ],
  },
  {
    id: "knots",
    slug: "garlic-butter-knots",
    name: "Garlic Butter Knots",
    desc: "Fresh baked, brushed with herb butter.",
    longDescription:
      "Six soft sourdough knots baked to order, brushed with garlic herb butter and showered with parmesan while still hot from the skillet.",
    price: 6.49,
    category: "Sides",
    rating: 4.6,
    reviewCount: 88,
    image: "/images/dishes/garlic-knots.jpg",
    gallery: ["/images/dishes/garlic-knots.jpg", "/images/hero-pizza.jpg", "/images/interior.jpg"],
    tag: "Fresh Baked",
    tone: "sky",
    stock: 28,
    calories: 460,
    prepTime: "10–12 min",
    ingredients: ["Sourdough knots", "Garlic herb butter", "Parmesan", "Parsley", "Sea salt"],
    sizes: plateSizes,
    popularity: 80,
    createdAt: "2026-10-09",
    reviews: [
      {
        id: "r1",
        author: "Ishaan C.",
        rating: 5,
        date: "2026-11-08",
        body: "Pillowy and packed with garlic. Better than most pizza places' garlic bread.",
      },
    ],
  },
  {
    id: "lava",
    slug: "molten-lava-cake",
    name: "Molten Lava Cake",
    desc: "Warm chocolate centre, vanilla ice cream.",
    longDescription:
      "Dark chocolate cake with a deliberately underbaked centre that spills when you cut it, served warm with vanilla bean ice cream and cocoa nibs.",
    price: 6.99,
    compareAt: 8.99,
    category: "Desserts",
    rating: 4.9,
    reviewCount: 203,
    image: "/images/dishes/lava-cake.jpg",
    gallery: ["/images/dishes/lava-cake.jpg", "/images/interior.jpg", "/images/chef.jpg"],
    tag: "Sweet Finish",
    tone: "violet",
    stock: 14,
    calories: 480,
    prepTime: "8–10 min",
    ingredients: ["70% dark chocolate", "Free-range eggs", "Vanilla bean ice cream", "Cocoa nibs"],
    sizes: [
      { id: "single", label: "Single", priceDelta: 0 },
      { id: "duo", label: "Duo", priceDelta: 5 },
    ],
    popularity: 89,
    createdAt: "2026-11-12",
    reviews: [
      {
        id: "r1",
        author: "Sara N.",
        rating: 5,
        date: "2026-11-26",
        body: "Perfect molten centre. Order it the second you order the pizza so it arrives warm.",
      },
    ],
  },
  {
    id: "brewed",
    slug: "vanilla-cold-brew",
    name: "Vanilla Cold Brew",
    desc: "Steeped 18 hours, poured over ice.",
    longDescription:
      "Single-origin beans steeped for eighteen hours, finished with a whisper of vanilla and a swirl of cream. Served over hand-cut ice.",
    price: 4.99,
    category: "Drinks",
    rating: 4.5,
    reviewCount: 74,
    image: "/images/dishes/cold-brew.jpg",
    gallery: ["/images/dishes/cold-brew.jpg", "/images/interior.jpg", "/images/chef.jpg"],
    tag: "Chilled",
    tone: "sky",
    stock: 40,
    calories: 120,
    prepTime: "3–5 min",
    ingredients: ["Single-origin cold brew", "Vanilla", "Cream", "Hand-cut ice"],
    sizes: drinkSizes,
    popularity: 76,
    createdAt: "2026-09-21",
    reviews: [
      {
        id: "r1",
        author: "Nikhil A.",
        rating: 4,
        date: "2026-11-02",
        body: "Smooth, not bitter. Perfect with the lava cake.",
      },
    ],
  },
];

export const categories: Category[] = ["Pizza", "Pasta", "Burgers", "Salads", "Sides", "Desserts", "Drinks"];

export const categoryMeta: Record<Category, { blurb: string; image: string }> = {
  Pizza: { blurb: "48-hour sourdough, blistered in the wood oven.", image: "/images/dishes/margherita.jpg" },
  Pasta: { blurb: "Fresh rolled daily, sauced to order.", image: "/images/dishes/alfredo-pasta.jpg" },
  Burgers: { blurb: "Smashed patties, molten middles.", image: "/images/dishes/burger.jpg" },
  Salads: { blurb: "Morning-market greens, bright dressings.", image: "/images/dishes/garden-salad.jpg" },
  Sides: { blurb: "Built for the middle of the table.", image: "/images/dishes/cheese-fries.jpg" },
  Desserts: { blurb: "Warm, molten, unapologetic.", image: "/images/dishes/lava-cake.jpg" },
  Drinks: { blurb: "Slow-steeped and served cold.", image: "/images/dishes/cold-brew.jpg" },
};

export const featuredDishes = dishes.slice(0, 3);

export const trendingDishes = [...dishes].sort((a, b) => b.popularity - a.popularity).slice(0, 5);

export const bestSellers = [...dishes].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 4);

export const newArrivals = [...dishes]
  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  .slice(0, 4);

export function getProductBySlug(slug: string): Product | undefined {
  return dishes.find((dish) => dish.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = dishes.filter((dish) => dish.category === product.category && dish.id !== product.id);
  const rest = dishes.filter((dish) => dish.category !== product.category && dish.id !== product.id);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getSearchResults(query: string, limit = 12): Product[] {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  return dishes
    .filter((dish) =>
      [dish.name, dish.desc, dish.category, ...dish.ingredients].join(" ").toLowerCase().includes(term),
    )
    .slice(0, limit);
}

export type Dish = Product;
