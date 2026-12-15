"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu, X, ArrowUpRight } from "lucide-react";
import { getCart } from "@/lib/cart";

export default function Header() {
    const [cartCount, setCartCount] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const helpLinks = [
        { label: "Seguir pedido", href: "/rastreo" },
        { label: "Contacto", href: "/contacto" },
    ];

    useEffect(() => {
        const update = () => setCartCount(getCart().reduce((total, item) => total + item.quantity, 0));
        update();
        window.addEventListener("cartUpdated", update);
        return () => window.removeEventListener("cartUpdated", update);
    }, []);

    useEffect(() => setMenuOpen(false), [pathname]);

    useEffect(() => {
        if (!menuOpen) return;
        const previous = document.body.style.overflow;
        const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.body.style.overflow = previous;
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [menuOpen]);

    return (
        <>
            <header className="new-site-header">
                <div className="container-shop new-header-main">
                    <Link href="/" className="new-brand" aria-label="BoluShop, inicio">
                        <span className="new-brand-mark">B</span>
                        <span className="new-brand-word">Bolu<span>Shop</span></span>
                    </Link>
                    <nav className="new-header-nav" aria-label="Ayuda y seguimiento">
                        {helpLinks.map((link) => <Link key={link.href} href={link.href} className={pathname === link.href ? "is-active" : ""}>{link.label}</Link>)}
                    </nav>
                    <div className="new-header-actions">
                        <Link href="/carrito" className="new-cart-button" aria-label={`Carrito${cartCount ? `, ${cartCount} productos` : ""}`}>
                            <ShoppingCart size={19} />
                            {cartCount > 0 && <span>{cartCount}</span>}
                        </Link>
                        <button type="button" className="new-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="new-mobile-menu" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>
                            {menuOpen ? <X size={21} /> : <Menu size={21} />}
                        </button>
                    </div>
                </div>
            </header>
            {menuOpen && (
                <div id="new-mobile-menu" className="new-mobile-menu" role="dialog" aria-modal="true" aria-labelledby="new-mobile-menu-title">
                    <div className="new-mobile-menu-inner container-shop">
                        <p id="new-mobile-menu-title" className="new-mobile-kicker">Ayuda y seguimiento</p>
                        {helpLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}<ArrowUpRight size={18} /></Link>)}
                    </div>
                </div>
            )}
        </>
    );
}
