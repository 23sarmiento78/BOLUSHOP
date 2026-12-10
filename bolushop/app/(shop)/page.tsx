import type { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "BoluShop | Catálogo en actualización",
  description: "El catálogo de BoluShop está en revisión. Consultá por WhatsApp sobre disponibilidad y condiciones actuales.",
  alternates: { canonical: "https://bolushop.com/" },
};

export default function HomePage() {
  return (
    <main className="bs-landing">
      <section className="bs-hero" aria-labelledby="home-title">
        <div className="bs-wrap" style={{ maxWidth: 760, textAlign: "center" }}>
          <p className="bs-kicker">BoluShop</p>
          <h1 id="home-title">Estamos actualizando el catálogo.</h1>
          <p className="bs-subtitle" style={{ marginInline: "auto" }}>
            Estamos revisando la disponibilidad y la información de los productos antes de volver a publicarlos.
            Para consultar por las condiciones actuales, escribinos por WhatsApp.
          </p>
          <a
            className="bs-buy"
            href="https://wa.me/5493541237972?text=Hola%20BoluShop%2C%20quisiera%20consultar%20por%20disponibilidad."
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
