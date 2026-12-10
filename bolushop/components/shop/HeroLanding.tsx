import Link from "next/link";
import { Product, Review } from "@/lib/types";
import { HeroBuyButton } from "./HeroBuyButton";

const money = (value: number) => `$${value.toLocaleString("es-AR")}`;

export default function HeroLanding({ hero, addOn, reviews }: { hero: Product; addOn: Product; reviews: Review[] }) {
  const image = hero.image || "/placeholder.png";
  return <main className="bs-landing">
    <section className="bs-hero" aria-labelledby="hero-title">
      <div className="bs-wrap bs-hero-grid">
        <div className="bs-hero-copy">
          <p className="bs-kicker">BoluShop · luz decorativa</p>
          <h1 id="hero-title">Un detalle que transforma <em>tu espacio.</em></h1>
          <p className="bs-subtitle">Una lámpara LED con efecto infinito para sumar luz cálida y un toque distinto, sin enchufes.</p>
          <div className="bs-price">{money(hero.price)} <span>Precio publicado</span></div>
          <p className="bs-installments">Consultá las opciones de cuotas disponibles al pagar con Mercado Pago.</p>
          <HeroBuyButton product={hero} label="Comprar ahora" />
          <p className="bs-shipping-note">El costo de envío se calcula según tu dirección en el checkout.</p>
        </div>
        <div className="bs-product-shot">
          <div className="bs-glow" />
          <img src={image} alt={hero.name} fetchPriority="high" />
          <span className="bs-shot-caption">{hero.name}</span>
        </div>
      </div>
      <div className="bs-wrap bs-video-wrap">
        <div className="bs-video-poster" style={{ backgroundImage: `linear-gradient(0deg, rgba(8,10,20,.55), transparent 60%), url("${image}")` }}>
          {process.env.NEXT_PUBLIC_HERO_VIDEO_URL ? <video controls playsInline preload="none" poster={image} src={process.env.NEXT_PUBLIC_HERO_VIDEO_URL} aria-label={`Video demostrativo de ${hero.name}`} /> : <span className="bs-video-label">Video demostrativo de 8 segundos · pendiente de cargar material propio</span>}
        </div>
      </div>
    </section>

    <section className="bs-proof bs-wrap" aria-labelledby="proof-title">
      <p className="bs-kicker">Opiniones</p><h2 id="proof-title">Lo que dicen quienes ya la probaron</h2>
      {reviews.length ? <div className="bs-review-grid">{reviews.slice(0, 3).map((r) => <blockquote key={r.id}><div aria-label={`${r.rating} de 5 estrellas`}>{"★".repeat(Math.max(0, Math.min(5, r.rating)))}</div><p>“{r.comment}”</p><cite>{r.userName}</cite></blockquote>)}</div> : <p className="bs-missing">Todavía no hay reseñas verificadas para este producto. No mostramos testimonios inventados.</p>}
    </section>

    <section className="bs-demo"><div className="bs-wrap bs-demo-grid"><div><p className="bs-kicker">La protagonista</p><h2>Un efecto visual que llama la atención.</h2><p>El diseño espejado crea una sensación de profundidad luminosa. Funciona con 3 pilas AAA (no incluidas), según la ficha actual del producto.</p></div><img src={image} alt={`Detalle de ${hero.name}`} loading="lazy" /></div></section>

    <section className="bs-gallery bs-wrap"><p className="bs-kicker">En tu casa</p><h2>Una luz distinta para tus rincones</h2><p className="bs-missing">Las fotos propias en ambientes todavía están pendientes; por ahora mostramos solo la imagen disponible del producto.</p><div className="bs-gallery-image"><img src={image} alt={hero.name} loading="lazy" /></div></section>

    <section className="bs-specs"><div className="bs-wrap"><p className="bs-kicker">Ficha del producto</p><h2>Detalles claros, antes de comprar.</h2><ul>{(hero.features || []).map((feature, i) => <li key={`${feature}-${i}`}>{feature}</li>)}</ul></div></section>

    <section className="bs-policy bs-wrap"><div><p className="bs-kicker">Compra protegida</p><h2>Garantía y devoluciones</h2></div><p>La política publicada informa devolución dentro de los 10 días de recibida la compra, con el producto completo y sin uso, y garantía según sus condiciones. Revisá el detalle antes de comprar.</p><Link href="/garantias">Ver condiciones vigentes</Link></section>

    <section className="bs-addon"><div className="bs-wrap bs-addon-grid"><div><p className="bs-kicker">Sumá otra luz</p><h2>Completá el rincón con una segunda lámpara.</h2><p>{addOn.name}</p><strong>{money(addOn.price)}</strong><HeroBuyButton product={addOn} label="Agregar al carrito" /></div><img src={addOn.image || "/placeholder.png"} alt={addOn.name} loading="lazy" /></div></section>

    <section className="bs-faq bs-wrap"><p className="bs-kicker">Antes de comprar</p><h2>Preguntas frecuentes</h2><details><summary>¿Qué pilas necesita?</summary><p>La ficha del producto indica 3 pilas AAA, que no están incluidas.</p></details><details><summary>¿Cuánto cuesta el envío?</summary><p>Se calcula con tu provincia y ciudad en el checkout; no prometemos envío gratis para este producto.</p></details><details><summary>¿Puedo pagar en cuotas?</summary><p>Las alternativas disponibles aparecen en Mercado Pago al iniciar el pago, según las condiciones vigentes de tu cuenta y del vendedor.</p></details><details><summary>¿Cómo funcionan las devoluciones?</summary><p>La política actual informa un plazo de 10 días desde la recepción, bajo las condiciones publicadas en la página de garantías.</p></details></section>
    <div className="bs-mobile-cta"><span>{money(hero.price)}</span><HeroBuyButton product={hero} label="Comprar" /></div>
  </main>;
}
