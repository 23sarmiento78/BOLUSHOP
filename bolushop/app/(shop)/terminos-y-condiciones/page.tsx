import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
    title: "Términos y Condiciones",
    description: "La información comercial y las condiciones de BoluShop están en revisión. Consultá por email antes de tomar una decisión de compra.",
    path: "/terminos-y-condiciones",
});

export default function TerminosPage() {
    return (
        <>            <main className="min-h-screen bg-white pt-32 pb-24">
                <div className="container mx-auto px-6">
                    <nav aria-label="Ruta de navegación" className="mb-8 flex items-center gap-2 text-xs text-gray-500">
                        <Link href="/" className="hover:text-gray-900">Inicio</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span aria-current="page">Términos y Condiciones</span>
                    </nav>
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-12 tracking-tighter">Términos y Condiciones</h1>

                        <p className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
                            Esta información está en revisión y todavía no contiene condiciones comerciales confirmadas. Consultá por email antes de tomar una decisión de compra.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="md:col-span-2 space-y-12 text-gray-600 leading-relaxed">
                                <section>
                                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">1. Identidad del comercio</h2>
                                    <p>La información sobre la operación comercial de BoluShop está en revisión. No se publican aquí datos confirmados sobre la entidad operadora ni el modelo de abastecimiento.</p>
                                </section>

                                <section>
                                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">2. Productos y proveedores</h2>
                                    <p>La información sobre productos y proveedores está en revisión. No se confirman en esta página un modelo de abastecimiento, proveedores asociados ni condiciones de despacho.</p>
                                </section>

                                <section>
                                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">3. Envíos y Logística</h2>
                                    <p>La cobertura, los medios y los plazos de entrega no están confirmados en esta página y se encuentran en revisión.</p>
                                </section>

                                <section>
                                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">4. Devoluciones y garantías</h2>
                                    <p>Las condiciones de devoluciones y garantías están en revisión. La página de <Link href="/garantias" className="text-[#6f58d9] hover:underline">Garantías y Devoluciones</Link> también indica que todavía no hay condiciones confirmadas.</p>
                                </section>

                                <section>
                                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">5. Propiedad Intelectual</h2>
                                    <p>La información sobre titularidad y licencias de contenido está pendiente de revisión. No se establece aquí una afirmación sobre la titularidad de cada elemento.</p>
                                </section>

                                <section>
                                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-4">6. Modificaciones</h2>
                                    <p>Esta página será actualizada cuando se confirmen sus condiciones. Consultá esta página antes de confiar en información que pueda haber cambiado.</p>
                                </section>
                            </div>

                            <div className="bg-gray-50 p-8 rounded-3xl h-fit border border-gray-100">
                                <p className="font-bold text-gray-900 mb-4">¿Tenés dudas?</p>
                                <p className="text-sm text-gray-500 mb-6 font-medium">Podés enviar una consulta desde la página de contacto.</p>
                                <Link href="/contacto" className="block text-center py-4 bg-black text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all motion-reduce:transition-none motion-reduce:hover:scale-100">Contactanos</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>        </>
    );
}
