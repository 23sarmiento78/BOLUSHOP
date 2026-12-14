import BrandBar from "@/components/shop/BrandBar";
import ConditionalFooter from "@/components/shop/ConditionalFooter";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <><BrandBar />{children}<ConditionalFooter /></>;
}
