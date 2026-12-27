"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu, X, ArrowUpRight } from "lucide-react";
import { getCart } from "@/lib/cart";

export default function Header() {
    const [cartCount, setCartCount] = useState(0);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuButtonRef = useRef<HTMLButtonElement>(null);
    const menuDialogRef = useRef<HTMLDivElement>(null);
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
        const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const focusableItems = () => Array.from(menuDialogRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? []);
        focusableItems()[0]?.focus();
        const keepFocusInDialog = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
                return;
            }
            if (event.key !== "Tab") return;
            const items = focusableItems();
            const first = items[0];
            const last = items[items.length - 1];
            if (!first || !last) {
                event.preventDefault();
            } else if (event.shiftKey && (document.activeElement === first || !menuDialogRef.current?.contains(document.activeElement))) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (document.activeElement === last || !menuDialogRef.current?.contains(document.activeElement))) {
                event.preventDefault();
                first.focus();
            }
        };
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", keepFocusInDialog);
        return () => {
            document.body.style.overflow = previous;
            document.removeEventListener("keydown", keepFocusInDialog);
        };
    }, [menuOpen]);

    return (
        <>
            <header className="new-site-header">
                <div className="container-shop new-header-main">
                    <Link href="/" className="new-brand" aria-label="BoluShop, inicio" aria-current={pathname === "/" ? "page" : undefined}>
                        <span className="new-brand-mark">B</span>
                        <span className="new-brand-word">Bolu<span>Shop</span></span>
                    </Link>
                    <nav className="new-header-nav" aria-label="Ayuda y seguimiento">
                        {helpLinks.map((link) => <Link key={link.href} href={link.href} className={pathname === link.href ? "is-active" : ""} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}
                    </nav>
                    <div className="new-header-actions">
                        <Link href="/carrito" className="new-cart-button" aria-label={`Carrito${cartCount ? `, ${cartCount} ${cartCount === 1 ? "producto" : "productos"}` : ""}`}>
                            <ShoppingCart size={19} aria-hidden="true" />
                            {cartCount > 0 && <span>{cartCount}</span>}
                        </Link>
                        <button ref={menuButtonRef} type="button" className="new-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="new-mobile-menu" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>
                            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </header>
            {menuOpen && (
                <div ref={menuDialogRef} id="new-mobile-menu" className="new-mobile-menu" role="dialog" aria-modal="true" aria-labelledby="new-mobile-menu-title">
                    <div className="new-mobile-menu-inner container-shop">
                        <p id="new-mobile-menu-title" className="new-mobile-kicker">Ayuda y seguimiento</p>
                        {helpLinks.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>{link.label}<ArrowUpRight size={18} aria-hidden="true" /></Link>)}
                    </div>
                </div>
            )}
        </>
    );
}
