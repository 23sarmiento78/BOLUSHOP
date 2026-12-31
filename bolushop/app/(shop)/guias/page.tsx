import Link from "next/link";
import { BookOpen, ShoppingBag, ArrowRight, ChevronRight } from "lucide-react";
import { buildPageMetadata, buildFaqJsonLd } from "@/lib/seo";
import { SHOP_FAQ } from "@/lib/faqs";
import FaqSection from "@/components/shop/FaqSection";
import JsonLd from "@/components/shop/JsonLd";

export const metadata = buildPageMetadata({
    title: "Ayuda y preguntas frecuentes",
    description:
        "Información de ayuda de BoluShop. El catálogo y sus condiciones están en revisión; consultá por los canales de contacto.",
    path: "/guias",
});

export default function GuiasPage() {
    return (
        <>
            <JsonLd data={buildFaqJsonLd(SHOP_FAQ)} />
            <main className="min-h-screen bg-[#f4f4ed]">
                <section className="hero-mesh text-white py-10 md:py-14">
                    <div className="container-shop text-center">
                        <nav aria-label="Ruta de navegación" className="mb-6 flex items-center justify-center gap-2 text-xs text-white/60">
                            <Link href="/" className="hover:text-white transition-colors motion-reduce:transition-none">Inicio</Link>
                            <ChevronRight size={12} className="text-white/30" aria-hidden="true" />
                            <span aria-current="page" className="text-white/90">Ayuda y preguntas frecuentes</span>
                        </nav>
                        <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <BookOpen size={28} aria-hidden="true" />
                        </div>
                        <h1
                            className="text-3xl md:text-5xl font-semibold leading-tight mb-4"
                            style={{ fontFamily: "var(--font-display)" }}
                        >
                            Ayuda y preguntas frecuentes
                        </h1>
                        <p className="text-base md:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
                            El catálogo y sus condiciones están en revisión. Escribinos para consultar la información vigente.
                        </p>
                    </div>
                </section>

                <section className="container-shop py-12 md:py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                        <div className="card p-6 md:p-8">
                            <div className="w-12 h-12 bg-[#fff4ee] rounded-xl flex items-center justify-center mb-5">
                                <ShoppingBag size={22} className="text-[#526500]" aria-hidden="true" />
                            </div>
                            <h2 className="text-xl font-semibold text-[#11110f] mb-4" style={{ fontFamily: "var(--font-display)" }}>
                                Antes de comprar
                            </h2>
                            <ol className="space-y-3 text-sm text-[#6d726a] leading-relaxed">
                                <li>El catálogo y sus condiciones están en revisión.</li>
                                <li>Consultá la información vigente antes de avanzar.</li>
                                <li>Para confirmar disponibilidad o condiciones, escribinos desde Contacto.</li>
                            </ol>
                            <Link href="/productos" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#526500] hover:gap-3 transition-all">
                                Ir a la tienda <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                        </div>

                        <div className="card p-6 md:p-8">
                            <h2 className="text-xl font-semibold text-[#11110f] mb-4" style={{ fontFamily: "var(--font-display)" }}>
                                Envíos en Argentina
                            </h2>
                            <div className="space-y-4 text-sm text-[#6d726a] leading-relaxed">
                                <p>
                                    La cobertura, la logística y los plazos de envío están en revisión junto con el catálogo.
                                    Escribinos para consultar las condiciones vigentes antes de avanzar.
                                </p>
                            </div>
                            <Link href="/garantias" className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#526500] hover:gap-3 transition-all">
                                Ver garantías y devoluciones <ArrowRight size={14} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    <FaqSection faqs={SHOP_FAQ} />

                    <div className="text-center mt-10">
                        <Link href="/contacto" className="btn btn-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]">
                            ¿Tenés otra consulta? Escribinos
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}
