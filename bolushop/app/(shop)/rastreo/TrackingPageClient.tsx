"use client";

import { useState } from "react";
import { getOrderByIdAction } from "@/app/actions/tracking";
import { PublicOrder } from "@/lib/public-order";
import { toast } from "sonner";
import Image from "next/image";
import Link from "next/link";

export default function TrackingPageClient() {
    const [orderId, setOrderId] = useState("");
    const [order, setOrder] = useState<PublicOrder | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setOrder(null);

        if (!orderId.trim()) {
            toast.error("Por favor ingresá un número de orden");
            return;
        }

        setIsLoading(true);
        try {
            const result = await getOrderByIdAction(orderId.trim());
            if (result) {
                setOrder(result);
                toast.success("Orden encontrada");
            } else {
                setError("No encontramos una orden con ese número. Verificá que sea correcto.");
                toast.error("Orden no encontrada");
            }
        } catch (err) {
            console.error(err);
            setError("Ocurrió un error al buscar la orden. Intentá nuevamente.");
            toast.error("Error al buscar");
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusStep = (status: string) => {
        switch (status) {
            case 'pending': return 1;
            case 'paid': return 2;
            case 'shipped': return 3;
            case 'delivered': return 4;
            case 'cancelled': return -1; // Special value for cancelled
            default: return 1;
        }
    };

    const currentStep = order ? getStatusStep(order.status) : 0;

    return (
        <div className="container-shop max-w-4xl mx-auto">
            <div className="rounded-[1.75rem] border border-[#deded4] bg-white p-6 shadow-sm md:p-10 mb-12">
                <h1 className="text-3xl font-semibold tracking-tight md:text-5xl text-center mb-10 tracking-tighter">Seguí tu Pedido</h1>

                <form onSubmit={handleSearch} role="search" aria-label="Buscar pedido" className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-10">
                    <label htmlFor="tracking-order-id" className="sr-only">Número de pedido</label>
                    <input
                        id="tracking-order-id"
                        type="search"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        placeholder="Número de orden"
                        className="flex-grow px-6 py-4 rounded-2xl bg-white border border-[#deded4] focus:border-[#c8f31d] focus:bg-white transition-all outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500] font-mono text-center sm:text-left"
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="px-8 py-5 bg-[#c8f31d] text-[#11110f] rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:active:scale-100 shadow-lg shadow-[#c8f31d]/20 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]"
                    >
                        {isLoading ? 'Buscando...' : 'Buscar'}
                    </button>
                </form>

                {error && (
                    <div role="alert" className="bg-red-50 text-red-600 p-4 rounded-xl text-center mb-6 font-medium border border-red-100">
                        {error}
                    </div>
                )}

                {order && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none">
                        <div className="border-t border-gray-100 pt-10">
                            <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start mb-10 gap-6 text-center sm:text-left">
                                <div>
                                    <p className="text-[10px] text-[#8d9388] font-extrabold uppercase tracking-[0.2em] mb-2">ID de Orden</p>
                                    <p className="font-mono text-xl md:text-2xl font-black text-[#526500]">{order.id}</p>
                                </div>
                                <div className="sm:text-right">
                                    <p className="text-[10px] text-[#8d9388] font-extrabold uppercase tracking-[0.2em] mb-2">Fecha de Compra</p>
                                    <p className="font-bold text-lg">{new Date(order.date).toLocaleDateString("es-AR", { timeZone: "America/Argentina/Buenos_Aires" })}</p>
                                </div>
                            </div>

                            {/* Status Steps */}
                            {currentStep === -1 ? (
                                <div className="bg-red-50 border-2 border-red-100 rounded-3xl p-8 text-center mb-12 animate-in zoom-in duration-500 motion-reduce:animate-none">
                                    <div aria-hidden="true" className="text-6xl mb-4">🚫</div>
                                    <h3 className="text-2xl font-black text-red-600 mb-2 uppercase tracking-tight">Pedido Cancelado</h3>
                                    <p className="text-red-500 font-medium">Esta orden ha sido cancelada. Si creés que es un error, por favor contactanos.</p>
                                </div>
                            ) : (
                                <div className="relative mb-14 px-2 sm:px-4">
                                    <div className="absolute top-[20px] left-0 w-full h-1 bg-[#deded4] rounded-full" />
                                    <div
                                        className="absolute top-[20px] left-0 h-1 bg-green-700 rounded-full transition-all duration-1000 ease-out motion-reduce:transition-none"
                                        style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                                    />

                                    <div className="relative flex justify-between">
                                        {[
                                            { label: 'Pendiente', icon: '📝', step: 1 },
                                            { label: 'Pagado', icon: '💳', step: 2 },
                                            { label: 'Enviado', icon: '🚚', step: 3 },
                                            { label: 'Entregado', icon: '✨', step: 4 }
                                        ].map((s) => (
                                            <div key={s.step} aria-current={currentStep === s.step ? "step" : undefined} className="flex flex-col items-center gap-3">
                                                <div aria-hidden="true" className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-lg md:text-xl z-10 transition-all duration-700 motion-reduce:transition-none ${currentStep >= s.step
                                                    ? 'bg-green-700 text-white shadow-xl shadow-green-700/30 scale-110'
                                                    : 'bg-white border-2 border-gray-100 text-[#8d9388]'
                                                    }`}>
                                                    {s.icon}
                                                </div>
                                                <p className={`text-[9px] md:text-[10px] font-black uppercase tracking-tighter sm:tracking-widest ${currentStep >= s.step ? 'text-green-800' : 'text-[#8d9388]'
                                                    }`}>
                                                    {s.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Items */}
                            <div className="rounded-2xl bg-[#f4f4ed] p-6 mb-8">
                                <h3 className="font-black text-lg mb-4">Productos</h3>
                                <div className="space-y-4">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm">
                                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#deded4] flex-shrink-0">
                                                {item.image && (
                                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                )}
                                            </div>
                                            <div className="flex-grow">
                                                <p className="font-bold text-[#11110f]">{item.name}</p>
                                                <p className="text-sm text-[#6d726a]">Cantidad: {item.quantity}</p>
                                            </div>
                                            <p className="font-black text-[#526500]">
                                                ${(item.price * item.quantity).toLocaleString('es-AR')}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-100">
                                    <span className="font-extrabold text-[#8d9388] uppercase text-[10px] tracking-widest">Total de la orden</span>
                                    <span className="text-2xl md:text-3xl font-black text-[#526500]">
                                        ${order.total.toLocaleString('es-AR')}
                                    </span>
                                </div>
                            </div>


                            <div className="flex flex-col gap-4 text-center">
                                <a
                                    href={`https://wa.me/5493541237972?text=Hola,%20quisiera%20saber%20el%20estado%20de%20mi%20pedido%20%23${order.id}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-700 text-white rounded-xl font-bold uppercase tracking-widest hover:bg-green-800 transition-colors shadow-lg shadow-green-500/30 mx-auto"
                                >
                                    <span aria-hidden="true" className="text-xl">📱</span>
                                    Consultar estado por WhatsApp
                                </a>
                                <Link href="/contacto" className="text-sm text-[#6d726a] hover:text-[#526500] underline">
                                    ¿Tenés algún otro problema? Contactanos
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
