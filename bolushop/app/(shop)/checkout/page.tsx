"use client";

import { useState, useEffect, useMemo, useRef, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getCart, getCartTotal, CartItem } from "@/lib/cart";
import { getCheckoutSettings, getShippingRate } from "@/app/actions/shop";
import { LOCATION_DATA } from "@/lib/locations";
import { initMercadoPago } from '@mercadopago/sdk-react';
import { getStoredAttribution } from '@/lib/attribution';

export default function CheckoutPage() {
    const router = useRouter();
    const [cart, setCart] = useState<CartItem[]>([]);
    const [shippingCost, setShippingCost] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);
    const processingRef = useRef(false);

    const [formData, setFormData] = useState({
        name: "",
        dni: "",
        email: "",
        phone: "",
        street: "",
        streetNumber: "",
        apartment: "",
        city: "",
        province: "",
        zipCode: "",
    });

    useEffect(() => {
        initMercadoPago(process.env.NEXT_PUBLIC_MP_PRO_PUBLIC_KEY || '', {
            locale: 'es-AR'
        });

        getCheckoutSettings().then(({ minPurchaseAmount }) => {
            if (getCartTotal() < minPurchaseAmount) {
                router.push('/carrito');
            }
        });
    }, [router]);

    const availableCities = useMemo(() => {
        const provinceData = LOCATION_DATA.find(p => p.province === formData.province);
        return provinceData ? provinceData.cities : [];
    }, [formData.province]);

    useEffect(() => {
        const cartItems = getCart();
        if (cartItems.length === 0) {
            router.push('/carrito');
        }
        setCart(cartItems);
    }, [router]);

    useEffect(() => {
        if (formData.province && formData.city) {
            getShippingRate(formData.province, formData.city).then(setShippingCost);
        } else {
            setShippingCost(0);
        }
    }, [formData.province, formData.city]);

    const handleProvinceChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const newProvince = e.target.value;
        setFormData(prev => ({
            ...prev,
            province: newProvince,
            city: ""
        }));
    };

    const subtotal = getCartTotal();
    const total = subtotal + shippingCost;
    const [showRedirectNotice, setShowRedirectNotice] = useState(false);

    const handleCheckout = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setShowRedirectNotice(true);
        void proceedToPayment();
    };

    const proceedToPayment = async () => {
        if (processingRef.current) return;
        processingRef.current = true;
        setIsProcessing(true);

        try {
            const response = await fetch('/api/create-preference', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cart, shippingCost, formData, attribution: process.env.NEXT_PUBLIC_ATTRIBUTION_ENABLED === "true" ? getStoredAttribution() : null }),
            });

            const data = await response.json();

            if (data.init_point) {
                window.location.href = data.init_point;
            } else {
                throw new Error(data.error || 'No se pudo generar el punto de inicio del pago');
            }
        } catch (error: any) {
            console.error('Error al iniciar checkout:', error);
            alert(`Error: ${error.message || 'Ocurrió un error al procesar el pago. Por favor, intenta de nuevo.'}`);
            processingRef.current = false;
            setIsProcessing(false);
            setShowRedirectNotice(false);
        }
    };

    if (cart.length === 0) {
        return null;
    }

    return (
        <>            <main className="bg-[#eef0e8]">
                <section className="bg-gradient-to-r from-[#11110f] via-[#1e3a6b] to-[#11110f] py-16">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="rounded-[3rem] bg-white/10 border border-white/20 p-10 md:p-14 text-white shadow-xl shadow-[#11110f]/10 backdrop-blur-sm">
                            <span className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 text-[11px] uppercase tracking-[0.35em] font-black text-white/90">Pago con Mercado Pago</span>
                            <h1 className="mt-6 text-4xl md:text-5xl font-black tracking-tight max-w-3xl">Finalizá tu compra con Mercado Pago y envío calculado según tu ubicación.</h1>
                            <p className="mt-4 max-w-2xl text-sm md:text-base text-white/75 leading-relaxed">Completá tus datos a continuación. Vas a continuar a Mercado Pago para completar el pago. El costo de envío se muestra según la provincia y ciudad seleccionadas.</p>
                        </div>
                    </div>
                </section>

                <section className="max-w-7xl mx-auto px-4 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-[1.7fr_0.95fr] gap-10">
                        <div>
                            <div className="rounded-[2rem] bg-white border border-[#deded4] p-8 shadow-card">
                                <div className="flex items-center justify-between mb-8 gap-4">
                                    <div>
                                        <p className="text-sm uppercase tracking-[0.35em] text-[#6d726a] font-black">Tus datos</p>
                                        <h2 className="text-3xl font-black text-[#11110f]">Información de envío</h2>
                                    </div>
                                    <span className="inline-flex rounded-full bg-[#eef0e8] px-4 py-2 text-sm text-[#11110f] font-bold border border-[#deded4]">{cart.length} artículos</span>
                                </div>

                                <form onSubmit={handleCheckout} className="space-y-6">
                                    <div className="grid gap-6 md:grid-cols-2">
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Nombre completo</span>
                                            <input
autoComplete="name"
                                                type="text"
                                                required
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                                placeholder="Como figura en tu DNI"
                                            />
                                        </label>
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">DNI / CUIL</span>
                                            <input
                                                type="text"
                                                required
                                                value={formData.dni}
                                                onChange={(e) => setFormData({ ...formData, dni: e.target.value })}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                                placeholder="Número sin puntos ni guiones"
                                            />
                                        </label>
                                    </div>

                                    <div className="grid gap-6 md:grid-cols-2">
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Email</span>
                                            <input
autoComplete="email"
                                                type="email"
                                                required
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                                placeholder="tu@email.com"
                                            />
                                        </label>
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Teléfono</span>
                                            <input
autoComplete="tel"
                                                type="tel"
                                                required
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                                placeholder="Cod. área + número"
                                            />
                                        </label>
                                    </div>

                                    <div className="grid gap-6 md:grid-cols-3">
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Provincia</span>
                                            <select
autoComplete="address-level1"
                                                required
                                                value={formData.province}
                                                onChange={handleProvinceChange}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                            >
                                                <option value="">Seleccioná tu provincia</option>
                                                {LOCATION_DATA.map((location) => (
                                                    <option key={location.province} value={location.province}>{location.province}</option>
                                                ))}
                                            </select>
                                        </label>
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Ciudad</span>
                                            <select
autoComplete="address-level2"
                                                required
                                                value={formData.city}
                                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                            >
                                                <option value="">Seleccioná tu ciudad</option>
                                                {availableCities.map((city) => (
                                                    <option key={city.name} value={city.name}>{city.name}</option>
                                                ))}
                                            </select>
                                        </label>
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Código Postal</span>
                                            <input
autoComplete="postal-code"
                                                type="text"
                                                required
                                                value={formData.zipCode}
                                                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                                placeholder="Ej. 5000"
                                            />
                                        </label>
                                    </div>

                                    <div className="grid gap-6 md:grid-cols-2">
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Calle</span>
                                            <input
                                                type="text"
                                                required
                                                value={formData.street}
                                                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                                placeholder="Nombre de la calle"
                                            />
                                        </label>
                                        <label className="space-y-3">
                                            <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Número</span>
                                            <input
                                                type="text"
                                                required
                                                value={formData.streetNumber}
                                                onChange={(e) => setFormData({ ...formData, streetNumber: e.target.value })}
                                                className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                                placeholder="Número"
                                            />
                                        </label>
                                    </div>

                                    <label className="space-y-3">
                                        <span className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-bold">Departamento / Piso</span>
                                        <input
                                            type="text"
                                            value={formData.apartment}
                                            onChange={(e) => setFormData({ ...formData, apartment: e.target.value })}
                                            className="w-full rounded-3xl border border-[#deded4] bg-[#eef0e8] px-4 py-4 text-base outline-none transition focus:border-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                                            placeholder="Opcional"
                                        />
                                    </label>

                                    <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
                                        <div className="rounded-[2rem] border border-[#deded4] bg-white p-6">
                                            <p className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-black mb-4">Resumen del pago</p>
                                            <div className="space-y-3 text-sm text-[#6d726a]">
                                                <div className="flex justify-between">
                                                    <span>Subtotal</span>
                                                    <span>$ {subtotal.toLocaleString('es-AR')}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Envío</span>
                                                    <span>$ {shippingCost.toLocaleString('es-AR')}</span>
                                                </div>
                                                <div className="border-t border-[#deded4] pt-4 flex justify-between font-black text-[#11110f]">
                                                    <span>Total</span>
                                                    <span>$ {total.toLocaleString('es-AR')}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="rounded-[2rem] border border-[#deded4] bg-[#eef0e8] p-6 flex flex-col justify-between gap-4">
                                            <div>
                                                <p className="text-xs uppercase tracking-[0.35em] text-[#6d726a] font-black mb-3">Medio de pago</p>
                                                <p className="text-sm text-[#11110f] font-semibold">Mercado Pago</p>
                                                <p className="text-sm text-[#6d726a] leading-relaxed mt-3">Vas a continuar en Mercado Pago para completar el pago.</p>
                                            </div>
                                            <p className="text-xs uppercase tracking-[0.35em] text-[#10b981] font-black">Costo de envío según la provincia y ciudad seleccionadas</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-2">
                                        <button
                                            type="submit"
                                            disabled={isProcessing}
                                            className="w-full rounded-3xl bg-[#6f58d9] text-white py-4 text-lg font-black transition hover:bg-[#5d48c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500] disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {isProcessing ? 'Procesando pago...' : 'Continuar a Mercado Pago'}
                                        </button>
                                        {showRedirectNotice && (
                                            <p className="text-sm text-[#6d726a]">Serás redirigido a Mercado Pago en breve. Si no sucede, revisá tu bloqueador de ventanas emergentes.</p>
                                        )}
                                    </div>
                                </form>
                            </div>
                        </div>

                        <aside className="lg:sticky lg:top-24">
                            <div className="rounded-[2rem] bg-white border border-[#deded4] p-8 shadow-card">
                                <h3 className="text-xl font-black text-[#11110f] mb-4">Detalles del pedido</h3>
                                <div className="space-y-4">
                                    {cart.map((item, index) => (
                                        <div key={item.slug || item.name || index} className="flex items-center justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="font-bold text-[#11110f] truncate">{item.name}</p>
                                                <p className="text-xs text-[#6d726a]">Cant. {item.quantity}</p>
                                            </div>
                                            <p className="font-black text-[#11110f]">$ {(item.price * item.quantity).toLocaleString('es-AR')}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 rounded-3xl bg-[#eef0e8] p-5 border border-[#deded4]">
                                    <p className="text-sm font-black uppercase tracking-[0.35em] text-[#6d726a] mb-3">Beneficios</p>
                                    <ul className="mt-4 space-y-3 text-sm text-[#6d726a]">
                                        <li>• Costo de envío según la provincia y ciudad seleccionadas</li>
                                        <li>• Pago procesado por Mercado Pago</li>
                                        <li>• Atención al cliente hasta la entrega</li>
                                    </ul>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>        </>
    );
}
