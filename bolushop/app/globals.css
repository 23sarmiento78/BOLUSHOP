@import "tailwindcss";

/* ═══════════════════════════════════════════════════════════
   BoluShop 2026 — Sistema de diseño editorial premium
═══════════════════════════════════════════════════════════ */

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  font-size: 16px;
}

:root {
  --color-primary: #11110f;
  --color-primary-light: #25251f;
  --color-accent: #c8f31d;
  --color-accent-soft: #e0ff69;
  --color-gold: #bca7ff;
  --color-background: #f4f4ed;
  --color-surface: #ffffff;
  --color-surface-elevated: #ffffff;
  --color-text: #0f172a;
  --color-text-muted: #6d726a;
  --color-text-subtle: #8d9388;
  --color-border: #deded4;
  --color-border-subtle: #f1ede8;
  --color-ml-bg: #f1efff;
  --color-ml-border: #bca7ff;
  --color-ml-text: #9a6b00;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --radius-full: 9999px;
  --shadow-sm: 0 1px 3px rgba(10, 22, 40, 0.06);
  --shadow-md: 0 8px 30px rgba(10, 22, 40, 0.08);
  --shadow-lg: 0 20px 60px rgba(10, 22, 40, 0.12);
  --shadow-glow: 0 0 40px rgba(255, 107, 53, 0.15);
  --font-display: var(--font-fraunces), Georgia, serif;
  --font-body: var(--font-jakarta), system-ui, sans-serif;
}

body {
  background: var(--color-background);
  color: var(--color-text);
  font-family: var(--font-body);
  line-height: 1.65;
  -webkit-overflow-scrolling: touch;
}

/* Grain texture overlay */
body::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.025;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-text);
}

/* ═══════════════════════════════════════════════════════════
   Botones
═══════════════════════════════════════════════════════════ */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  border-radius: var(--radius-full);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 12px 24px;
  text-decoration: none;
}

.btn-primary {
  background: var(--color-accent);
  color: white;
  box-shadow: var(--shadow-glow);
}

.btn-primary:hover {
  background: #e85a28;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(255, 107, 53, 0.35);
}

.btn-secondary {
  background: var(--color-primary);
  color: white;
}

.btn-secondary:hover {
  background: var(--color-primary-light);
  transform: translateY(-2px);
}

.btn-outline {
  background: transparent;
  color: var(--color-primary);
  border: 1.5px solid var(--color-border);
}

.btn-outline:hover {
  border-color: var(--color-primary);
  background: var(--color-surface);
}

.btn-ghost {
  background: transparent;
  color: var(--color-text-muted);
  border: none;
}

.btn-ghost:hover {
  color: var(--color-text);
}

/* ═══════════════════════════════════════════════════════════
   Cards
═══════════════════════════════════════════════════════════ */

.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--shadow-sm);
}

.card:hover {
  border-color: var(--color-border);
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

.glass {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.6);
}

/* ═══════════════════════════════════════════════════════════
   Badges
═══════════════════════════════════════════════════════════ */

.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: var(--color-accent);
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: var(--radius-full);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.badge-ml {
  background: var(--color-ml-bg);
  color: var(--color-ml-text);
  border: 1px solid var(--color-ml-border);
}

/* ═══════════════════════════════════════════════════════════
   Secciones
═══════════════════════════════════════════════════════════ */

.section-padding {
  padding: 4rem 1.25rem;
}

@media (min-width: 768px) {
  .section-padding {
    padding: 5rem 1.5rem;
  }
}

