import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
    title: "Sobre Nosotros",
    description: "Información de BoluShop en revisión. Contacto por correo electrónico.",
    path: "/nosotros",
});

export default function NosotrosPage() {
    return (
        <main className="min-h-screen bg-[#f4f4ed]">
            <section className="bg-gradient-to-br from-[#11110f] to-[#302f28] text-white py-10 md:py-14 px-4 md:px-6">
                <div className="max-w-7xl mx-auto">
                    <nav aria-label="Ruta de navegación" className="flex items-center gap-2 mb-4 text-xs text-white/70">
                        <Link href="/" className="inline-flex min-h-11 items-center hover:text-white">Inicio</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span aria-current="page">Nosotros</span>
                    </nav>
                    <h1 className="text-3xl md:text-5xl font-black mb-3">Sobre nosotros</h1>
                    <p className="max-w-3xl text-sm md:text-base text-white/75">
                        La información de BoluShop está en revisión.
                    </p>
                </div>
            </section>

            <section className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-16">
                <div className="rounded-[2rem] border border-[#deded4] bg-white p-8 md:p-12 shadow-sm">
                    <h2 className="text-2xl font-black text-[#11110f]">Información en revisión</h2>
                    <p className="mt-4 text-[#6d726a] leading-relaxed">
                        Estamos verificando la información que publicamos. Esta página no confirma condiciones de venta, catálogo, envíos ni trayectoria comercial.
                    </p>
                    <p className="mt-4 text-[#6d726a] leading-relaxed">
                        Para realizar una consulta, escribinos por correo electrónico.
                    </p>
                    <Link href="mailto:23sarmiento@gmail.com" className="inline-flex mt-6 items-center justify-center rounded-xl bg-[#6f58d9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#d65a05] transition">
                        Contactar por email
                    </Link>
                </div>
            </section>
        </main>
    );
}
