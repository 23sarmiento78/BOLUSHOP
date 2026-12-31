import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
    title: "Estado del pago",
    description: "Consultá el estado del pago de tu compra en BoluShop con tu medio de pago antes de volver a intentarlo.",
    path: "/rechazado",
    noIndex: true,
});

export default function RechazadoLayout({ children }: { children: React.ReactNode }) {
    return children;
}
