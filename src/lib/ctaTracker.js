/**
 * Non-blocking CTA interaction tracker matching legacy `POST /api/tracker/create`.
 * Supports `call`, `whatsapp`, and `form` events using `navigator.sendBeacon`
 * with `fetch(..., { keepalive: true })` fallback and short-window click
 * deduplication (best-effort browser-side only — not exactly-once delivery).
 *
 * Strips accidental phone/email patterns from analytics labels so no sensitive
 * patient information is ever sent in analytics events.
 *
 * Call and WhatsApp clicks are interaction analytics only, never CRM leads.
 */

const DEDUPE_MS = 1500;
const MAX_FIELD_LEN = 200;
const MAX_RECENT_EVENTS = 200;
const recentEvents = new Map();

function derivePageName(pathname) {
  if (!pathname || pathname === "/") return "Homepage";
  return (
    pathname
      .replace(/^\/+|\/+$/g, "")
      .replace(/\//g, " ")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (ch) => ch.toUpperCase()) || "Unknown Page"
  );
}

function sanitizeLabel(value, fallback) {
  if (typeof value !== "string") return fallback;
  const cleaned = value
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted]")
    .replace(/\+?\d[\d\s\-().]{7,}\d/g, "[phone]")
    .replace(/\s+/g, " ")
    .trim();
  return (cleaned || fallback).slice(0, MAX_FIELD_LEN);
}

export function trackCta({
  type,
  ctaName,
  buttonLocation,
  pageName,
  slug,
} = {}) {
  if (typeof window === "undefined") return;
  if (typeof type !== "string") return;

  const cleanType = type.trim().toLowerCase();
  if (
    cleanType !== "call" &&
    cleanType !== "whatsapp" &&
    cleanType !== "form"
  ) {
    return;
  }

  const cleanName = sanitizeLabel(ctaName, "");
  const cleanLocation = sanitizeLabel(buttonLocation, "");
  if (!cleanName || !cleanLocation) return;

  const now = Date.now();
  for (const [k, ts] of recentEvents.entries()) {
    if (now - ts >= DEDUPE_MS) recentEvents.delete(k);
  }

  const key = `${cleanType}|${cleanName}|${cleanLocation}`;
  const last = recentEvents.get(key) || 0;
  if (now - last < DEDUPE_MS) return;

  if (recentEvents.size >= MAX_RECENT_EVENTS) {
    const oldest = recentEvents.keys().next().value;
    if (oldest !== undefined) recentEvents.delete(oldest);
  }
  recentEvents.set(key, now);

  const rawSlug =
    typeof slug === "string" && slug.trim()
      ? slug.trim()
      : window.location.pathname || "/";
  const cleanSlug = rawSlug.slice(0, MAX_FIELD_LEN);
  const cleanPageName = sanitizeLabel(
    typeof pageName === "string" && pageName.trim()
      ? pageName
      : derivePageName(cleanSlug),
    "Unknown Page"
  );

  const payload = JSON.stringify({
    type: cleanType,
    ctaName: cleanName,
    buttonLocation: cleanLocation,
    pageName: cleanPageName,
    slug: cleanSlug,
  });

  const endpoint = "/api/tracker/create";

  try {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.sendBeacon === "function"
    ) {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon(endpoint, blob)) {
        return;
      }
    }
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Non-blocking analytics — never interrupt user navigation or form flows
  }
}
