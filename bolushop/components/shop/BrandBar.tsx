import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function BrandBar() {
  return (
    <header className="bs-brandbar">
      <Link href="/" aria-label="BoluShop inicio">Bolu<span>Shop</span></Link>
      <nav aria-label="Ayuda y seguimiento" className="flex items-center gap-4">
        <Link href="/rastreo">Seguir pedido</Link>
        <Link href="/contacto">Contacto</Link>
        <Link href="/carrito" className="bs-cart-link"><ShoppingBag size={18} aria-hidden="true" /> Carrito</Link>
      </nav>
    </header>
  );
}
