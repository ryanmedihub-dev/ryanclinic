import { NextResponse } from "next/server";
import { buildWhatsAppUrl } from "@/data/homeData";

const ALLOWED_LOCATIONS = new Set(["Delhi", "Mumbai", "Hyderabad", "Gurgaon", "Noida"]);
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip) || [];
  const recent = entry.filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export async function POST(request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many requests. Please wait a minute or call +91-9911111247.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check
    if (body?.website && String(body.website).trim().length > 0) {
      return NextResponse.json({ ok: true, persisted: false, mode: "ignored" });
    }

    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").replace(/[\s-]/g, "");
    const location = ALLOWED_LOCATIONS.has(body?.location)
      ? body.location
      : "Delhi";

    const fieldErrors = {};
    if (name.length < 2 || name.length > 80) {
      fieldErrors.name = "Please enter your full name (2–80 characters).";
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (!/^\+?[0-9]{10,15}$/.test(phone)) {
      fieldErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // No database is configured in this local repository.
    // Return an honest WhatsApp handoff URL rather than falsely claiming DB storage.
    const summaryLines = [
      "Hi, I would like to request a callback for a hair transplant consultation.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Preferred Branch: ${location}`,
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppUrl(summaryLines.join("\n"));

    return NextResponse.json({
      ok: true,
      persisted: false,
      mode: "whatsapp_handoff",
      whatsappUrl,
      message:
        "Your details have been validated. No lead database is connected in this environment yet — click below to send your callback request directly to Ryan Clinic on WhatsApp.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
