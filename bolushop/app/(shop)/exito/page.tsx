"use client";

import { useEffect, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { clearCart } from "@/lib/cart";
import { PublicOrder } from "@/lib/public-order";
import { CheckCircle2, ShoppingBag, MessageCircle } from "lucide-react";

function ExitoContent() {
    const searchParams = useSearchParams();
    const [orderData, setOrderData] = useState<PublicOrder | null>(null);
    const [isLoadingOrder, setIsLoadingOrder] = useState(true);

    useEffect(() => {
        const referenceId =
            searchParams.get('external_reference') ||
            searchParams.get('order_id') ||
            null;


        if (referenceId) {
            fetch(`/api/orders/${referenceId}`)
                .then(res => res.json())
                .then(data => {
                    if (!data.error) {
                        setOrderData(data);
                        if (data.status === 'paid') clearCart();
                    }
                    setIsLoadingOrder(false);
                })
                .catch(() => setIsLoadingOrder(false));
        } else {
            setIsLoadingOrder(false);
        }
    }, [searchParams]);

    const isPaymentPending = !orderData || orderData.status === 'pending';
    const isPaymentApproved = orderData?.status === 'paid';

    const title = isPaymentApproved ? '¡Gracias por tu compra!' : 'Estado del pedido sin confirmar';
    const subtitle = isPaymentApproved
        ? 'Tu pedido ha sido recibido y ya estamos trabajando en él.'
        : 'No pudimos confirmar el pago. Consultá el estado directamente en Mercado Pago antes de volver a iniciar un pago.';

    return (
        <div className="max-w-3xl mx-auto text-center py-8 md:py-12 px-4">
            <div className="mb-10">
                <div className="w-24 h-24 bg-[#f0fdf4] text-[#10b981] rounded-lg flex items-center justify-center mx-auto mb-8 shadow-lg">
                    <CheckCircle2 size={48} />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#11110f] tracking-tight mb-4">
                    {title}
                </h1>
                <p className="text-[#6d726a] text-sm md:text-base font-medium max-w-lg mx-auto">
                    {subtitle}
                </p>
                {isPaymentPending && (
                    <p className="text-sm md:text-base font-bold text-[#d97706] mt-4 max-w-lg mx-auto">
                        El pago todavía no está confirmado. Conservamos tu carrito: verificá el estado en Mercado Pago antes de volver a iniciar un pago para evitar generar otro pedido.
                    </p>
                )}
            </div>

            {orderData && (
                <div className="card p-6 md:p-8 mb-8">
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="text-left">
                            <p className="text-xs text-[#6d726a] font-bold uppercase tracking-wider mb-1">Número de Orden</p>
                            <p className="text-xl md:text-2xl font-bold text-[#11110f]">#{orderData.id.slice(-8).toUpperCase()}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-[#6d726a] font-bold uppercase tracking-wider mb-1">Fecha</p>
                            <p className="text-lg md:text-xl font-bold text-[#11110f]">{new Date(orderData.date).toLocaleDateString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' })}</p>
                        </div>
                    </div>

                    <div className="py-4 border-t border-[#deded4] border-b mb-8">
                        <span className="text-xs text-[#6d726a] font-bold uppercase tracking-wider">Total de la orden</span>
                        <p className="text-2xl md:text-3xl font-bold text-[#11110f]">${orderData.total.toLocaleString('es-AR')}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Link
                            href="/contacto"
                            className="btn btn-primary flex items-center justify-center gap-2"
                        >
                            <MessageCircle size={18} />
                            Consultar opciones de contacto
                        </Link>
                        <Link
                            href="/productos"
                            className="btn btn-outline flex items-center justify-center gap-2"
                        >
                            <ShoppingBag size={18} />
                            Seguir Comprando
                        </Link>
                    </div>
                </div>
            )}

            {!orderData && !isLoadingOrder && (
                <div className="space-y-8">
                    <p className="text-[#6d726a] font-bold uppercase tracking-widest text-xs">
                        {isLoadingOrder ? 'Consultando el estado del pedido…' : 'No pudimos confirmar el estado del pedido.'}
                        {' '}Tu carrito se conserva. No vuelvas a iniciar un pago hasta confirmar el estado en Mercado Pago; si no aparece el pedido, contactanos por email.
                    </p>
                    <Link href="/contacto" className="inline-block btn btn-outline">Ver contacto por email →</Link>
                </div>
            )}
        </div>
    );
}

export default function ExitoPage() {
    return (
        <>            <main className="min-h-screen bg-white">
                <section className="bg-gradient-to-br from-[#11110f] to-[#302f28] text-white py-8 md:py-12 px-4 md:px-6 flex items-center justify-center min-h-[30vh]">
                    <div className="max-w-7xl mx-auto text-center">
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">Estado del pedido</h1>
                        <p className="text-sm md:text-base text-gray-300">
                            Consultá el estado confirmado de tu compra
                        </p>
                    </div>
                </section>
                <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
                    <Suspense fallback={
                        <div role="status" aria-label="Verificando pedido" className="min-h-[40vh] flex items-center justify-center text-center">
                            <div>
                                <div className="w-12 h-12 border-4 border-[#6f58d9] border-t-transparent rounded-full animate-spin motion-reduce:animate-none mx-auto mb-4"></div>
                                <p className="text-xs font-bold uppercase tracking-widest text-[#6d726a]">Verificando pedido...</p>
                            </div>
                        </div>
                    }>
                        <ExitoContent />
                    </Suspense>
                </section>
            </main>        </>
    );
}
