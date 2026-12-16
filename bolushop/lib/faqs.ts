export interface FaqItem {
    question: string;
    answer: string;
}

/** Información de ayuda neutral mientras se revisan el catálogo y sus condiciones. */
export const SHOP_FAQ: FaqItem[] = [
    {
        question: "¿Qué productos están disponibles?",
        answer:
            "El catálogo está en revisión. Para consultar la información vigente, escribinos desde la página de contacto.",
    },
    {
        question: "¿Cuáles son las condiciones de envío?",
        answer:
            "La cobertura, la logística y los plazos están en revisión. Consultanos por los detalles actuales antes de avanzar.",
    },
    {
        question: "¿Qué condiciones de garantía y devolución aplican?",
        answer:
            "Las condiciones de garantía y devolución están en revisión. Escribinos para consultar la información vigente.",
    },
    {
        question: "¿Cómo puedo hacer una consulta?",
        answer:
            "Podés escribirnos desde la página de contacto de BoluShop.",
    },
];

/** Alias usado en landings y categorías */
export const COMMON_FAQ: FaqItem[] = SHOP_FAQ;
