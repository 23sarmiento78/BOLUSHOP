"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";

export default function PromoBanner() {
    const [hidden, setHidden] = useState(false);

    if (hidden) return null;

    return (
        <div className="new-promo-bar">
            <div className="container-shop new-promo-inner">
                <span className="new-promo-dot" aria-hidden="true" />
                <span className="new-promo-message">El catálogo y sus condiciones están en revisión</span>
                <Link href="/ofertas" className="new-promo-link">Ver ofertas <ArrowUpRight size={14} aria-hidden="true" /></Link>
                <button type="button" onClick={() => setHidden(true)} aria-label="Cerrar anuncio" className="new-promo-close min-h-11 min-w-11 justify-center"><X size={15} aria-hidden="true" /></button>
            </div>
        </div>
    );
}
