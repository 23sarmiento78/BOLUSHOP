# Analytics attribution and event wiring (disabled by default)

## Attribution storage
- `NEXT_PUBLIC_ATTRIBUTION_ENABLED=true` enables client-side, first-touch capture to local storage (90-day expiry).
- Captured fields are allowlisted: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`; landing pathname (query/fragment removed) and referrer origin only. Values are length-limited and reject control/URL-like unsafe characters. No names, email, phone, address, or raw query/referrer URL are accepted.
- `ORDER_ATTRIBUTION_DB_ENABLED=true` permits server order persistence of the nullable `orders.attribution` JSONB field. Keep unset until the migration has been reviewed and applied to an isolated database with compatible schema. This branch does not apply migrations.

## Event contract (not emitting events yet)
- `ViewContent`: product ID and product category only, from product detail view.
- `AddToCart`: product ID, quantity, currency/value, from successful cart action.
- `InitiateCheckout`: currency/value and item IDs/quantities, after checkout validation.
- `Purchase`: server-side only, after a signed Mercado Pago webhook has been verified and payment details independently confirmed as `approved`. Use stable `event_id = mp_purchase_<payment-id>`; never trust browser success/return pages. Deduplicate by persisting event IDs with a unique constraint before enabling dispatch. Browser and server adapters must share event ID for any purchase-level deduplication; no browser Purchase is planned.

Potential adapters remain gated off until the owner supplies IDs and approves the isolated test setup:
- `NEXT_PUBLIC_ANALYTICS_ENABLED=true` plus `NEXT_PUBLIC_META_PIXEL_ID` and/or `NEXT_PUBLIC_GA4_MEASUREMENT_ID`; IDs must be verified, never hardcoded.
- Server-side ad/conversion delivery would require explicitly configured secrets and a separately reviewed consent/privacy plan. No ad APIs or event endpoints are called by this change.

Do not enable live event dispatch until consent/legal requirements, event deduplication storage, isolated test validation, and actual account IDs/configuration are confirmed.
