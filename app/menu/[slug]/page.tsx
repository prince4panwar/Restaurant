import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductDetail from "@/components/shop/ProductDetail";
import { dishes, getProductBySlug, getRelatedProducts } from "@/data/dishes";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return dishes.map((dish) => ({ slug: dish.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Dish not found" };
  return {
    title: product.name,
    description: product.desc,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return <ProductDetail product={product} related={getRelatedProducts(product, 3)} />;
}
