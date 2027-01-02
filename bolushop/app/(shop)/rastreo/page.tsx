import TrackingPageClient from "./TrackingPageClient";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Seguí tu Pedido | BoluShop Argentina",
    description: "Consultá la información disponible sobre tu pedido en BoluShop ingresando el número de orden.",
};

export default function RastreoPage() {
    return (
        <>            <main className="min-h-screen bg-[#f4f4ed]">
                <section className="hero-mesh text-white py-12 md:py-16">
                    <div className="container-shop">
                        <nav aria-label="Ruta de navegación" className="flex items-center gap-2 mb-4 text-xs text-gray-300">
                            <Link href="/" className="inline-flex min-h-11 items-center hover:text-white">Inicio</Link>
                            <ChevronRight size={14} aria-hidden="true" />
                            <span aria-current="page">Rastreo</span>
                        </nav>
                        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Rastreo de Pedidos</h1>
                        <p className="text-sm md:text-base text-gray-300 max-w-2xl">
                            Consultá la información disponible sobre tu envío ingresando el número de pedido.
                        </p>
                    </div>
                </section>

                <section className="container-shop py-10 md:py-14">
                    <div className="rounded-[1.75rem] border border-[#deded4] bg-white p-5 shadow-sm md:p-8">
                        <h2 className="text-2xl font-semibold text-[#11110f] mb-6">Ingresá tu número de pedido</h2>
                        <TrackingPageClient />
                    </div>
                </section>
            </main>        </>
    );
}
