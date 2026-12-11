/** Allowlisted, bounded campaign metadata. Never include customer/contact fields here. */
export interface OrderAttribution {
    source?: string;
    medium?: string;
    campaign?: string;
    term?: string;
    content?: string;
    landingPage?: string;
    referrer?: string;
}

const VALUE_FIELDS = ["source", "medium", "campaign", "term", "content"] as const;
const FIELD_LIMITS: Record<(typeof VALUE_FIELDS)[number], number> = {
    source: 100,
    medium: 100,
    campaign: 160,
    term: 120,
    content: 120,
};
const VALUE_PATTERN = /^[\p{L}\p{N} ._~+-]+$/u;
const STORAGE_KEY = "bolushop_attribution_v1";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

function cleanValue(value: unknown, maxLength: number): string | undefined {
    if (typeof value !== "string") return undefined;
    const clean = value.trim();
    if (!clean || clean.length > maxLength || !VALUE_PATTERN.test(clean) || /\d{7,}/.test(clean)) return undefined;
    return clean;
}

export function sanitizeAttribution(input: unknown): OrderAttribution | null {
    if (!input || typeof input !== "object" || Array.isArray(input)) return null;
    const raw = input as Record<string, unknown>;
    const result: OrderAttribution = {};
    for (const field of VALUE_FIELDS) {
        const value = cleanValue(raw[field], FIELD_LIMITS[field]);
        if (value) result[field] = value;
    }
    if (typeof raw.landingPage === "string" && raw.landingPage.length <= 300 && raw.landingPage.startsWith("/") && !raw.landingPage.startsWith("//") && !/[\u0000-\u001f@]/.test(raw.landingPage)) {
        const pathname = raw.landingPage.split(/[?#]/, 1)[0];
        if (pathname.length <= 200 && !/\d{7,}/.test(pathname) && /^[\p{L}\p{N}/._~-]*$/u.test(pathname)) result.landingPage = pathname;
    }
    if (typeof raw.referrer === "string" && raw.referrer.length <= 2048) {
        try {
            const referrer = new URL(raw.referrer);
            if ((referrer.protocol === "https:" || referrer.protocol === "http:") && referrer.origin !== "null") result.referrer = referrer.origin.slice(0, 200);
        } catch { /* discard malformed referrers */ }
    }
    return Object.keys(result).length ? result : null;
}

export function captureAttribution(): void {
    if (typeof window === "undefined") return;
    try {
        const existing = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null") as { capturedAt?: unknown; value?: unknown } | null;
        if (existing && typeof existing.capturedAt === "number" && Date.now() - existing.capturedAt < MAX_AGE_MS && sanitizeAttribution(existing.value)) return;
        const params = new URLSearchParams(window.location.search);
        const raw: Record<string, unknown> = {
            source: params.get("utm_source"), medium: params.get("utm_medium"), campaign: params.get("utm_campaign"),
            term: params.get("utm_term"), content: params.get("utm_content"), landingPage: window.location.pathname,
            referrer: document.referrer,
        };
        const value = sanitizeAttribution(raw);
        if (value) window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ capturedAt: Date.now(), value }));
    } catch { /* storage may be blocked; analytics must never break shopping */ }
}

export function getStoredAttribution(): OrderAttribution | null {
    if (typeof window === "undefined") return null;
    try {
        const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null") as { capturedAt?: unknown; value?: unknown } | null;
        if (!stored || typeof stored.capturedAt !== "number" || Date.now() - stored.capturedAt >= MAX_AGE_MS) return null;
        return sanitizeAttribution(stored.value);
    } catch { return null; }
}
