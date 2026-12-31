import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = buildPageMetadata({
  title: "BoluShop | Catálogo en actualización",
  description: "El catálogo de BoluShop está en revisión. Consultá por email sobre disponibilidad y condiciones actuales.",
  path: "/",
});

export default function HomePage() {
  return (
    <main className="bs-landing">
      <section className="bs-hero" aria-labelledby="home-title">
        <div className="bs-wrap" style={{ maxWidth: 760, textAlign: "center" }}>
          <p className="bs-kicker">BoluShop · Catálogo en revisión</p>
          <h1 id="home-title">Estamos actualizando el catálogo.</h1>
          <p className="bs-subtitle" style={{ marginInline: "auto" }}>
            Estamos revisando la disponibilidad y la información de los productos antes de volver a publicarlos.
            Para consultar por las condiciones actuales, escribinos por email.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 24 }}>
            <Link href="/contacto" className="bs-buy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526500]">
              Consultar por email
            </Link>
          </div>
          <p style={{ margin: "28px auto 0", maxWidth: 520, fontSize: 14, opacity: 0.72 }}>
            La información de productos y condiciones de compra se publicará nuevamente cuando termine la revisión.
          </p>
        </div>
      </section>
    </main>
  );
}
