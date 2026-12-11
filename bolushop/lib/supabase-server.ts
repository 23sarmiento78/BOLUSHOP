import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function BrandBar() {
  return <header className="bs-brandbar"><Link href="/" aria-label="BoluShop inicio">Bolu<span>Shop</span></Link><Link href="/carrito" className="bs-cart-link"><ShoppingBag size={18}/> Carrito</Link></header>;
}
