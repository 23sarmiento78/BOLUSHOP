"use client";

import { usePathname } from "next/navigation";
import CookieConsent from "./CookieConsent";

export default function ConditionalShopChrome() {
    const pathname = usePathname();
    const isAdmin = pathname?.startsWith("/admin");

    if (isAdmin) return null;

    return (
        <>
            <CookieConsent />
        </>
    );
}