.container-shop {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

@media (min-width: 768px) {
  .container-shop {
    padding: 0 1.5rem;
  }
}

/* Hero gradient mesh */
.hero-mesh h1,
.hero-mesh h2,
.hero-mesh h3,
.hero-mesh h4 {
  color: #ffffff;
}

.hero-mesh {
  background:
    radial-gradient(ellipse 80% 60% at 20% 40%, rgba(255, 107, 53, 0.18) 0%, transparent 60%),
    radial-gradient(ellipse 60% 50% at 80% 20%, rgba(245, 200, 66, 0.12) 0%, transparent 50%),
    linear-gradient(145deg, #11110f 0%, #25251f 50%, #1a3050 100%);
}

/* ═══════════════════════════════════════════════════════════
   Animaciones
═══════════════════════════════════════════════════════════ */

@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.skeleton {
  background: linear-gradient(90deg, #f0ede8 25%, #f4f4ed 50%, #f0ede8 75%);
  background-size: 1000px 100%;
  animation: shimmer 2s infinite linear;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

.animate-float {
  animation: float 5s ease-in-out infinite;
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-up {
  animation: fade-up 0.6s ease-out forwards;
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(255, 107, 53, 0.2); }
  50% { box-shadow: 0 0 40px rgba(255, 107, 53, 0.4); }
}

.animate-pulse-glow {
  animation: pulse-glow 3s ease-in-out infinite;
}

/* ═══════════════════════════════════════════════════════════
   Utilidades
═══════════════════════════════════════════════════════════ */

.truncate-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.text-gradient {
  background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-gold) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

*:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

/* Blog content */
.blog-content {
  max-width: none;
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--color-text);
}

.blog-content h2 {
  font-family: var(--font-display);
  font-size: 1.75rem;
  margin: 2rem 0 1rem;
}

.blog-content h3 {
  font-size: 1.35rem;
  margin: 1.5rem 0 0.75rem;
}

.blog-content p {
  margin-bottom: 1.25rem;
}

.blog-content a {
  color: var(--color-accent);
  text-decoration: underline;
}

.blog-content ul, .blog-content ol {
  margin: 1rem 0 1.5rem 1.5rem;
}

.blog-content li {
  margin-bottom: 0.5rem;
}

@media (max-width: 768px) {
  html { font-size: 15px; }
}

/* Keyboard focus should remain visible across every public route. */
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}

::selection {
  background: rgba(255, 107, 53, 0.22);
  color: var(--color-primary);
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Public header variants are explicit so no base display rule can show two navs. */
.shop-desktop-nav,
.shop-desktop-search { display: none; }
.shop-mobile-toggle { display: inline-flex; }
.shop-mobile-search { display: block; }
.shop-mobile-menu { display: block; }

@media (min-width: 768px) and (max-width: 1023px) {
  .shop-desktop-search { display: flex; }
  .shop-mobile-search { display: none; }
}

@media (min-width: 1024px) {
  .shop-desktop-nav { display: flex; }
  .shop-desktop-search { display: flex; }
  .shop-mobile-toggle,
  .shop-mobile-search,
  .shop-mobile-menu { display: none !important; }
}

/* ═══════════════════════════════════════════════════════════
   BoluShop — nueva dirección visual: tienda gráfica y alegre
   El catálogo manda; menos editorial, más producto y acción.
═══════════════════════════════════════════════════════════ */
:root {
  --color-primary: #11110f;
  --color-primary-light: #25251f;
  --color-accent: #c8f31d;
  --color-accent-soft: #e0ff69;
  --color-gold: #bca7ff;
  --color-background: #f4f4ed;
  --color-surface: #ffffff;
  --color-text: #11110f;
  --color-text-muted: #6d726a;
  --color-text-subtle: #8d9388;
  --color-border: #deded4;
  --color-border-subtle: #e9e9e1;
  --radius-md: 10px;
  --radius-lg: 18px;
  --radius-xl: 24px;
  --shadow-sm: 0 2px 0 rgba(17, 17, 15, 0.06);
  --shadow-md: 0 12px 30px rgba(17, 17, 15, 0.09);
  --shadow-lg: 0 24px 60px rgba(17, 17, 15, 0.12);
  --shadow-glow: 0 10px 30px rgba(200, 243, 29, 0.28);
  --font-display: var(--font-jakarta), system-ui, sans-serif;
}

body { background: var(--color-background); }
h1, h2, h3, h4 { font-family: var(--font-display); font-weight: 800; letter-spacing: -0.045em; }
.hero-mesh {
  background:
    radial-gradient(circle at 12% 18%, rgba(200, 243, 29, 0.25), transparent 28%),
    radial-gradient(circle at 88% 10%, rgba(188, 167, 255, 0.28), transparent 30%),
    linear-gradient(135deg, #11110f 0%, #25251f 58%, #302f28 100%);
}
.btn { border-radius: 12px; font-weight: 800; }
.btn-primary { color: #11110f; }
.card { border-radius: 18px; box-shadow: var(--shadow-sm); }
.card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
.badge { color: #11110f; background: var(--color-accent); }

/* Explicit public navigation visibility. */
.shop-desktop-nav, .shop-desktop-search { display: none; }
.shop-mobile-toggle { display: inline-flex; }
.shop-mobile-search, .shop-mobile-menu { display: block; }
@media (min-width: 768px) and (max-width: 1023px) {
  .shop-desktop-search { display: flex; }
  .shop-mobile-search { display: none; }
}
@media (min-width: 1024px) {
  .shop-desktop-nav, .shop-desktop-search { display: flex; }
  .shop-mobile-toggle, .shop-mobile-search, .shop-mobile-menu { display: none !important; }
}

/* Micro-interactions for the new storefront direction. */
@keyframes shop-menu-in {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
.shop-mobile-menu { animation: shop-menu-in 180ms ease-out both; }
.shop-mobile-menu a { animation: shop-menu-in 220ms ease-out both; }
.shop-mobile-menu a:nth-child(2) { animation-delay: 25ms; }
.shop-mobile-menu a:nth-child(3) { animation-delay: 50ms; }
.shop-mobile-menu a:nth-child(4) { animation-delay: 75ms; }
.animate-pulse-glow { animation-name: shop-pulse-glow; }
@keyframes shop-pulse-glow {
  0%, 100% { box-shadow: 0 0 0 rgba(200, 243, 29, 0); }
  50% { box-shadow: 0 0 18px rgba(200, 243, 29, 0.45); }
}
@media (prefers-reduced-motion: reduce) {
  .shop-mobile-menu, .shop-mobile-menu a { animation: none; }
}

/* ═══════════════════════════════════════════════════════════
   BoluShop 2.0 — layout nuevo, no editorial
═══════════════════════════════════════════════════════════ */
.new-promo-bar { background:#11110f; color:#fff; border-bottom:3px solid #c8f31d; }
.new-promo-inner { min-height:38px; display:flex; align-items:center; gap:10px; font-size:11px; font-weight:800; letter-spacing:.04em; }
.new-promo-dot { width:8px; height:8px; background:#c8f31d; border-radius:50%; flex:none; }
.new-promo-message { flex:1; }
.new-promo-link { display:inline-flex; align-items:center; gap:3px; color:#c8f31d; }
.new-promo-close { display:inline-flex; padding:4px; color:rgba(255,255,255,.5); }
.new-site-header { position:sticky; top:0; z-index:50; background:rgba(244,244,237,.94); backdrop-filter:blur(16px); border-bottom:1px solid #deded4; }
.new-header-main { min-height:78px; display:flex; align-items:center; gap:28px; }
.new-brand { display:inline-flex; align-items:center; gap:10px; color:#11110f; flex:none; }
.new-brand-mark { display:grid; place-items:center; width:39px; height:39px; background:#c8f31d; border:2px solid #11110f; border-radius:50%; font-weight:900; transform:rotate(-8deg); }
.new-brand-word { font-size:20px; line-height:1; font-weight:900; letter-spacing:-.07em; }
.new-brand-word span { font-weight:400; }
.new-header-nav { display:flex; align-items:center; gap:5px; }
.new-header-nav a { padding:8px 13px; border-radius:8px; color:#6d726a; font-size:12px; font-weight:800; }
.new-header-nav a:hover,.new-header-nav a.is-active { background:#11110f; color:#fff; }
.new-header-search { min-width:0; display:flex; align-items:center; gap:9px; padding:0 13px; height:42px; background:#fff; border:1px solid #deded4; border-radius:12px; color:#8d9388; }
.new-header-search input { min-width:0; flex:1; border:0; outline:0; background:transparent; color:#11110f; font:inherit; font-size:12px; }
.new-header-search kbd { border:1px solid #deded4; border-radius:5px; padding:2px 5px; color:#8d9388; font-size:9px; }
.new-header-search-desktop { flex:1; max-width:390px; margin-left:auto; }
.new-header-actions { display:flex; align-items:center; gap:8px; }
.new-cart-button,.new-menu-button { display:inline-flex; align-items:center; justify-content:center; width:42px; height:42px; border:1px solid #11110f; border-radius:12px; background:#11110f; color:#fff; position:relative; }
.new-cart-button span { position:absolute; top:-7px; right:-7px; display:grid; place-items:center; width:19px; height:19px; border-radius:50%; background:#c8f31d; color:#11110f; border:2px solid #f4f4ed; font-size:10px; font-weight:900; }
.new-menu-button { display:none; background:transparent; color:#11110f; border-color:#deded4; }
.new-header-search-mobile-wrap { display:none; padding-bottom:12px; }
.new-mobile-menu { position:fixed; inset:118px 0 0; z-index:45; background:#f4f4ed; border-top:1px solid #deded4; overflow:auto; animation:shop-menu-in 180ms ease-out both; }
.new-mobile-menu-inner { padding-top:28px; padding-bottom:40px; }
.new-mobile-kicker,.new-eyebrow { margin:0 0 11px; color:#6f58d9; font-size:10px; font-weight:900; letter-spacing:.16em; text-transform:uppercase; }
.new-mobile-menu a { display:flex; align-items:center; justify-content:space-between; padding:18px 0; color:#11110f; border-bottom:1px solid #deded4; font-size:28px; font-weight:900; letter-spacing:-.05em; }
.new-mobile-menu a.new-mobile-secondary { padding:12px 0; border:0; color:#6d726a; font-size:15px; letter-spacing:-.02em; }
.new-mobile-divider { height:20px; }
.new-home { background:#f4f4ed; color:#11110f; overflow:hidden; }
.new-home-hero { padding:82px 0 88px; background:#f4f4ed; }
.new-home-hero-grid { display:grid; grid-template-columns:1fr .85fr; align-items:center; gap:70px; }
.new-home-copy h1,.new-section-heading h2,.new-values-band h2,.new-final-cta h2 { margin:0; color:#11110f; font-size:clamp(42px,6vw,82px); font-weight:900; line-height:.92; letter-spacing:-.075em; }
.new-home-copy h1 em,.new-values-band h2 em,.new-final-cta h2 em { color:#6f58d9; font-style:normal; }
.new-home-lead { max-width:480px; margin:24px 0 30px; color:#6d726a; font-size:16px; line-height:1.7; }
.new-home-actions { display:flex; align-items:center; gap:22px; }
.new-primary-button { display:inline-flex; align-items:center; gap:10px; padding:14px 18px; border-radius:11px; background:#11110f; color:#fff; font-size:12px; font-weight:900; transition:transform .2s,background .2s; }
.new-primary-button:hover { transform:translateY(-3px); background:#6f58d9; }
.new-text-link { display:inline-flex; align-items:center; gap:8px; color:#11110f; font-size:12px; font-weight:900; }
.new-text-link span { color:#6f58d9; font-size:19px; }
.new-home-note { display:flex; align-items:center; gap:10px; margin-top:35px; color:#8d9388; font-size:11px; font-weight:700; }
.new-note-avatars { display:flex; }
.new-note-avatars i { width:20px; height:20px; border-radius:50%; border:2px solid #f4f4ed; background:#c8f31d; margin-left:-5px; }
.new-note-avatars i:nth-child(2){background:#bca7ff}.new-note-avatars i:nth-child(3){background:#11110f}
.new-hero-stage { position:relative; min-height:475px; display:grid; place-items:center; }
.new-hero-stage:before { content:""; position:absolute; width:410px; height:410px; border-radius:50%; background:#c8f31d; right:2%; top:8%; }
.new-hero-product-card { position:relative; z-index:1; width:min(390px,80vw); padding:15px; background:#fff; border:2px solid #11110f; box-shadow:14px 16px 0 #11110f; transform:rotate(3deg); }
.new-hero-image { position:relative; height:390px; background:#eef0e8; overflow:hidden; }
.new-hero-image img { object-fit:contain; padding:28px; }
.new-hero-product-bottom { display:flex; justify-content:space-between; align-items:center; padding:14px 3px 2px; font-size:11px; font-weight:900; }
.new-hero-product-bottom span { color:#8d9388; text-transform:uppercase; letter-spacing:.12em; }.new-hero-product-bottom strong{font-size:18px}
.new-hero-sticker { position:absolute; z-index:2; display:grid; place-items:center; width:98px; height:98px; border-radius:50%; text-align:center; font-size:11px; font-weight:700; line-height:1.1; }
.new-hero-sticker b { font-size:15px; }.new-sticker-top { top:25px; right:-15px; background:#bca7ff; transform:rotate(12deg); }.new-sticker-bottom { bottom:22px; left:-25px; background:#11110f; color:#c8f31d; transform:rotate(-12deg); }.new-sticker-bottom span{font-size:18px}
.new-category-strip { padding:38px 0 56px; border-top:1px solid #deded4; }
.new-section-heading { display:flex; align-items:end; justify-content:space-between; gap:20px; margin-bottom:28px; }.new-section-heading.compact{margin-bottom:20px}.new-section-heading h2 { font-size:clamp(30px,4vw,52px); }.new-round-link { display:grid; place-items:center; width:44px; height:44px; background:#c8f31d; color:#11110f; border-radius:50%; }
.new-category-grid { display:grid; grid-template-columns:repeat(5,1fr); gap:10px; }.new-category-card { display:flex; align-items:center; gap:10px; padding:16px 14px; background:#fff; border:1px solid #deded4; border-radius:12px; color:#11110f; font-size:12px; font-weight:900; transition:transform .2s,background .2s; }.new-category-card:hover{transform:translateY(-4px);background:#c8f31d}.new-category-card>svg{margin-left:auto}.new-category-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;background:#f1efff;color:#6f58d9}
.new-product-section { padding:62px 0 86px; background:#fff; }.new-product-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }.new-product-card { min-width:0; display:flex; flex-direction:column; background:#fff; border:1px solid #deded4; border-radius:14px; overflow:hidden; transition:transform .25s,box-shadow .25s; }.new-product-card:hover{transform:translateY(-5px);box-shadow:0 15px 30px rgba(17,17,15,.1)}.new-product-link{display:flex;flex:1;flex-direction:column}.new-product-image{position:relative;aspect-ratio:1/1;background:#eef0e8;overflow:hidden}.new-product-image img{object-fit:contain;padding:22px;transition:transform .4s}.new-product-card:hover .new-product-image img{transform:scale(1.06)}.new-product-tag{position:absolute;left:10px;top:10px;padding:5px 7px;background:#fff;border:1px solid #deded4;border-radius:5px;color:#6d726a;font-size:9px;font-weight:900;text-transform:uppercase}.new-product-info{padding:14px 14px 9px}.new-product-info h3{margin:0 0 10px;color:#11110f;font-size:14px;font-weight:800;line-height:1.15;letter-spacing:-.035em}.new-product-info strong{font-size:17px}.new-product-action{display:flex;align-items:center;justify-content:center;gap:7px;margin:0 14px 14px;padding:10px;border:0;border-radius:8px;background:#11110f;color:#fff;font-size:10px;font-weight:900;letter-spacing:.08em;text-transform:uppercase}.new-product-action:hover{background:#6f58d9}.new-product-action:disabled{opacity:.5}
.new-values-band { padding:76px 0; background:#11110f; color:#fff; }.new-values-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}.new-values-band h2,.new-final-cta h2{color:#fff;font-size:clamp(40px,5vw,68px)}.new-values-band h2 em,.new-final-cta h2 em{color:#c8f31d}.new-eyebrow.light{color:#c8f31d}.new-value-list{display:grid;gap:18px}.new-value-list>div{display:flex;gap:15px;align-items:flex-start;padding-bottom:18px;border-bottom:1px solid rgba(255,255,255,.15);color:#c8f31d}.new-value-list span{display:grid;gap:3px}.new-value-list b{color:#fff;font-size:14px}.new-value-list small{color:#8d9388;font-size:12px}
.new-journal-section{padding:78px 0;background:#f4f4ed}.new-journal-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.new-journal-card{display:flex;flex-direction:column;background:#fff;border:1px solid #deded4;border-radius:14px;overflow:hidden}.new-journal-image{position:relative;height:220px;background:#bca7ff;overflow:hidden}.new-journal-image img{object-fit:cover}.new-journal-image>div{display:grid;place-items:center;height:100%;font-size:48px}.new-journal-card>div:last-child{padding:18px}.new-journal-card small{color:#6f58d9;font-size:10px;font-weight:900;text-transform:uppercase}.new-journal-card h3{margin:8px 0 22px;color:#11110f;font-size:20px;line-height:1.05}.new-journal-card span{color:#6d726a;font-size:11px;font-weight:900}.new-final-cta{padding:100px 0;background:#c8f31d}.new-final-cta .new-eyebrow{color:#11110f}.new-final-cta .new-primary-button{margin-top:28px;background:#11110f}
@media(max-width:900px){.new-header-nav,.new-header-search-desktop{display:none}.new-menu-button{display:inline-flex}.new-header-main{min-height:68px}.new-header-search-mobile-wrap{display:block}.new-mobile-menu{inset:110px 0 0}.new-home-hero{padding:55px 0}.new-home-hero-grid{grid-template-columns:1fr;gap:38px}.new-home-copy h1{font-size:clamp(48px,13vw,76px)}.new-hero-stage{min-height:390px}.new-hero-image{height:330px}.new-category-grid{grid-template-columns:repeat(2,1fr)}.new-product-grid{grid-template-columns:repeat(2,1fr)}.new-values-grid{grid-template-columns:1fr;gap:40px}.new-journal-grid{grid-template-columns:1fr}}
@media(max-width:520px){.new-promo-link{display:none}.new-header-main{gap:10px}.new-brand-word{font-size:18px}.new-home-copy h1{font-size:52px}.new-home-lead{font-size:14px}.new-home-actions{align-items:flex-start;flex-direction:column;gap:15px}.new-hero-stage:before{width:300px;height:300px;right:4%}.new-hero-product-card{width:calc(100% - 34px)}.new-hero-image{height:285px}.new-sticker-top{right:-2px}.new-sticker-bottom{left:-3px}.new-category-grid{grid-template-columns:1fr}.new-product-grid{gap:10px}.new-product-info{padding:11px 10px 7px}.new-product-info h3{font-size:12px}.new-product-info strong{font-size:15px}.new-product-action{margin:0 10px 10px;padding:9px 5px;font-size:9px}.new-section-heading{align-items:flex-start;flex-direction:column}.new-section-heading .new-text-link{align-self:flex-end}.new-final-cta{padding:75px 0}}

/* Focused single-product storefront */
.bs-landing{--ink:#171826;--muted:#666b7d;--violet:#7665e8;--paper:#fbfaff;color:var(--ink);background:var(--paper);padding-bottom:80px}.bs-wrap{width:min(1120px,calc(100% - 40px));margin-inline:auto}.bs-hero{padding:72px 0 38px;background:radial-gradient(ellipse at 75% 32%,#e8e3ff 0,#f6f4ff 42%,#fbfaff 80%)}.bs-hero-grid{display:grid;grid-template-columns:1fr .9fr;align-items:center;gap:56px}.bs-kicker{color:var(--violet);text-transform:uppercase;letter-spacing:.16em;font-size:11px;font-weight:800;margin:0 0 14px}.bs-hero h1{font-size:clamp(40px,6vw,70px);line-height:.99;letter-spacing:-.06em;margin:0;max-width:650px}.bs-hero h1 em{font-style:normal;color:var(--violet)}.bs-subtitle{font-size:17px;line-height:1.6;color:var(--muted);max-width:490px;margin:22px 0}.bs-price{font-size:36px;font-weight:850;letter-spacing:-.04em}.bs-price span{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-top:3px}.bs-installments,.bs-shipping-note{font-size:13px;color:var(--muted)}.bs-buy{margin-top:14px;display:inline-flex;justify-content:center;align-items:center;border:0;border-radius:999px;padding:16px 28px;background:var(--ink);color:white;font-size:15px;font-weight:800;cursor:pointer}.bs-buy:hover{background:var(--violet)}.bs-buy:disabled{opacity:.65}.bs-product-shot{position:relative;display:grid;place-items:center;min-height:440px;border-radius:38px;background:linear-gradient(145deg,#fff,#efecff);overflow:hidden}.bs-product-shot img{position:relative;width:78%;height:360px;object-fit:contain;z-index:1}.bs-glow{position:absolute;width:280px;height:280px;border-radius:50%;background:#b7aaff77;filter:blur(50px)}.bs-shot-caption{position:absolute;left:20px;bottom:16px;background:#fffD;padding:8px 12px;border-radius:20px;font-size:11px}.bs-video-wrap{margin-top:30px}.bs-video-poster{position:relative;min-height:220px;aspect-ratio:16/6;border-radius:26px;background-size:cover;background-position:center 48%;display:grid;place-items:center;overflow:hidden}.bs-video-poster video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bs-video-label{z-index:1;color:white;background:#171826b8;border-radius:12px;padding:12px 16px;font-size:13px}.bs-proof,.bs-gallery,.bs-faq{padding-top:72px;padding-bottom:72px}.bs-proof h2,.bs-gallery h2,.bs-specs h2,.bs-policy h2,.bs-addon h2,.bs-faq h2,.bs-demo h2{font-size:clamp(28px,4vw,46px);line-height:1.05;letter-spacing:-.05em;margin:0 0 22px}.bs-review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.bs-review-grid blockquote{margin:0;padding:22px;border:1px solid #e8e5f2;border-radius:18px;background:white}.bs-review-grid blockquote div{color:#e4a63c;letter-spacing:.08em}.bs-review-grid blockquote p{line-height:1.55}.bs-review-grid cite{font-size:12px;color:var(--muted);font-style:normal}.bs-missing{color:var(--muted);font-size:14px;line-height:1.6}.bs-demo,.bs-addon{padding:68px 0;background:#f1efff}.bs-demo-grid,.bs-addon-grid{display:grid;grid-template-columns:1fr .8fr;gap:50px;align-items:center}.bs-demo p:not(.bs-kicker){color:var(--muted);line-height:1.7;max-width:480px}.bs-demo img,.bs-addon img{width:100%;height:350px;object-fit:contain;border-radius:24px;background:white}.bs-gallery-image{margin-top:25px;max-width:480px;height:380px;border-radius:24px;background:white;display:grid;place-items:center}.bs-gallery-image img{width:85%;height:85%;object-fit:contain}.bs-specs{padding:68px 0;background:#171826;color:white}.bs-specs h2{color:white}.bs-specs ul{display:grid;grid-template-columns:repeat(2,1fr);gap:12px 28px;list-style:none;padding:0;margin:26px 0 0}.bs-specs li{padding:16px;border-radius:12px;background:#ffffff12}.bs-specs li:before{content:'✓';color:#b9adff;font-weight:900;margin-right:10px}.bs-policy{padding-top:70px;padding-bottom:70px;display:grid;grid-template-columns:.8fr 1fr auto;gap:28px;align-items:center}.bs-policy p{color:var(--muted);line-height:1.65}.bs-policy>a{color:var(--violet);font-weight:800}.bs-addon-grid strong{display:block;font-size:28px;margin-top:14px}.bs-addon .bs-buy{background:var(--violet)}.bs-faq details{padding:18px 0;border-bottom:1px solid #e6e2ef}.bs-faq summary{font-weight:800;cursor:pointer}.bs-faq details p{color:var(--muted);line-height:1.6;max-width:760px}.bs-mobile-cta{display:none}
@media(max-width:760px){.bs-wrap{width:min(100% - 32px,560px)}.bs-hero{padding:42px 0 25px}.bs-hero-grid,.bs-demo-grid,.bs-addon-grid{grid-template-columns:1fr;gap:28px}.bs-hero h1{font-size:clamp(42px,12vw,58px)}.bs-subtitle{font-size:15px}.bs-product-shot{min-height:340px;border-radius:26px}.bs-product-shot img{height:300px}.bs-video-poster{aspect-ratio:4/3;min-height:200px;border-radius:20px}.bs-proof,.bs-gallery,.bs-faq{padding-top:52px;padding-bottom:52px}.bs-review-grid{grid-template-columns:1fr}.bs-demo,.bs-addon,.bs-specs{padding:50px 0}.bs-demo img,.bs-addon img{height:290px}.bs-specs ul{grid-template-columns:1fr}.bs-policy{padding-top:50px;padding-bottom:90px;grid-template-columns:1fr;gap:4px}.bs-policy h2{margin-bottom:8px}.bs-mobile-cta{position:fixed;z-index:50;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #e8e5f2;box-shadow:0 -8px 20px #17182612}.bs-mobile-cta>span{font-size:18px;font-weight:850}.bs-mobile-cta .bs-buy{margin:0;padding:12px 24px}.bs-landing{padding-bottom:82px}}

.bs-brandbar{height:68px;display:flex;justify-content:space-between;align-items:center;padding:0 max(20px,calc((100vw - 1120px)/2));background:#fff;border-bottom:1px solid #eceaf3}.bs-brandbar>a:first-child{font-size:21px;font-weight:900;letter-spacing:-.06em;color:#171826}.bs-brandbar>a:first-child span{color:#7665e8}.bs-cart-link{display:flex;align-items:center;gap:8px;color:#171826;font-size:13px;font-weight:800}
