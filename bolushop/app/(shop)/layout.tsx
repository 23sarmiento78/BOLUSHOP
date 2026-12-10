import WhatsAppButton from "@/components/shop/WhatsAppButton";
import CookieConsent from "@/components/shop/CookieConsent";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}<WhatsAppButton /><CookieConsent /></>;
}
