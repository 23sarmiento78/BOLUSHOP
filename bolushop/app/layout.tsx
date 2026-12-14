import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import Script from "next/script";
import NextTopLoader from "nextjs-toploader";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getSettings } from "@/lib/db";
import ConditionalShopChrome from "@/components/shop/ConditionalShopChrome";
import JsonLd from "@/components/shop/JsonLd";
import AttributionCapture from "@/components/shop/AttributionCapture";
import {
    buildWebSiteJsonLd,
    buildOrganizationJsonLd,
    buildOnlineStoreJsonLd,
    SITE_URL,
} from "@/lib/seo";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-jakarta",
});

export async function generateMetadata(): Promise<Metadata> {
    const settings = await getSettings();
    const metadata: Metadata = {
        metadataBase: new URL(SITE_URL),
        title: {
            default: `${settings.siteName} | Catálogo en revisión`,
            template: `%s | ${settings.siteName}`,
        },
        description:
            "Estamos revisando disponibilidad e información del catálogo de BoluShop. Consultá por contacto las condiciones actuales.",
        keywords: ["BoluShop", "contacto BoluShop", "catálogo BoluShop"],
        authors: [{ name: settings.siteName, url: SITE_URL }],
        creator: settings.siteName,
        publisher: settings.siteName,
        robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
        alternates: { canonical: SITE_URL },
        openGraph: {
            type: "website",
            locale: "es_AR",
            url: SITE_URL,
            title: `${settings.siteName} | Catálogo en revisión`,
            description: "Estamos revisando disponibilidad e información del catálogo. Consultá por contacto las condiciones actuales.",
            siteName: settings.siteName,
            images: [{ url: "/icon.png", width: 512, height: 512, alt: settings.siteName }],
        },
        twitter: {
            card: "summary",
            title: `${settings.siteName} | Catálogo en revisión`,
            description: "Estamos revisando disponibilidad e información del catálogo. Consultá por contacto las condiciones actuales.",
            images: ["/icon.png"],
        },
        verification: {
            google: "S8huFZQ1-Dj4hDM8duVC_mHJJCZscBb2wk-1SKhNqNw",
        },
        icons: {
            icon: "/icon.png",
            shortcut: "/favicon.ico",
            apple: "/icon.png",
        },
    };

    return metadata;
}

export function generateViewport(): Viewport {
    return {
        width: "device-width",
        initialScale: 1,
        themeColor: "#faf9f7",
    };
}

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const settings = await getSettings();

    const structuredData = [
        buildWebSiteJsonLd(),
        buildOrganizationJsonLd(settings),
        buildOnlineStoreJsonLd(settings),
    ];

    return (
        <html lang="es-AR">
            <head>
                <link rel="preconnect" href="https://www.mercadopago.com" />
                <link rel="preconnect" href="https://www.mercadolibre.com" />
            </head>
            <body className={`${jakarta.variable} antialiased flex flex-col min-h-screen`}>
                <JsonLd data={structuredData} />
                <AttributionCapture />
                <NextTopLoader color="#ff6b35" showSpinner={false} shadow="0 0 10px #ff6b35,0 0 5px #ff6b35" />
                <main className="flex-grow min-w-0">{children}</main>
                <ConditionalShopChrome />
                <Toaster position="top-center" richColors />
                <Analytics />
                <SpeedInsights />
                <Script
                    src="https://www.mercadopago.com/v2/security.js"
                    strategy="lazyOnload"
                    {...({ view: "checkout" } as Record<string, string>)}
                />
            </body>
        </html>
    );
}
