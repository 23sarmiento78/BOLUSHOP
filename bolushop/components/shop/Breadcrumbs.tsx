import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "./JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface Props {
    items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: Props) {
    const jsonLdItems = items.map((item, index) => ({
        name: item.label,
        path: item.href || (index === items.length - 1 ? "" : "/"),
    }));

    return (
        <>
            <JsonLd data={buildBreadcrumbJsonLd(jsonLdItems.filter((i) => i.path))} />
            <nav aria-label="Ruta de navegación" className="flex items-center gap-1.5 text-xs text-white/60">
                {items.map((item, index) => (
                    <span key={index} className="flex items-center gap-1.5">
                        {index > 0 && <ChevronRight size={12} className="text-white/30" aria-hidden="true" />}
                        {item.href ? (
                            <Link href={item.href} className="inline-flex min-h-11 items-center hover:text-white transition-colors motion-reduce:transition-none">
                                {item.label}
                            </Link>
                        ) : (
                            <span aria-current={index === items.length - 1 ? "page" : undefined} className="text-white/90">{item.label}</span>
                        )}
                    </span>
                ))}
            </nav>
        </>
    );
}
