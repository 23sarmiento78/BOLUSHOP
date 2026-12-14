import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "BoluShop | Catálogo en actualización" },
  description: "El catálogo de BoluShop está en revisión. Consultá por email sobre disponibilidad y condiciones actuales.",
  alternates: { canonical: "https://bolushop.com/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://bolushop.com/",
    title: "BoluShop | Catálogo en actualización",
    description: "Estamos revisando la disponibilidad y la información del catálogo. Consultá por contacto sobre las condiciones actuales.",
  },
  twitter: {
    card: "summary",
    title: "BoluShop | Catálogo en actualización",
    description: "El catálogo de BoluShop está en revisión. Consultá por contacto sobre disponibilidad y condiciones actuales.",
  },
};

export default function HomePage() {
  return (
    <main className="bs-landing">
      <section className="bs-hero" aria-labelledby="home-title">
        <div className="bs-wrap" style={{ maxWidth: 900, textAlign: "center" }}>
          <p className="bs-kicker">BoluShop · Catálogo en revisión</p>
          <h1 id="home-title">Una selección más clara está tomando forma.</h1>
          <p className="bs-subtitle" style={{ marginInline: "auto", maxWidth: 640 }}>
            Estamos validando disponibilidad e información antes de volver a mostrar productos. Mientras tanto,
            podés consultarnos por las condiciones vigentes.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 24 }}>
            <a className="bs-buy" href="/contacto">Consultar disponibilidad</a>
            <a href="/garantias" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 48, padding: "12px 20px", border: "1px solid #d8d3ea", borderRadius: 999, color: "#171826", textDecoration: "none", fontWeight: 700 }}>Ver garantías</a>
          </div>
        </div>
      </section>

      <section className="bs-wrap" aria-labelledby="selection-title" style={{ paddingTop: 28, paddingBottom: 48 }}>
        <div style={{ maxWidth: 680, margin: "0 auto 24px", textAlign: "center" }}>
          <p className="bs-kicker">Próxima etapa</p>
          <h2 id="selection-title" style={{ fontSize: "clamp(28px, 4vw, 42px)", margin: "0 0 12px" }}>Una propuesta, dos roles.</h2>
          <p className="bs-subtitle" style={{ margin: "0 auto", fontSize: 15 }}>
            La nueva portada se organizará alrededor de un producto protagonista y una opción complementaria.
            La selección todavía no está confirmada y no hay productos disponibles para mostrar aquí.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 16, maxWidth: 820, margin: "0 auto" }}>
          <article style={{ minHeight: 190, padding: 24, border: "1px solid #e8e5f2", borderRadius: 22, background: "#fff" }}>
            <p className="bs-kicker" style={{ marginBottom: 10 }}>01 · Producto protagonista</p>
            <h3 style={{ fontSize: 22, margin: "0 0 10px" }}>Pendiente de validación</h3>
            <p style={{ margin: 0, color: "#666b7d", lineHeight: 1.6 }}>Producto, precio, disponibilidad e información se definirán cuando termine la revisión.</p>
          </article>
          <article style={{ minHeight: 190, padding: 24, border: "1px solid #e8e5f2", borderRadius: 22, background: "#f6f4ff" }}>
            <p className="bs-kicker" style={{ marginBottom: 10 }}>02 · Opción complementaria</p>
            <h3 style={{ fontSize: 22, margin: "0 0 10px" }}>Pendiente de validación</h3>
            <p style={{ margin: 0, color: "#666b7d", lineHeight: 1.6 }}>La combinación se anunciará únicamente después de confirmar su disponibilidad e información.</p>
          </article>
        </div>
        <p style={{ margin: "18px auto 0", maxWidth: 820, textAlign: "center", color: "#666b7d", fontSize: 12, lineHeight: 1.6 }}>
          Esta sección es una guía de la estructura prevista, no una oferta ni un anuncio de productos disponibles.
        </p>
      </section>

      <nav aria-label="Información y ayuda" className="bs-wrap" style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "8px 20px", padding: "0 0 28px", fontSize: 13 }}>
        <a href="/rastreo" style={{ color: "#666b7d" }}>Seguir pedido</a>
        <a href="/garantias" style={{ color: "#666b7d" }}>Garantías</a>
        <a href="/terminos-y-condiciones" style={{ color: "#666b7d" }}>Términos y condiciones</a>
        <a href="/politica-de-privacidad" style={{ color: "#666b7d" }}>Política de privacidad</a>
      </nav>
    </main>
  );
}
