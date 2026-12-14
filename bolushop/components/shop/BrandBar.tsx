import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function BrandBar() {
  return (
    <header className="bs-brandbar">
      <Link href="/" aria-label="BoluShop inicio">Bolu<span>Shop</span></Link>
      <nav aria-label="Ayuda y seguimiento" className="flex min-w-0 flex-wrap items-center justify-end gap-2 sm:gap-4">
        <Link href="/rastreo" className="whitespace-nowrap text-xs sm:text-sm">Seguir pedido</Link>
        <Link href="/contacto" className="whitespace-nowrap text-xs sm:text-sm">Contacto</Link>
        <Link href="/garantias" className="whitespace-nowrap text-xs sm:text-sm">Garantías</Link>
        <Link href="/carrito" className="bs-cart-link whitespace-nowrap"><ShoppingBag size={18}/> Carrito</Link>
      </nav>
    </header>
  );
}
