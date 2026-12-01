export type Tone = "flame" | "lime" | "sky" | "violet";

export type Category = "Pizza" | "Pasta" | "Burgers" | "Salads" | "Sides" | "Desserts" | "Drinks";

export type SizeOption = {
  id: string;
  label: string;
  priceDelta: number;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  body: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  desc: string;
  longDescription: string;
  price: number;
  compareAt?: number;
  category: Category;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  tag: string;
  tone: Tone;
  stock: number;
  calories: number;
  prepTime: string;
  ingredients: string[];
  sizes: SizeOption[];
  spice?: string[];
  popularity: number;
  createdAt: string;
  reviews: Review[];
};

export type CartItem = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  sizeId: string;
  sizeLabel: string;
  spice?: string;
};

export type Promo = {
  code: string;
  label: string;
  kind: "percent" | "freeship";
  value: number;
};

export type OrderCustomer = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type OrderAddress = {
  address: string;
  apartment: string;
  city: string;
  postalCode: string;
  notes: string;
};

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  customer: OrderCustomer;
  address: OrderAddress;
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode: string | null;
};
