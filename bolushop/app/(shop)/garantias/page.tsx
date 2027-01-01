import Link from "next/link";
import { ChevronRight, Mail } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
    title: "Garantías y Devoluciones",
    description:
        "Información sobre garantías, reembolsos y devoluciones. Las condiciones de BoluShop están en revisión; consultá por email.",
    path: "/garantias",
});

export default function GarantiasPage() {
    return (
        <main className="min-h-screen bg-[#f4f4ed]">
            <section className="hero-mesh text-white py-10 md:py-14">
                <div className="container-shop">
                    <nav aria-label="Ruta de navegación" className="flex items-center gap-2 mb-6 text-xs text-white/60">
                        <Link href="/" className="hover:text-white transition-colors motion-reduce:transition-none">Inicio</Link>
                        <ChevronRight size={12} className="text-white/30" aria-hidden="true" />
                        <span className="text-white/90" aria-current="page">Garantías y devoluciones</span>
                    </nav>
                    <h1
                        className="text-3xl md:text-5xl font-semibold leading-tight mb-4"
                        style={{ fontFamily: "var(--font-display)" }}
                    >
                        Garantías y devoluciones
                    </h1>
                    <p className="text-base md:text-lg text-white/75 max-w-2xl leading-relaxed">
                        Estamos revisando la información sobre garantías, reembolsos y devoluciones para publicar condiciones confirmadas.
                    </p>
                </div>
            </section>

            <section className="container-shop py-12 md:py-16">
                <div className="card mx-auto max-w-2xl p-6 md:p-8">
                    <h2 className="text-lg font-semibold text-[#11110f] mb-3" style={{ fontFamily: "var(--font-display)" }}>
                        ¿Tenés una consulta?
                    </h2>
                    <p className="text-sm text-[#6d726a] leading-relaxed">
                        Las condiciones publicadas anteriormente no están verificadas en este momento. Para consultar la información vigente, escribinos por email.
                    </p>
                    <Link href="/contacto" className="btn btn-primary inline-flex min-h-11 items-center gap-2 mt-5">
                        <Mail size={16} aria-hidden="true" />
                        Ver contacto
                    </Link>
                </div>
            </section>
        </main>
    );
}
