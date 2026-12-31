"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ProductSorter() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const requestedSort = searchParams.get("sort");
    const currentSort = requestedSort === "price_asc" || requestedSort === "price_desc" || requestedSort === "newest"
        ? requestedSort
        : "newest";

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("sort", e.target.value);
        router.push(`?${params.toString()}`);
    };

    return (
        <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2 shadow-sm border border-gray-100">
            <label htmlFor="product-sort" className="text-sm font-bold text-gray-500">Ordenar por:</label>
            <select
                id="product-sort"
                value={currentSort}
                onChange={handleSortChange}
                className="bg-transparent font-bold text-gray-900 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500] cursor-pointer text-sm min-h-11"
            >
                <option value="newest">Más Recientes</option>
                <option value="price_asc">Menor Precio</option>
                <option value="price_desc">Mayor Precio</option>
            </select>
        </div>
    );
}
