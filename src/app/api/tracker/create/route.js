import { NextResponse } from "next/server";
import {
  extractClientIp,
  isCtaRateLimited,
  parseBoundedJson,
  resolveLeadStorageMode,
} from "@/lib/leads";
import { insertCtaEvent } from "@/lib/leads/repository";

const ALLOWED_TYPES = new Set(["call", "whatsapp", "form"]);
const MAX_FIELD_LEN = 200;

function validateStrictStringField(value, maxLen = MAX_FIELD_LEN) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLen);
}

/**
 * Independent CTA tracking endpoint (`POST /api/tracker/create`).
 * - Persists directly to MongoDB `cta_events` collection (zero clinicryan.com calls).
 * - Enforces strict string types (rejects numbers, arrays, objects, booleans).
 * - Requires all 5 non-empty string fields (`<= 200` chars each):
 *     { type, ctaName, buttonLocation, pageName, slug }
 * - Isolated CTA rate limit (60 req/60s/IP).
 * - Non-blocking: returns `{ ok: true, persisted: false }` if DB is temporarily
 *   unavailable so patient actions are never blocked.
 */
export async function POST(request) {
  const ip = extractClientIp(request.headers);
  if (isCtaRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, persisted: false, error: "Too many tracking requests." },
      { status: 429 }
    );
  }

  const parsed = await parseBoundedJson(request);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, persisted: false, error: parsed.error },
      { status: parsed.status }
    );
  }

  const body = parsed.data;
  const rawType = validateStrictStringField(body.type, 32);
  const type = rawType ? rawType.toLowerCase() : null;
  const ctaName = validateStrictStringField(body.ctaName, MAX_FIELD_LEN);
  const buttonLocation = validateStrictStringField(
    body.buttonLocation,
    MAX_FIELD_LEN
  );
  const pageName = validateStrictStringField(body.pageName, MAX_FIELD_LEN);
  const slug = validateStrictStringField(body.slug, MAX_FIELD_LEN);

  if (
    !type ||
    !ALLOWED_TYPES.has(type) ||
    !ctaName ||
    !buttonLocation ||
    !pageName ||
    !slug
  ) {
    return NextResponse.json(
      {
        ok: false,
        persisted: false,
        error:
          "All five string fields (type, ctaName, buttonLocation, pageName, slug) are required.",
      },
      { status: 400 }
    );
  }

  const modeCheck = resolveLeadStorageMode();
  if (!modeCheck.valid || modeCheck.mode !== "mongodb-crm") {
    return NextResponse.json({
      ok: true,
      persisted: false,
      trackingDisabled: true,
    });
  }

  try {
    await insertCtaEvent({
      type,
      ctaName,
      buttonLocation,
      pageName,
      slug,
    });
    return NextResponse.json({ ok: true, persisted: true });
  } catch {
    return NextResponse.json({ ok: true, persisted: false });
  }
}
