import type { Category } from "./types";

const CATEGORY_PARAGRAPHS: Record<string, string[]> = {
    hogar: [
        "Encontrá accesorios, decoración y soluciones prácticas para cada ambiente de tu casa. Desde la cocina hasta el living, seleccionamos productos que combinan diseño, funcionalidad y precio accesible.",
        "Consultá cada ficha para ver las características del producto y la información vigente sobre la compra.",
    ],
    organizacion: [
        "Organizá tu espacio con cajoneras, organizadores y soluciones inteligentes que maximizan cada metro cuadrado. Ideal para placards, cocina, baño y escritorio.",
        "Revisá la ficha de cada producto para conocer sus características y la información disponible.",
    ],
    oficina: [
        "Equipá tu home office o espacio de trabajo con productos que mejoran tu productividad y comodidad. Soportes, organizadores y accesorios pensados para el día a día.",
        "Consultá la ficha de cada producto para conocer sus detalles y la información vigente sobre la compra.",
    ],
    bano: [
        "Transformá tu baño en un espacio más funcional y agradable con accesorios, organizadores y detalles de calidad a precios accesibles.",
        "Consultá la ficha de cada producto y la información vigente disponible antes de comprar.",
    ],
    limpieza: [
        "Productos de limpieza y organización que hacen más fácil el mantenimiento diario de tu hogar. Soluciones prácticas, duraderas y con excelente relación precio-calidad.",
        "Consultá la información vigente sobre compra, envíos y devoluciones antes de realizar un pedido.",
    ],
    varios: [
        "Descubrí productos únicos y originales que no encajan en una sola categoría pero que merecen un lugar en tu hogar o en tu lista de regalos.",
        "Explorá los productos de esta categoría y consultá sus detalles en cada ficha.",
    ],
    telefonos: [
        "Accesorios y complementos para tu celular: fundas, soportes, cargadores y más. Productos seleccionados con la calidad que esperás de BoluShop.",
        "Consultá los detalles de cada producto y la información vigente sobre la compra.",
    ],
};

export function getCategoryMetaDescription(category: Category, productCount: number): string {
    const base = category.seoDescription ||
        `Explorá la categoría ${category.name} en BoluShop. ${productCount} productos listados; consultá sus detalles en cada ficha.`;
    const withDesc = category.description?.trim()
        ? `${base} ${category.description.trim()}`
        : base;
    return withDesc.replace(/\s+/g, " ").trim().slice(0, 160);
}

export function getCategoryTitle(category: Category): string {
    return category.seoTitle || `${category.name} — Comprar online en Argentina`;
}

export function getCategoryLongContent(category: Category, productCount: number): string[] {
    if (category.seoContent?.trim()) {
        return category.seoContent
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean);
    }

    const intro = category.description?.trim()
        ? [category.description.trim()]
        : [];

    const specific = CATEGORY_PARAGRAPHS[category.slug.toLowerCase()] || [
        `Explorá la categoría ${category.name.toLowerCase()} en BoluShop. Se muestran ${productCount} productos; consultá sus características en cada ficha.`,
        "Consultá cada ficha para conocer los detalles del producto y revisá la información vigente sobre compra, envío y devoluciones.",
    ];

    return [...intro, ...specific];
}
