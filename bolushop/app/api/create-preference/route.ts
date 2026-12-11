import { getAllProducts, getProductReviews, getAllCategories, getSettings } from "@/lib/db";
import { notFound } from "next/navigation";
import ProductDetailClient from "@/app/(shop)/producto/[slug]/ProductDetailClient";
import { categoryPath, resolveCategorySlug } from "@/lib/category-utils";
import { Product } from "@/lib/types";
import JsonLd from "@/components/shop/JsonLd";
import { buildProductJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 3600;
export async function generateStaticParams() {
  return (await getAllProducts()).filter(p => p.isActive !== false).map(p => ({ slug: p.slug }));
}
export default async function ComplementaryProductPage({ params }: Props) {
  const { slug } = await params;
  const products: Product[] = await getAllProducts();
  const product = products.find(p => p.slug === slug && p.isActive !== false);
  if (!product) notFound();
  const [reviews, categories, settings] = await Promise.all([
    getProductReviews(product.id), getAllCategories(), getSettings()
  ]);
  const categoryHref = categoryPath(resolveCategorySlug(product.category, categories));
  const structuredData = buildProductJsonLd(product, reviews);
  return <><JsonLd data={structuredData} /><ProductDetailClient product={product} relatedProducts={[]} reviews={reviews} categoryHref={categoryHref} isFreeShipping={settings.isFreeShippingEnabled ?? false} /></>;
}
