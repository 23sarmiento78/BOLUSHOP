import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
    const year = new Date().getFullYear();
    const whatsappHref = "https://wa.me/5493541237972";

    return (
        <footer className="bg-[#11110f] text-white mt-auto">
            <div className="container-shop py-16 md:py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
                    <div className="lg:col-span-5 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center">
                                <span className="text-[#11110f] font-bold text-lg" style={{ fontFamily: "var(--font-display)" }}>B</span>
                            </div>
                            <div>
                                <div className="text-lg font-semibold" style={{ fontFamily: "var(--font-display)" }}>BoluShop</div>
                                <div className="text-xs text-[#c8f31d] font-medium">Catálogo en revisión</div>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed text-white/55 max-w-sm">
                            Estamos revisando la disponibilidad y la información del catálogo. Para consultas actuales, escribinos por WhatsApp.
                        </p>
                        <div className="flex gap-3">
                            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 bg-white/8 rounded-xl flex items-center justify-center hover:bg-[#25D366] transition-colors"><Phone size={18} /></a>
                            <a href="mailto:contacto@bolushop.com" aria-label="Email" className="w-10 h-10 bg-white/8 rounded-xl flex items-center justify-center hover:bg-[#c8f31d] transition-colors"><Mail size={18} /></a>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Tienda</h4>
                        <ul className="space-y-3 text-sm text-white/60">
                            {[
                                { label: "Consultar disponibilidad", href: "/" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="hover:text-[#c8f31d] transition-colors inline-flex items-center gap-1 group">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Ayuda</h4>
                        <ul className="space-y-3 text-sm text-white/60">
                            {[
                                { label: "Rastreo de pedido", href: "/rastreo" },
                                { label: "Contacto", href: "/contacto" },
                                { label: "Términos y Condiciones", href: "/terminos-y-condiciones" },
                                { label: "Política de Privacidad", href: "/politica-de-privacidad" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="hover:text-[#c8f31d] transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-3">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-5">Contacto</h4>
                        <div className="space-y-3 text-sm text-white/60">
                            <p className="text-xs text-white/40 uppercase tracking-widest mb-2 font-bold">Tienda 100% Online</p>
                            <div className="flex gap-2.5">
                                <Mail size={15} className="flex-shrink-0 mt-0.5 text-[#c8f31d]" />
                                <a href="mailto:23sarmiento@gmail.com" className="hover:text-white transition-colors">23sarmiento@gmail.com</a>
                            </div>
                            <div className="flex gap-2.5">
                                <Phone size={15} className="flex-shrink-0 mt-0.5 text-[#c8f31d]" />
                                <a href={whatsappHref} className="hover:text-white transition-colors">+54 9 3541 237972</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/8 pt-10">
                    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-8 text-xs text-white/45">

                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
                        <p className="text-[11px] text-white/30">
                            © {year} BoluShop — Villa Carlos Paz, Córdoba
                        </p>
                        <div className="flex gap-4 text-[11px] text-white/30">
                            <Link href="/politica-de-privacidad" className="hover:text-white/60 transition-colors">Privacidad</Link>
                            <Link href="/terminos-y-condiciones" className="hover:text-white/60 transition-colors">Términos</Link>
                        </div>

                    </div>
                </div>
            </div>
        </footer>
    );
}
