import { getAllProducts, getAllCategories } from "@/lib/db";
import ProductCard from "@/components/shop/ProductCard";
import ProductSorter from "@/components/shop/ProductSorter";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { categoryPath, resolveCategorySlug } from "@/lib/category-utils";
import type { Metadata } from "next";

interface Props {
    searchParams: Promise<{
        categoria?: string;
        coleccion?: string;
        seccion?: string;
        sort?: string;
        price?: string;
    }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
    const { coleccion } = await searchParams;

    if (coleccion) {
        return buildPageMetadata({
            title: "Catálogo en revisión",
            description: "El catálogo y las condiciones comerciales de BoluShop están en revisión. Consultá la información vigente por los canales de contacto.",
            path: "/productos",
        });
    }

    return buildPageMetadata({
        title: "Catálogo en revisión",
        description: "El catálogo y las condiciones comerciales de BoluShop están en revisión. Consultá la información vigente por los canales de contacto.",
        path: "/productos",
    });
}

export default async function ProductosPage({ searchParams }: Props) {
    const allProducts = await getAllProducts();
    const dbCategories = await getAllCategories();
    const { categoria, coleccion, seccion, sort, price } = await searchParams;

    const activeProducts = allProducts.filter(product => product.isActive !== false);
    let filteredProducts = [...activeProducts];

    if (seccion === 'mercado-libre') {
        filteredProducts = filteredProducts.filter(product => product.isMlReferral);
    } else {
        filteredProducts = filteredProducts.filter(product => !product.isMlReferral);
    }

    let activeCollectionName = "";

    if (categoria) {
        filteredProducts = filteredProducts.filter(product => product.category.toLowerCase() === categoria.toLowerCase());
        activeCollectionName = categoria;
    } else if (coleccion) {
        const collections = await (await import("@/lib/db")).getAllCollections();
        const foundCollection = collections.find(collection => collection.id === coleccion || collection.slug === coleccion);

        if (foundCollection) {
            activeCollectionName = foundCollection.name;
            const collectionIds = foundCollection.productIds || [];
            filteredProducts = filteredProducts.filter(product =>
                collectionIds.includes(product.id) ||
                (product.collections && (product.collections.includes(foundCollection.id) || product.collections.includes(foundCollection.slug)))
            );
        } else {
            filteredProducts = filteredProducts.filter(product => product.collections?.includes(coleccion || ""));
        }
    }

    if (price) {
        switch (price) {
            case 'under_50000':
                filteredProducts = filteredProducts.filter(product => product.price <= 50000);
                break;
            case '50000_100000':
                filteredProducts = filteredProducts.filter(product => product.price > 50000 && product.price <= 100000);
                break;
            case 'over_100000':
                filteredProducts = filteredProducts.filter(product => product.price > 100000);
                break;
        }
    }

    if (sort) {
        filteredProducts = [...filteredProducts].sort((a, b) => {
            switch (sort) {
                case 'price_asc':
                    return a.price - b.price;
                case 'price_desc':
                    return b.price - a.price;
                case 'newest':
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                default:
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
        });
    } else {
        filteredProducts = [...filteredProducts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    const visibleProducts = seccion === 'mercado-libre'
        ? activeProducts.filter(product => product.isMlReferral)
        : activeProducts.filter(product => !product.isMlReferral);

    const categories = Array.from(new Set(visibleProducts.map(product => product.category))).sort();
    const hasMlProducts = activeProducts.some(product => product.isMlReferral);

    const displayTitle = seccion === 'mercado-libre'
        ? 'Imperdibles Mercado Libre'
        : (activeCollectionName ? `Colección ${activeCollectionName}` : 'Nuestra Tienda');

    const displaySubtitle = 'El catálogo y las condiciones comerciales están en revisión. Consultá la información vigente por los canales de contacto.';

    const buildProductLink = (params: Partial<{ seccion: string; coleccion: string; price: string; sort: string }>) => {
        const queryParams = new URLSearchParams();
        if (params.seccion) queryParams.set('seccion', params.seccion);
        if (params.coleccion) queryParams.set('coleccion', params.coleccion);
        if (params.price) queryParams.set('price', params.price);
        if (params.sort) queryParams.set('sort', params.sort);
        return `/productos${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    };

    const getCategoryHref = (categoryName: string) =>
        categoryPath(resolveCategorySlug(categoryName, dbCategories));

    return (
        <>            <main className="min-h-screen bg-[#f4f4ed]">
                <section className="hero-mesh text-white py-16 md:py-20">
                    <div className="container-shop">
                        <div className="max-w-3xl">
                            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-white/80 font-bold mb-5">
                                {seccion === 'mercado-libre' ? 'Mercado Libre' : 'Catálogo'}
                            </span>
                            <h1 className="text-4xl md:text-5xl font-semibold leading-tight mb-5" style={{ fontFamily: "var(--font-display)" }}>{displayTitle}</h1>
                            <p className="max-w-3xl text-base md:text-lg text-white/80 leading-relaxed">{displaySubtitle}</p>
                        </div>
                    </div>
                </section>

                <section className="container-shop py-10 md:py-14">
                    <div className="flex flex-col lg:flex-row gap-6 lg:items-center justify-between mb-6">
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href={buildProductLink({ sort, price })}
                                aria-current={!seccion && !coleccion ? "page" : undefined}
                                className={`rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.35em] transition ${!seccion && !coleccion ? 'bg-white text-[#11110f]' : 'bg-[#eef0e8] text-[#6d726a] hover:bg-white'}`}
                            >
                                Tienda Local
                            </Link>
                            {hasMlProducts && (
                                <Link
                                    href={buildProductLink({ seccion: 'mercado-libre', sort, price })}
                                    aria-current={seccion === 'mercado-libre' ? "page" : undefined}
                                    className={`rounded-full px-5 py-3 text-xs font-black uppercase tracking-[0.35em] transition ${seccion === 'mercado-libre' ? 'bg-[#3483FA] text-white' : 'bg-[#eef0e8] text-[#6d726a] hover:bg-white'}`}
                                >
                                    Imperdibles ML
                                </Link>
                            )}
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-xs font-bold uppercase tracking-[0.25em] text-[#6d726a]">Ordenar por</div>
                            <ProductSorter />
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mb-6">
                        <Link
                            href={buildProductLink({ seccion, sort, price })}
                            aria-current={!coleccion ? "page" : undefined}
                            className={`inline-flex rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] transition ${!coleccion ? 'bg-[#11110f] text-white border-[#11110f]' : 'bg-white text-[#6d726a] border-[#deded4] hover:border-[#11110f]'}`}
                        >
                            Todos
                        </Link>
                        {categories.map(category => (
                            <Link
                                key={category}
                                href={getCategoryHref(category)}
                                className="inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] transition bg-white text-[#6d726a] border-[#deded4] hover:border-[#11110f]"
                            >
                                {category}
                            </Link>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
                        <aside className="space-y-5">
                            <div className="rounded-[1.5rem] bg-white border border-[#deded4] p-5 shadow-sm">
                                <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#11110f] mb-4">Precio</h2>
                                <div className="space-y-3 text-sm text-[#6d726a]">
                                    <Link
                                        href={buildProductLink({ seccion, sort, price: 'under_50000' })}
                                        aria-current={price === 'under_50000' ? "page" : undefined}
                                        className={`flex items-center gap-3 rounded-full px-4 py-3 transition ${price === 'under_50000' ? 'bg-[#11110f] text-white' : 'bg-[#eef0e8] text-[#6d726a] hover:bg-white'}`}
                                    >
                                        <span>Hasta $50.000</span>
                                    </Link>
                                    <Link
                                        href={buildProductLink({ seccion, sort, price: '50000_100000' })}
                                        aria-current={price === '50000_100000' ? "page" : undefined}
                                        className={`flex items-center gap-3 rounded-full px-4 py-3 transition ${price === '50000_100000' ? 'bg-[#11110f] text-white' : 'bg-[#eef0e8] text-[#6d726a] hover:bg-white'}`}
                                    >
                                        <span>$50k – $100k</span>
                                    </Link>
                                    <Link
                                        href={buildProductLink({ seccion, sort, price: 'over_100000' })}
                                        aria-current={price === 'over_100000' ? "page" : undefined}
                                        className={`flex items-center gap-3 rounded-full px-4 py-3 transition ${price === 'over_100000' ? 'bg-[#11110f] text-white' : 'bg-[#eef0e8] text-[#6d726a] hover:bg-white'}`}
                                    >
                                        <span>Más de $100k</span>
                                    </Link>
                                </div>
                            </div>

                            <div className="rounded-[1.5rem] bg-white border border-[#deded4] p-5 shadow-sm">
                                <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#11110f] mb-4">Categoría</h2>
                                <div className="space-y-2 text-sm text-[#6d726a]">
                                    {categories.map(category => (
                                        <Link
                                            key={category}
                                            href={getCategoryHref(category)}
                                            className="flex items-center gap-3 rounded-full px-4 py-3 transition bg-[#eef0e8] text-[#6d726a] hover:bg-white"
                                        >
                                            <span>{category}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-[1.5rem] bg-white border border-[#deded4] p-5 shadow-sm">
                                <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-[#11110f] mb-4">Envío</h2>
                                <p className="text-sm text-[#6d726a]">El costo final de envío se calcula en el checkout según tu provincia y ciudad.</p>
                            </div>
                        </aside>

                        <div>
                            <div className="mb-6 flex flex-wrap gap-3">
                                {seccion === 'mercado-libre' && (
                                    <span className="inline-flex items-center rounded-full bg-[#f1efff] border border-[#bca7ff] px-3 py-2 text-[10px] font-semibold text-[#5d48c7]">
                                        Imperdibles ML
                                    </span>
                                )}
                                {(coleccion || seccion === 'mercado-libre') && (
                                    <Link href="/productos" className="inline-flex items-center rounded-full bg-[#11110f] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-white">
                                        Limpiar filtros
                                    </Link>
                                )}
                            </div>

                            {filteredProducts.length > 0 ? (
                                <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
                                    {filteredProducts.map(product => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-[1.75rem] border border-dashed border-[#deded4] bg-white p-10 text-center shadow-sm">
                                    <div className="text-6xl mb-6" aria-hidden="true">🔍</div>
                                    <h2 className="text-2xl font-semibold text-[#11110f] mb-4" style={{ fontFamily: "var(--font-display)" }}>No encontramos productos</h2>
                                    <p className="text-[#6d726a] mb-8">Intentá con otra categoría o restablecé los filtros para ver nuestra selección completa.</p>
                                    <Link href="/productos" className="inline-flex items-center justify-center rounded-3xl bg-[#11110f] px-8 py-4 text-white text-sm font-black uppercase tracking-[0.35em] hover:bg-[#0b1938]">
                                        Ver todo el catálogo
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </main>        </>
    );
}
