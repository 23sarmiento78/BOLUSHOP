import BrandBar from "@/components/shop/BrandBar";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <><BrandBar />{children}</>;
}
