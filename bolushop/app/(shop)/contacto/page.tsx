import Link from "next/link";
import { Mail, ChevronRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
    title: "Contacto",
    description: "Contactá a BoluShop por email mientras revisamos el catálogo.",
    path: "/contacto",
    keywords: ["contacto bolushop", "tienda online argentina contacto"],
});

export default function ContactoPage() {
    return (
        <main className="min-h-screen bg-[#f4f4ed]">
            <section className="bg-gradient-to-br from-[#11110f] to-[#302f28] text-white py-8 md:py-12 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <nav aria-label="Ruta de navegación" className="flex items-center gap-2 mb-4 text-xs text-gray-300">
                        <Link href="/" className="inline-flex min-h-11 items-center hover:text-white">Inicio</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span aria-current="page">Contacto</span>
                    </nav>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Contacto</h1>
                    <p className="text-sm md:text-base text-gray-300 max-w-2xl">
                        Para consultas, escribinos por email.
                    </p>
                </div>
            </section>

            <section className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16">
                <div className="rounded-[2rem] border border-[#deded4] bg-white p-8 md:p-10 shadow-card">
                    <div className="flex items-start gap-4">
                        <div className="rounded-3xl bg-[#11110f] p-4 text-white" aria-hidden="true">
                            <Mail size={28} />
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-[0.25em] text-[#6d726a] font-black mb-2">Email</p>
                            <a
                                href="mailto:23sarmiento@gmail.com"
                                className="inline-flex min-h-11 items-center text-lg md:text-xl font-black text-[#6f58d9] hover:underline break-all"
                            >
                                23sarmiento@gmail.com
                            </a>
                            <p className="mt-3 text-sm text-[#6d726a]">
                                Se abrirá tu aplicación de correo para que puedas redactar tu consulta.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
