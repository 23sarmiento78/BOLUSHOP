import { getAllCollections } from "@/lib/db";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
    title: "Colecciones | BoluShop",
    description: "Consultá la información disponible sobre las colecciones de BoluShop. El catálogo y las condiciones comerciales están en revisión.",
    path: "/ofertas",
});

export const dynamic = "force-dynamic";

const gradients = [
    "from-[#11110f] to-[#302f28]",
    "from-[#4a1b0c] to-[#993c1d]",
    "from-[#173404] to-[#3b6d11]",
    "from-[#26215c] to-[#534ab7]",
];

export default async function OfertasPage() {
    const collections = await getAllCollections();

    return (
        <main className="min-h-screen bg-[#f4f4ed]">
            <section className="hero-mesh text-white py-16 md:py-20">
                <div className="container-shop">
                    <nav aria-label="Ruta de navegación" className="flex items-center gap-2 mb-4 text-xs text-white/70">
                        <Link href="/" className="hover:text-white">Inicio</Link>
                        <ChevronRight size={14} aria-hidden="true" />
                        <span aria-current="page">Ofertas y descuentos</span>
                    </nav>
                    <h1 className="text-4xl font-semibold tracking-tight md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>Ofertas y descuentos</h1>
                    <p className="max-w-3xl text-sm md:text-base text-white/80">
                        Consultá la información disponible de cada colección. Las condiciones comerciales están en revisión.
                    </p>
                </div>
            </section>

            <section className="container-shop py-12 md:py-16">
                {collections.length === 0 ? (
                    <div className="text-center py-16 rounded-[1.5rem] bg-white border border-[#deded4]">
                        <p className="text-[#6d726a] font-medium">No hay colecciones para mostrar en este momento.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {collections.map((coll, index) => (
                            <Link key={coll.id} href={`/oferta/${coll.slug}`} className="group">
                                <article className="h-full rounded-[1.75rem] overflow-hidden border border-[#deded4] bg-white shadow-sm transition hover:shadow-lg">
                                    <div className="flex h-full flex-col">
                                        <div
                                            className={`min-h-[220px] p-8 flex flex-col justify-end gap-4 bg-gradient-to-br ${gradients[index % gradients.length]}`}
                                        >
                                            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-white font-semibold">
                                                {coll.discountType && coll.discountType !== "none"
                                                    ? coll.discountType === "percentage"
                                                        ? `${coll.discountValue}% OFF`
                                                        : `$${coll.discountValue} OFF`
                                                    : "Oferta"}
                                            </span>
                                            <div>
                                                <h2 className="text-2xl font-semibold leading-tight text-white md:text-3xl" style={{ fontFamily: "var(--font-display)" }}>
                                                    {coll.name}
                                                </h2>
                                                <p
                                                    className="text-sm text-white/80 leading-relaxed max-w-full overflow-hidden"
                                                    style={{
                                                        display: "-webkit-box",
                                                        WebkitLineClamp: 3,
                                                        WebkitBoxOrient: "vertical",
                                                    }}
                                                >
                                                    {coll.description || "Información de esta colección en revisión."}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="bg-white px-6 py-5 border-t border-[#e5e6dd] flex items-center justify-between gap-4">
                                            <span className="text-xs text-[#6d726a] flex items-center gap-2">
                                                <span className="inline-flex h-2 w-2 rounded-full bg-[#11110f]" />
                                                {(coll.productIds || []).length} productos
                                            </span>
                                            <span className="text-xs font-bold text-[#6f58d9]">Ver oferta →</span>
                                        </div>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
