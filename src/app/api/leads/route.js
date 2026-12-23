import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  WHATSAPP_API_BASE,
  WHATSAPP_CONSULTATION_PHONE,
  isValidEmail,
  isValidPhoneNumber,
} from "@/lib/whatsappConsultation";

const ALLOWED_BRANCHES = new Set([
  "Delhi",
  "Delhi Clinic",
  "Mumbai",
  "Mumbai Clinic",
  "Hyderabad",
  "Hyderabad Clinic",
  "Gurgaon",
  "Gurgaon Clinic",
  "Noida",
  "Noida Clinic",
  "Online / Teleconsultation",
]);

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;
const DEDUPE_WINDOW_MS = 60_000;
const WEBHOOK_TIMEOUT_MS = 8_000;

const ipHits = new Map();
const recentSubmissions = new Map();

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

function getDuplicateSubmission(dedupeKey) {
  const now = Date.now();
  for (const [k, record] of recentSubmissions.entries()) {
    if (now - record.timestamp >= DEDUPE_WINDOW_MS) {
      recentSubmissions.delete(k);
    }
  }
  return recentSubmissions.get(dedupeKey) || null;
}

function normalizeBranch(rawBranch) {
  const value = String(rawBranch || "").trim();
  if (!value) return "";
  if (ALLOWED_BRANCHES.has(value)) {
    return value.replace(/\s+Clinic$/i, "");
  }
  return "";
}

function buildLeadWhatsAppUrl({
  name,
  phone,
  email,
  branch,
  service,
  message,
}) {
  const lines = [
    "Hi, I just submitted a consultation request on clinicryan.com.",
    `Name: ${name}`,
    `Phone: ${phone}`,
  ];
  if (email) lines.push(`Email: ${email}`);
  if (branch) lines.push(`Preferred Branch: ${branch}`);
  if (service) lines.push(`Consultation Type: ${service}`);
  if (message) lines.push(`Message: ${message}`);

  const params = new URLSearchParams({
    phone: WHATSAPP_CONSULTATION_PHONE,
    text: lines.join("\n"),
  });
  return `${WHATSAPP_API_BASE}?${params.toString()}`;
}

function sanitizeAttribution(rawUtm) {
  if (!rawUtm || typeof rawUtm !== "object") return {};
  const allowedKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "referrer",
  ];
  const out = {};
  for (const key of allowedKeys) {
    const val = String(rawUtm[key] || "").trim().slice(0, 150);
    if (val) out[key] = val;
  }
  return out;
}

async function deliverToWebhook(webhookUrl, webhookSecret, payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

  try {
    const headers = { "Content-Type": "application/json" };
    if (webhookSecret) {
      headers["X-RyanClinic-Webhook-Secret"] = webhookSecret;
    }

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const contentType = res.headers.get("content-type") || "";
    let body = null;
    if (contentType.includes("application/json")) {
      body = await res.json().catch(() => null);
    }

    const explicitFailure =
      body && (body.ok === false || body.success === false);

    if (!res.ok || explicitFailure) {
      return { delivered: false, status: res.status };
    }

    return { delivered: true, status: res.status };
  } catch {
    return { delivered: false, status: 504 };
  } finally {
    clearTimeout(timeout);
  }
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
          success: false,
          persisted: false,
          error:
            "Too many requests. Please wait a minute or call +91-9911111247.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot spam trap
    if (body?.website && String(body.website).trim().length > 0) {
      return NextResponse.json({
        ok: true,
        success: true,
        persisted: false,
        mode: "ignored",
      });
    }

    const name = String(body?.name || body?.fullName || "").trim();
    const email = String(body?.email || "").trim();
    const rawPhone = String(body?.phone || "").trim();
    const normalizedPhone = rawPhone.replace(/[\s\-().]/g, "");
    const branch = normalizeBranch(body?.branch || body?.location);
    const service = String(
      body?.consultationType || body?.service || ""
    )
      .trim()
      .slice(0, 120);
    const message = String(body?.message || "").trim().slice(0, 600);
    const source = String(body?.source || "website-form")
      .trim()
      .slice(0, 64);
    const pagePath = String(body?.pagePath || "/")
      .trim()
      .slice(0, 160);
    const utm = sanitizeAttribution(body?.utm);

    const fieldErrors = {};
    if (name.length < 2 || name.length > 80) {
      fieldErrors.name = "Please enter your full name (2–80 characters).";
      fieldErrors.fullName = fieldErrors.name;
    }
    if (email && !isValidEmail(email)) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (!isValidPhoneNumber(rawPhone)) {
      fieldErrors.phone =
        "Enter a valid 10-digit Indian mobile number or international number with country code.";
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          success: false,
          persisted: false,
          error: "Please correct the highlighted fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const whatsappUrl = buildLeadWhatsAppUrl({
      name,
      phone: normalizedPhone,
      email,
      branch,
      service,
      message,
    });

    const dedupeKey = `${normalizedPhone}|${source}|${service.toLowerCase()}`;
    const existing = getDuplicateSubmission(dedupeKey);
    if (existing) {
      return NextResponse.json({
        ok: true,
        success: true,
        persisted: existing.persisted,
        duplicate: true,
        mode: existing.mode,
        submissionId: existing.submissionId,
        whatsappUrl,
        message: existing.message,
      });
    }

    const submissionId = crypto.randomUUID();
    const submittedAt = new Date().toISOString();
    const webhookUrl = String(process.env.LEADS_WEBHOOK_URL || "").trim();
    const webhookSecret = String(process.env.LEADS_WEBHOOK_SECRET || "").trim();

    if (webhookUrl) {
      const leadPayload = {
        submissionId,
        submittedAt,
        name,
        phone: normalizedPhone,
        email,
        branch: branch || "Not specified",
        location: branch || "Not specified",
        service: service || "Hair Loss Consultation",
        message,
        source,
        pagePath,
        ...utm,
      };

      const delivery = await deliverToWebhook(
        webhookUrl,
        webhookSecret,
        leadPayload
      );

      if (!delivery.delivered) {
        return NextResponse.json(
          {
            ok: false,
            success: false,
            persisted: false,
            mode: "delivery_failed",
            whatsappUrl,
            error:
              "We could not save your consultation request right now. Please try again or continue directly on WhatsApp.",
          },
          { status: 502 }
        );
      }

      const successMessage =
        "Your consultation request has been received by Ryan Clinic. Our team will reach out shortly.";
      recentSubmissions.set(dedupeKey, {
        timestamp: Date.now(),
        persisted: true,
        mode: "webhook_persisted",
        submissionId,
        message: successMessage,
      });

      return NextResponse.json({
        ok: true,
        success: true,
        persisted: true,
        mode: "webhook_persisted",
        submissionId,
        whatsappUrl,
        message: successMessage,
      });
    }

    // No external persistence destination configured yet.
    // Return an honest WhatsApp handoff response rather than falsely claiming persistence.
    const handoffMessage =
      "Your details are validated. Automated lead storage is not configured in this environment yet — please send the prefilled WhatsApp message below so our clinic team receives your request.";

    recentSubmissions.set(dedupeKey, {
      timestamp: Date.now(),
      persisted: false,
      mode: "whatsapp_handoff",
      submissionId,
      message: handoffMessage,
    });

    return NextResponse.json({
      ok: true,
      success: true,
      persisted: false,
      mode: "whatsapp_handoff",
      submissionId,
      whatsappUrl,
      message: handoffMessage,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        success: false,
        persisted: false,
        error: "Invalid request payload.",
      },
      { status: 400 }
    );
  }
}
