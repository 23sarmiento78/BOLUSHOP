"use client";

import { useState } from "react";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { subscribeToNewsletterAction } from "@/app/actions/shop";

export default function NewsletterForm() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [message, setMessage] = useState("");
    const [website, setWebsite] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setStatus("loading");
        try {
            const subscribed = await subscribeToNewsletterAction(email, website);
            if (!subscribed) {
                setStatus("error");
                setMessage("Ese email ya está suscripto.");
                return;
            }
            setStatus("success");
            setMessage("¡Gracias por suscribirte!");
            setEmail("");
            setWebsite("");
        } catch (error: unknown) {
            setStatus("error");
            setMessage(error instanceof Error ? error.message : "Ocurrió un error");
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto">
            <form onSubmit={handleSubmit} className="space-y-3">
                <label htmlFor="blog-newsletter-email" className="sr-only">
                    Tu correo electrónico
                </label>
                <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[-9999px] h-px w-px opacity-0"
                />
                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative min-w-0 flex-1">
                        <Mail
                            size={16}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8d9388]"
                            aria-hidden
                        />
                        <input
                            id="blog-newsletter-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@email.com"
                            required
                            disabled={status === "loading" || status === "success"}
                            className="w-full min-w-0 rounded-xl border border-[#deded4] bg-white py-3.5 pl-11 pr-4 text-sm text-[#11110f] outline-none transition placeholder:text-[#8d9388] focus:border-[#c8f31d] focus:ring-2 focus:ring-[#c8f31d]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500] disabled:opacity-60"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={status === "loading" || status === "success"}
                        className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#11110f] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#25251f] disabled:opacity-60 sm:w-auto"
                    >
                        {status === "loading" ? (
                            "Enviando..."
                        ) : status === "success" ? (
                            <>
                                <CheckCircle2 size={16} aria-hidden="true" /> ¡Listo!
                            </>
                        ) : (
                            <>
                                Unirme <ArrowRight size={16} aria-hidden="true" />
                            </>
                        )}
                    </button>
                </div>
                {message && (
                    <p
                        role="status"
                        aria-live="polite"
                        aria-atomic="true"
                        className={`text-sm font-medium ${
                            status === "success" ? "text-[#10b981]" : "text-[#ef4444]"
                        }`}
                    >
                        {message}
                    </p>
                )}
            </form>
        </div>
    );
}
