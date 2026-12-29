"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCart, updateQuantity, removeFromCart, getCartTotal, CartItem } from "@/lib/cart";
import { ChevronRight } from "lucide-react";
import { getCheckoutSettings } from "@/app/actions/shop";

export default function CarritoPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isFreeShipping, setIsFreeShipping] = useState(true);
    const [minPurchase, setMinPurchase] = useState(25000);

    useEffect(() => {
        setCart(getCart());

        getCheckoutSettings()
            .then(({ isFreeShippingEnabled, minPurchaseAmount }) => {
                setIsFreeShipping(isFreeShippingEnabled);
                setMinPurchase(minPurchaseAmount);
                setIsLoading(false);
            })
            .catch(() => setIsLoading(false));

        const handleCartUpdate = () => {
            setCart(getCart());
        };

        window.addEventListener('cartUpdated', handleCartUpdate);
        return () => window.removeEventListener('cartUpdated', handleCartUpdate);
    }, []);

    const handleQuantityChange = (productId: string, newQuantity: number) => {
        updateQuantity(productId, newQuantity);
    };

    const handleRemove = (productId: string) => {
        if (confirm('¿Eliminar este producto del carrito?')) {
            removeFromCart(productId);
        }
    };

    const subtotal = getCartTotal();

    if (isLoading) {
        return (
            <>                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-6xl mb-4">🛒</div>
                        <p className="text-[#6d726a] font-bold">Cargando carrito...</p>
                    </div>
                </div>            </>
        );
    }

    if (cart.length === 0) {
        return (
            <>                <main className="min-h-screen bg-[#f4f4ed]">
                    <section className="hero-mesh text-white py-16 md:py-20">
                        <div className="container-shop text-center">
                            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Tu Carrito está Vacío</h1>
                            <p className="text-sm md:text-base text-gray-300">
                                ¡Descubrí nuestros productos y empezá a comprar!
                            </p>
                        </div>
                    </section>
                    <section className="container-shop py-12 md:py-16 text-center">
                        <Link
                            href="/productos"
                            className="btn btn-primary"
                        >
                            Ver Productos
                        </Link>
                    </section>
                </main>            </>
        );
    }

    return (
        <>
            <main className="min-h-screen bg-[#f4f4ed]">
                {/* Page Header */}
                <section className="hero-mesh text-white py-12 md:py-16">
                    <div className="container-shop">
                        <nav aria-label="Ruta de navegación" className="flex items-center gap-2 mb-4 text-xs text-gray-300">
                            <Link href="/" className="hover:text-white">Inicio</Link>
                            <ChevronRight size={14} aria-hidden="true" />
                            <span aria-current="page">Carrito</span>
                        </nav>
                        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Tu Carrito de Compras</h1>
                        <p className="text-sm md:text-base text-gray-300">
                            {cart.length} producto{cart.length !== 1 ? 's' : ''} en tu carrito
                        </p>
                    </div>
                </section>

                {/* Cart Content */}
                <section className="container-shop py-10 md:py-14">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map((item) => (
                                <div
                                    key={item.productId}
                                    className="card flex gap-4 p-4 md:gap-6 md:p-5"
                                >
                                    {/* Image */}
                                    <Link
                                        href={item.isCollection ? `/oferta/${item.slug}` : `/producto/${item.slug}`}
                                        className="relative w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-[#eef0e8] flex-shrink-0"
                                    >
                                        <Image
                                            src={item.image || "/placeholder.png"}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            sizes="96px"
                                        />
                                    </Link>

                                    {/* Info */}
                                    <div className="flex-grow">
                                        <Link href={item.isCollection ? `/oferta/${item.slug}` : `/producto/${item.slug}`}>
                                            <h3 className="font-bold text-sm md:text-base text-[#11110f] hover:text-[#6f58d9] transition-colors mb-1">
                                                {item.name}
                                            </h3>
                                        </Link>
                                        {item.isCollection && (
                                            <span className="badge-ml text-[10px] mb-3 inline-block">
                                                Pack Ahorro
                                            </span>
                                        )}
                                        <p className="text-base md:text-lg font-bold text-[#6f58d9] mb-3">
                                            ${item.price.toLocaleString('es-AR')}
                                        </p>

                                        <div className="flex items-center gap-4 flex-wrap">
                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-2 bg-[#eef0e8] rounded-lg px-3 py-1.5 border border-[#deded4]">
                                                <button
                                                    type="button"
                                                    onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                                                    aria-label={`Disminuir cantidad de ${item.name}`}
                                                    className="min-h-11 min-w-11 shrink-0 flex items-center justify-center text-base font-bold text-[#6d726a] hover:text-[#11110f] transition-colors"
                                                >
                                                    −
                                                </button>
                                                <span className="text-sm font-bold w-6 text-center" aria-live="polite">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                                                    aria-label={`Aumentar cantidad de ${item.name}`}
                                                    className="min-h-11 min-w-11 shrink-0 flex items-center justify-center text-base font-bold text-[#6d726a] hover:text-[#11110f] transition-colors"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            {/* Remove Button */}
                                            <button
                                                type="button"
                                                onClick={() => handleRemove(item.productId)}
                                                aria-label={`Eliminar ${item.name} del carrito`}
                                                className="min-h-11 min-w-11 px-2 inline-flex items-center justify-center text-[#6d726a] hover:text-red-500 transition-colors font-bold text-xs uppercase tracking-wider"
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>

                                    {/* Subtotal */}
                                    <div className="text-right flex flex-col justify-center">
                                        <p className="text-xs text-[#6d726a] font-bold uppercase tracking-wider mb-1">Subtotal</p>
                                        <p className="text-base md:text-lg font-bold text-[#11110f]">
                                            ${(item.price * item.quantity).toLocaleString('es-AR')}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-1">
                            <div className="card sticky top-24 p-5 md:p-7">
                                <h2 className="text-lg md:text-xl font-bold text-[#11110f] mb-6">Resumen</h2>

                                <div className="space-y-4 mb-6 pb-6 border-b border-[#deded4]">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-[#6d726a]">Subtotal</span>
                                        <span className="font-bold text-[#11110f]">${subtotal.toLocaleString('es-AR')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-[#6d726a]">Envío</span>
                                        <span className={`font-bold text-sm ${isFreeShipping ? 'text-[#10b981]' : 'text-[#6d726a]'}`}>
                                            {isFreeShipping ? '¡Gratis!' : 'A calcular'}
                                        </span>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <div className="flex justify-between">
                                        <span className="font-bold text-[#11110f]">Total</span>
                                        <span className="text-lg font-bold text-[#6f58d9]">${subtotal.toLocaleString('es-AR')}</span>
                                    </div>
                                    {!isFreeShipping && <p className="text-[10px] text-[#6d726a] mt-2">+ Costo de envío</p>}
                                </div>

                                {isFreeShipping && (
                                    <div className="bg-[#f0fdf4] rounded-lg p-4 mb-8 border border-[#dcfce7] flex items-start gap-3">
                                        <span className="text-lg flex-shrink-0">🚚</span>
                                        <p className="text-xs text-[#166534] font-bold leading-relaxed">
                                            ¡Tu pedido califica para <span className="text-[#10b981]">ENVÍO GRATIS</span>!
                                        </p>
                                    </div>
                                )}

                                {subtotal < minPurchase && (
                                    <div className="bg-[#fef2f2] rounded-lg p-4 mb-8 border border-[#fecaca] flex items-start gap-3">
                                        <span className="text-lg flex-shrink-0">⚠️</span>
                                        <p className="text-xs text-[#991b1b] font-bold leading-relaxed">
                                            Compra mínima: <span>${minPurchase.toLocaleString('es-AR')}</span>
                                        </p>
                                    </div>
                                )}

                                <Link
                                    href={subtotal < minPurchase ? "#" : "/checkout"}
                                    className={`block w-full py-4 text-white text-center rounded-lg font-bold text-sm uppercase tracking-widest transition-all ${subtotal < minPurchase
                                        ? 'bg-[#d7d9cf] cursor-not-allowed'
                                        : 'btn btn-primary'
                                        }`}
                                    onClick={(e) => {
                                        if (subtotal < minPurchase) {
                                            e.preventDefault();
                                            alert(`Compra mínima: $${minPurchase.toLocaleString('es-AR')}`);
                                        }
                                    }}
                                >
                                    Continuar al Pago
                                </Link>

                                <Link
                                    href="/productos"
                                    className="block w-full py-3 text-center text-[#6d726a] font-bold text-xs uppercase tracking-widest mt-4 hover:text-[#11110f] transition-colors"
                                >
                                    ← Seguir Explorando
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>        </>
    );
}
