import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
    title: "Política de Privacidad",
    description: "Información de privacidad de BoluShop en revisión. Para consultas, contactanos por correo electrónico.",
    path: "/politica-de-privacidad",
});

export default function PrivacidadPage() {
    return (
        <>            <main className="min-h-screen bg-gray-50 pt-32 pb-24">
                <div className="container mx-auto px-6">
                    <nav aria-label="Ruta de navegación" className="mb-8 flex items-center gap-2 text-xs text-gray-500">
                        <Link href="/" className="hover:text-gray-900">Inicio</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span aria-current="page">Política de Privacidad</span>
                    </nav>
                    <div className="max-w-3xl mx-auto bg-white p-12 md:p-20 rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-100">
                        <h1 className="text-4xl font-black text-gray-900 mb-8 tracking-tight">Política de Privacidad</h1>
                        <div className="prose prose-gray max-w-none space-y-6 text-gray-600">
                            <p>La información de esta página está en revisión y aún no describe de forma confirmada las prácticas de privacidad de BoluShop. No uses esta página como confirmación de qué datos se recopilan, cómo se utilizan o con quién se comparten.</p>
                            <p>Para consultas sobre privacidad, escribinos a <a className="underline" href="mailto:23sarmiento@gmail.com">23sarmiento@gmail.com</a>.</p>
                        </div>
                    </div>
                </div>
            </main>        </>
    );
}
