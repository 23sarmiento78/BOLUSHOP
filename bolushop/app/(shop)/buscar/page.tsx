import { searchProducts } from "@/app/actions/shop";
import ProductCard from "@/components/shop/ProductCard";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

export const metadata = buildPageMetadata({
    title: "Buscar productos",
    description: "El catálogo de BoluShop está en revisión. Consultá por email sobre disponibilidad y condiciones actuales.",
    path: "/buscar",
    noIndex: true,
});

interface Props {
    searchParams: Promise<{ q?: string }>;
}

export default async function BuscarPage({ searchParams }: Props) {
    const params = await searchParams;
    const query = (params.q || "").trim();
    const results = query ? await searchProducts(query) : [];

    return (
        <main className="min-h-screen bg-[#f4f4ed] py-12 md:py-16">
            <div className="container-shop">
                <div className="mb-10 max-w-3xl">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="h-px w-10 bg-[#c8f31d]" />
                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#526500]">Catálogo</span>
                    </div>
                    <h1 className="text-3xl font-semibold tracking-tight text-[#11110f] md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
                        {query ? <>Resultados para <span className="text-[#526500]">“{query}”</span></> : "Buscar productos"}
                    </h1>
                    <p className="mt-4 text-sm leading-relaxed text-[#6d726a] md:text-base">
                        {query ? `${results.length} resultado${results.length === 1 ? "" : "s"} encontrado${results.length === 1 ? "" : "s"}.` : "Buscá por nombre, categoría o tipo de producto."}
                    </p>
                </div>

                <form action="/buscar" method="get" role="search" aria-label="Buscar en el catálogo" className="mb-10 flex max-w-2xl items-end gap-3">
                    <div className="min-w-0 flex-1">
                        <label htmlFor="q" className="mb-2 block text-sm font-semibold text-[#11110f]">Buscar productos</label>
                        <input id="q" name="q" type="search" defaultValue={query} className="w-full rounded-xl border border-[#deded4] bg-white px-4 py-3 text-[#11110f] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]" />
                    </div>
                    <button type="submit" className="btn btn-primary shrink-0" aria-label="Buscar">
                        <Search size={16} aria-hidden="true" /> Buscar
                    </button>
                </form>

                {results.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
                        {results.map((product) => <ProductCard key={product.id} product={product} />)}
                    </div>
                ) : (
                    <div className="rounded-[2rem] border border-dashed border-[#deded4] bg-white px-6 py-16 text-center shadow-sm md:px-12">
                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff0ea] text-[#526500]"><Search size={24} aria-hidden="true" /></div>
                        <h2 className="text-2xl font-semibold text-[#11110f]" style={{ fontFamily: "var(--font-display)" }}>
                            {query ? "No encontramos ese producto" : "¿Qué estás buscando?"}
                        </h2>
                        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#6d726a]">
                            {query ? `No hay productos que coincidan con “${query}”. Probá con otros términos o explorá el catálogo.` : "Escribí una búsqueda desde el encabezado para encontrar productos rápidamente."}
                        </p>
                        <Link href="/productos" className="btn btn-primary mt-8">
                            Ver catálogo <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                    </div>
                )}
            </div>
        </main>
    );
}
