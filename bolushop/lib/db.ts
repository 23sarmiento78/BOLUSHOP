import { getAllProducts, getProductReviews } from "@/lib/db";
import HeroLanding from "@/components/shop/HeroLanding";
import { notFound } from "next/navigation";

export const revalidate = 3600;

export const metadata = {
  title: "Lámpara LED efecto infinito | BoluShop",
  description: "Una lámpara decorativa LED con efecto infinito, luz cálida y diseño espejado. Envío calculado según tu dirección.",
  alternates: { canonical: "https://bolushop.com/" },
  openGraph: { title: "Lámpara LED efecto infinito | BoluShop", description: "Un detalle que transforma tu espacio." },
};

export default async function HomePage() {
  const products = await getAllProducts();
  const hero = products.find((p) => p.id === "A-R2234-028C" && p.isActive !== false);
  const addOn = products.find((p) => p.id === "A-R2234-028A" && p.isActive !== false);
  if (!hero || !addOn) notFound();
  const reviews = await getProductReviews(hero.id);
  return <HeroLanding hero={hero} addOn={addOn} reviews={reviews} />;
}
