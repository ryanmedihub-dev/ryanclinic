/**
 * Independent server-side lead processing pipeline for ryanclinic.com.
 *
 * Phase A Architecture (Zero clinicryan.com runtime dependency):
 * - Write-first durable MongoDB persistence (`leads` collection) with unique
 *   `submissionId` idempotency and deterministic payload fingerprint conflict
 *   detection (`409` on conflicting reuse).
 * - If initial MongoDB write fails, CRM is NEVER called (`crm_only_success`
 *   is eliminated).
 * - Atomic MongoDB delivery claim (`pending` -> `processing`) prevents
 *   concurrent duplicate CRM posts.
 * - Direct server-to-server Ryan Medi Hub CRM integration (`src/lib/leads/crm.js`)
 *   using `RYAN_CRM_API_URL` and `x-api-key: LEADS_API_KEY`, with `redirect: "manual"`,
 *   15s timeout, and zero blind retries.
 * - Separate bounded process-local rate limiters for patient leads and CTA events.
 * - Privacy-safe post-lead WhatsApp URLs (zero patient PII in URL parameters).
 */

import "server-only";
import crypto from "node:crypto";
import {
  WHATSAPP_API_BASE,
  WHATSAPP_CONSULTATION_PHONE,
  isValidEmail,
  isValidPhoneNumber,
} from "./whatsappConsultation.js";
import {
  claimLeadForCrmDelivery,
  ensureLeadRecord,
  recordCrmOutcome,
} from "./leads/repository.js";
import { sendLeadToRyanCrm } from "./leads/crm.js";

export const MAX_REQUEST_BYTES = 16_384;

const LEAD_RATE_WINDOW_MS = 60_000;
const LEAD_MAX_REQUESTS_PER_WINDOW = 10;
const CTA_RATE_WINDOW_MS = 60_000;
const CTA_MAX_REQUESTS_PER_WINDOW = 60;
const MAX_CACHE_ENTRIES = 2_000;

const SUBMISSION_ID_PATTERN = /^[A-Za-z0-9._:-]{8,128}$/;
const CRM_ONLY_CONFIRMED_TTL_MS = 60_000;
const CRM_ONLY_UNKNOWN_TTL_MS = 30_000;

export const ALLOWED_LEAD_STORAGE_MODES = new Set(["crm-only", "mongodb-crm"]);

/**
 * Resolves and validates LEAD_STORAGE_MODE (`crm-only` | `mongodb-crm`).
 * Never silently falls back between modes if missing or invalid.
 */
export function resolveLeadStorageMode() {
  const raw = String(process.env.LEAD_STORAGE_MODE || "").trim().toLowerCase();
  if (!raw) {
    return { valid: false, mode: null, reason: "missing_lead_storage_mode" };
  }
  if (!ALLOWED_LEAD_STORAGE_MODES.has(raw)) {
    return { valid: false, mode: null, reason: "invalid_lead_storage_mode" };
  }
  return { valid: true, mode: raw, reason: null };
}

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

const leadIpRateMap = new Map();
const ctaIpRateMap = new Map();
const crmOnlyConfirmed = new Map();
const crmOnlyUnknown = new Map();
const crmOnlyInFlight = new Map();

function sweepTimedMap(map, ttlMs, now = Date.now()) {
  for (const [key, entry] of map.entries()) {
    if (now - entry.timestamp >= ttlMs) {
      map.delete(key);
    }
  }
}

function setBoundedTimed(map, key, value, ttlMs) {
  const now = Date.now();
  sweepTimedMap(map, ttlMs, now);
  if (map.has(key)) map.delete(key);
  while (map.size >= MAX_CACHE_ENTRIES) {
    const oldest = map.keys().next().value;
    if (oldest === undefined) break;
    map.delete(oldest);
  }
  map.set(key, { ...value, timestamp: now });
}

function checkRateLimit(map, ip, windowMs, maxRequests, now = Date.now()) {
  for (const [key, rec] of map.entries()) {
    if (now - rec.lastSeen >= windowMs) {
      map.delete(key);
    }
  }

  const existing = map.get(ip);
  const recent = existing
    ? existing.hits.filter((t) => now - t < windowMs)
    : [];

  if (recent.length >= maxRequests) {
    map.set(ip, { hits: recent, lastSeen: now });
    return true;
  }

  recent.push(now);
  if (!existing && map.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = map.keys().next().value;
    if (oldestKey !== undefined) map.delete(oldestKey);
  }
  map.set(ip, { hits: recent, lastSeen: now });
  return false;
}

export function isRateLimited(ip, now = Date.now()) {
  return checkRateLimit(
    leadIpRateMap,
    ip,
    LEAD_RATE_WINDOW_MS,
    LEAD_MAX_REQUESTS_PER_WINDOW,
    now
  );
}

export function isCtaRateLimited(ip, now = Date.now()) {
  return checkRateLimit(
    ctaIpRateMap,
    ip,
    CTA_RATE_WINDOW_MS,
    CTA_MAX_REQUESTS_PER_WINDOW,
    now
  );
}

export function getRateLimitStoreSizes() {
  const now = Date.now();
  for (const [key, rec] of leadIpRateMap.entries()) {
    if (now - rec.lastSeen >= LEAD_RATE_WINDOW_MS) leadIpRateMap.delete(key);
  }
  for (const [key, rec] of ctaIpRateMap.entries()) {
    if (now - rec.lastSeen >= CTA_RATE_WINDOW_MS) ctaIpRateMap.delete(key);
  }
  return {
    leadIps: leadIpRateMap.size,
    ctaIps: ctaIpRateMap.size,
  };
}

export function resetInternalStoresForTests() {
  leadIpRateMap.clear();
  ctaIpRateMap.clear();
  crmOnlyConfirmed.clear();
  crmOnlyUnknown.clear();
  crmOnlyInFlight.clear();
}

export function extractClientIp(requestHeaders) {
  if (!requestHeaders || typeof requestHeaders.get !== "function") {
    return "local";
  }
  const vercelForwarded = requestHeaders.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = requestHeaders.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = requestHeaders.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return "local";
}

export async function parseBoundedJson(request) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declared = Number(contentLengthHeader);
    if (Number.isFinite(declared) && declared > MAX_REQUEST_BYTES) {
      return { ok: false, status: 413, error: "Request payload too large." };
    }
  }

  let rawText = "";
  try {
    if (request.body && typeof request.body.getReader === "function") {
      const reader = request.body.getReader();
      const decoder = new TextDecoder("utf-8", { fatal: false });
      let totalBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > MAX_REQUEST_BYTES) {
            try {
              await reader.cancel();
            } catch {
              // Ignore stream cancel errors
            }
            return {
              ok: false,
              status: 413,
              error: "Request payload too large.",
            };
          }
          rawText += decoder.decode(value, { stream: true });
        }
      }
      rawText += decoder.decode();
    } else {
      rawText = await request.text();
      if (Buffer.byteLength(rawText, "utf8") > MAX_REQUEST_BYTES) {
        return { ok: false, status: 413, error: "Request payload too large." };
      }
    }
  } catch {
    return { ok: false, status: 400, error: "Unable to read request body." };
  }

  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, status: 400, error: "Invalid JSON object payload." };
    }
    return { ok: true, data: parsed };
  } catch {
    return { ok: false, status: 400, error: "Malformed JSON payload." };
  }
}

function parseOptionalString(value, fieldName, maxLen, fieldErrors) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string") {
    fieldErrors[fieldName] = `Invalid value for ${fieldName}.`;
    return "";
  }
  return value.trim().slice(0, maxLen);
}

export function normalizePhone(rawPhone) {
  return String(rawPhone || "")
    .trim()
    .replace(/[\s\-().]/g, "");
}

export function normalizeLocation(rawLocation) {
  const value = String(rawLocation || "").trim();
  if (!value) return "";
  if (ALLOWED_BRANCHES.has(value)) {
    return value.replace(/\s+Clinic$/i, "");
  }
  return value.slice(0, 140);
}

/**
 * Privacy-safe post-capture WhatsApp URLs.
 * NEVER includes patient name, phone, email, or personal remarks in URL params.
 */
export function buildSafePostLeadWhatsAppUrl({
  source = "",
  redirectVariant = "",
  consultationType = "",
} = {}) {
  const isGallery =
    redirectVariant === "gallery" ||
    String(source || "").toLowerCase().includes("gallery");

  const cleanType = String(consultationType || "").trim();
  const text = isGallery
    ? "Hi, I want a free hair transplant scalp analysis"
    : cleanType && cleanType !== "Other"
      ? `Hi, I just submitted a consultation request for ${cleanType} on ryanclinic.com.`
      : "Hi, I just submitted a consultation request on ryanclinic.com.";

  const params = new URLSearchParams({
    phone: WHATSAPP_CONSULTATION_PHONE,
    text,
  });
  return `${WHATSAPP_API_BASE}?${params.toString()}`;
}

function deterministicStringify(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => deterministicStringify(v)).join(",")}]`;
  }
  const keys = Object.keys(value).sort();
  return `{${keys
    .map((k) => `${JSON.stringify(k)}:${deterministicStringify(value[k])}`)
    .join(",")}}`;
}

export function computePayloadFingerprint(endpointPath, crmPayload) {
  return crypto
    .createHash("sha256")
    .update(deterministicStringify({ endpointPath, crmPayload }))
    .digest("hex");
}

function validateAndNormalizeLead(endpointPath, body) {
  const fieldErrors = {};

  const rawName = body?.name !== undefined ? body.name : body?.fullName;
  const rawPhone = body?.phone;
  const rawEmail = body?.email;

  const name = parseOptionalString(rawName, "name", 80, fieldErrors);
  const phoneStr = parseOptionalString(rawPhone, "phone", 32, fieldErrors);
  const email = parseOptionalString(rawEmail, "email", 120, fieldErrors);

  if (!fieldErrors.name && (name.length < 2 || name.length > 80)) {
    fieldErrors.name = "Please enter your full name (2–80 characters).";
  }
  if (fieldErrors.name) {
    fieldErrors.fullName = fieldErrors.name;
  }

  if (!fieldErrors.email && email && !isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const phone = normalizePhone(phoneStr);
  if (!fieldErrors.phone && !isValidPhoneNumber(phoneStr)) {
    fieldErrors.phone =
      "Enter a valid 10-digit Indian mobile number or international number with country code.";
  }

  const clientSource = parseOptionalString(
    body?.source,
    "source",
    64,
    fieldErrors
  );
  const redirectVariant = parseOptionalString(
    body?.redirectVariant,
    "redirectVariant",
    32,
    fieldErrors
  );
  const pagePath = parseOptionalString(
    body?.pagePath,
    "pagePath",
    160,
    fieldErrors
  );
  const doctor = parseOptionalString(body?.doctor, "doctor", 100, fieldErrors);

  const rawSubmissionId = parseOptionalString(
    body?.submissionId,
    "submissionId",
    128,
    fieldErrors
  );
  if (rawSubmissionId && !SUBMISSION_ID_PATTERN.test(rawSubmissionId)) {
    fieldErrors.submissionId = "Invalid submissionId format.";
  }

  let endpointSource = "google-leads";
  let tag = "Google Leads";
  let location = "";
  let visitPlan = "";
  let visitDate = "";
  let remarks = "";
  let service = "";

  if (endpointPath === "/api/book-consult") {
    endpointSource = "book-consult";
    tag = "Form Leads";
    location = normalizeLocation(
      parseOptionalString(
        body?.city ?? body?.branch ?? body?.location,
        "city",
        140,
        fieldErrors
      )
    );
    visitDate = parseOptionalString(
      body?.date ?? body?.visitDate,
      "date",
      60,
      fieldErrors
    );
    visitPlan = parseOptionalString(
      body?.visit ?? body?.visitPlan,
      "visit",
      120,
      fieldErrors
    );
    const rawNotes = parseOptionalString(
      body?.notes ?? body?.remarks ?? body?.message,
      "notes",
      600,
      fieldErrors
    );
    remarks = [
      rawNotes || null,
      doctor ? `Doctor: ${doctor}` : null,
      pagePath ? `Page: ${pagePath}` : null,
    ]
      .filter(Boolean)
      .join(" | ")
      .slice(0, 700);
  } else if (endpointPath === "/api/send-to-sheet") {
    endpointSource = "send-to-sheet";
    tag = "Form Leads";
    location = normalizeLocation(
      parseOptionalString(
        body?.location ?? body?.branch ?? body?.city,
        "location",
        140,
        fieldErrors
      )
    );
    visitDate = parseOptionalString(
      body?.visitDate ?? body?.date,
      "visitDate",
      60,
      fieldErrors
    );
    visitPlan = parseOptionalString(
      body?.visit ?? body?.visitPlan,
      "visit",
      120,
      fieldErrors
    );
    const rawRemarks = parseOptionalString(
      body?.remarks ?? body?.notes ?? body?.message,
      "remarks",
      600,
      fieldErrors
    );
    remarks = [
      rawRemarks || null,
      doctor ? `Doctor: ${doctor}` : null,
      pagePath ? `Page: ${pagePath}` : null,
    ]
      .filter(Boolean)
      .join(" | ")
      .slice(0, 700);
  } else {
    // POST /api/leads
    endpointSource = "google-leads";
    tag = "Google Leads";
    location = normalizeLocation(
      parseOptionalString(
        body?.location ?? body?.branch ?? body?.city,
        "location",
        140,
        fieldErrors
      )
    );
    if (!location && clientSource === "website-popup") {
      location = `Website Popup (${pagePath || "Page"})`;
    }

    service = parseOptionalString(
      body?.service ?? body?.consultationType,
      "service",
      120,
      fieldErrors
    );
    const rawMessage = parseOptionalString(
      body?.message ?? body?.remarks,
      "message",
      600,
      fieldErrors
    );
    remarks = [
      service ? `Service: ${service}` : null,
      rawMessage || null,
      doctor ? `Doctor: ${doctor}` : null,
      pagePath ? `Page: ${pagePath}` : null,
    ]
      .filter(Boolean)
      .join(" | ")
      .slice(0, 700);
  }

  const crmPayload = {
    name,
    phone,
    email,
    location,
    visitPlan,
    visitDate,
    remarks,
    tag,
  };

  const leadDoc = {
    endpointPath,
    source: endpointSource,
    clientSource: clientSource || endpointSource,
    pagePath,
    doctor,
    service,
    name,
    phone,
    email,
    location,
    visitPlan,
    visitDate,
    remarks,
    tag,
  };

  return {
    fieldErrors,
    submissionId: rawSubmissionId || crypto.randomUUID(),
    clientSource,
    redirectVariant,
    crmPayload,
    leadDoc,
  };
}

/**
 * Write-first independent lead processor:
 * 1. Honeypot & rate-limit checks
 * 2. Strict validation & endpoint-specific normalization
 * 3. Durable MongoDB insert with unique `submissionId` & fingerprint conflict check
 * 4. Atomic MongoDB delivery claim (`pending` -> `processing`)
 * 5. Direct Ryan Medi Hub CRM POST (never called if DB write fails)
 * 6. Durable MongoDB CRM status update (`synced` | `failed` | `unknown`)
 */
export async function processLeadSubmission(
  body,
  { ip = "local", endpointPath = "/api/leads" } = {}
) {
  // 1. Honeypot check
  const honeypot =
    (typeof body?.website === "string" && body.website.trim()) ||
    (typeof body?.company === "string" && body.company.trim()) ||
    (typeof body?.hp_field === "string" && body.hp_field.trim());
  if (honeypot) {
    return {
      httpStatus: 200,
      payload: {
        ok: false,
        success: false,
        persisted: false,
        saved: false,
        sent: false,
        deliveryStatus: "ignored",
        message: "Submission ignored.",
      },
    };
  }

  // 2. Rate limiting
  if (isRateLimited(ip)) {
    return {
      httpStatus: 429,
      payload: {
        ok: false,
        success: false,
        persisted: false,
        saved: false,
        sent: false,
        deliveryStatus: "rate_limited",
        error:
          "Too many consultation requests from this network. Please wait a minute or reach us directly on WhatsApp.",
      },
    };
  }

  // 3. Validate operating mode before persistence/CRM
  const modeCheck = resolveLeadStorageMode();
  if (!modeCheck.valid) {
    return {
      httpStatus: 503,
      payload: {
        ok: false,
        success: false,
        persisted: false,
        saved: false,
        sent: false,
        deliveryStatus: "confirmed_failure",
        error:
          "Lead delivery service is not configured right now. Please contact our desk directly on WhatsApp or +91-9911111247.",
      },
    };
  }

  // 4. Validate & normalize
  const {
    fieldErrors,
    submissionId,
    clientSource,
    redirectVariant,
    crmPayload,
    leadDoc,
  } = validateAndNormalizeLead(endpointPath, body);

  if (Object.keys(fieldErrors).length > 0) {
    return {
      httpStatus: 400,
      payload: {
        ok: false,
        success: false,
        persisted: false,
        saved: false,
        sent: false,
        deliveryStatus: "validation_error",
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
    };
  }

  const whatsappUrl = buildSafePostLeadWhatsAppUrl({
    source: clientSource,
    redirectVariant,
    consultationType: leadDoc.service,
  });
  const payloadFingerprint = computePayloadFingerprint(endpointPath, crmPayload);

  // Branch A: Direct CRM-only mode (ZERO MongoDB calls)
  if (modeCheck.mode === "crm-only") {
    const now = Date.now();
    sweepTimedMap(crmOnlyConfirmed, CRM_ONLY_CONFIRMED_TTL_MS, now);
    sweepTimedMap(crmOnlyUnknown, CRM_ONLY_UNKNOWN_TTL_MS, now);

    const confirmedHit = crmOnlyConfirmed.get(submissionId);
    if (confirmedHit) {
      if (confirmedHit.payloadFingerprint !== payloadFingerprint) {
        return {
          httpStatus: 409,
          payload: {
            ok: false,
            success: false,
            persisted: false,
            saved: false,
            sent: false,
            deliveryStatus: "idempotency_conflict",
            submissionId,
            error:
              "This submission identifier was already used for a different request. Please submit a new consultation request.",
            whatsappUrl,
          },
        };
      }
      return {
        httpStatus: 200,
        payload: {
          ok: true,
          success: true,
          persisted: true,
          saved: false,
          sent: true,
          duplicate: true,
          deliveryStatus: "crm_only_success",
          crmStatus: "synced",
          submissionId,
          whatsappUrl,
          message:
            "Your consultation request has already been received by Ryan Clinic. Our team will contact you shortly.",
        },
      };
    }

    const unknownHit = crmOnlyUnknown.get(submissionId);
    if (unknownHit) {
      if (unknownHit.payloadFingerprint !== payloadFingerprint) {
        return {
          httpStatus: 409,
          payload: {
            ok: false,
            success: false,
            persisted: false,
            saved: false,
            sent: false,
            deliveryStatus: "idempotency_conflict",
            submissionId,
            error:
              "This submission identifier was already used for a different request. Please submit a new consultation request.",
            whatsappUrl,
          },
        };
      }
      return {
        httpStatus: 502,
        payload: {
          ok: false,
          success: false,
          persisted: false,
          saved: false,
          sent: false,
          suppressedDuplicate: true,
          deliveryStatus: "unknown_delivery",
          crmStatus: "unknown",
          submissionId,
          error:
            "We could not confirm whether your previous request was received. Please avoid submitting repeatedly and contact our desk on WhatsApp or +91-9911111247.",
          whatsappUrl,
        },
      };
    }

    const inFlight = crmOnlyInFlight.get(submissionId);
    if (inFlight) {
      if (inFlight.payloadFingerprint !== payloadFingerprint) {
        return {
          httpStatus: 409,
          payload: {
            ok: false,
            success: false,
            persisted: false,
            saved: false,
            sent: false,
            deliveryStatus: "idempotency_conflict",
            submissionId,
            error:
              "This submission identifier is already in use for a different request.",
            whatsappUrl,
          },
        };
      }
      const shared = await inFlight.promise;
      return {
        httpStatus: shared.httpStatus,
        payload: { ...shared.payload, duplicate: true, whatsappUrl },
      };
    }

    const execPromise = (async () => {
      const crmResult = await sendLeadToRyanCrm(crmPayload);

      if (crmResult.outcome === "synced") {
        setBoundedTimed(
          crmOnlyConfirmed,
          submissionId,
          { payloadFingerprint },
          CRM_ONLY_CONFIRMED_TTL_MS
        );
        return {
          httpStatus: 200,
          payload: {
            ok: true,
            success: true,
            persisted: true,
            saved: false,
            sent: true,
            deliveryStatus: "crm_only_success",
            crmStatus: "synced",
            submissionId,
            whatsappUrl,
            message:
              "Your consultation request has been received by Ryan Clinic. Our team will contact you shortly.",
          },
        };
      }

      if (crmResult.outcome === "failed") {
        return {
          httpStatus: 502,
          payload: {
            ok: false,
            success: false,
            persisted: false,
            saved: false,
            sent: false,
            deliveryStatus: "confirmed_failure",
            crmStatus: "failed",
            submissionId,
            error:
              "We could not submit your consultation request right now. Please try again or reach our desk directly on WhatsApp or +91-9911111247.",
            whatsappUrl,
          },
        };
      }

      // Uncertain CRM delivery (timeout / network error / unexpected 3xx redirect)
      setBoundedTimed(
        crmOnlyUnknown,
        submissionId,
        { payloadFingerprint },
        CRM_ONLY_UNKNOWN_TTL_MS
      );
      return {
        httpStatus: crmResult.errorCode === "crm_timeout" ? 504 : 502,
        payload: {
          ok: false,
          success: false,
          persisted: false,
          saved: false,
          sent: false,
          deliveryStatus: "unknown_delivery",
          crmStatus: "unknown",
          submissionId,
          error:
            "We could not confirm whether your request was received. Please avoid submitting repeatedly and contact our desk directly on WhatsApp or +91-9911111247.",
          whatsappUrl,
        },
      };
    })();

    crmOnlyInFlight.set(submissionId, {
      payloadFingerprint,
      promise: execPromise,
    });
    try {
      return await execPromise;
    } finally {
      crmOnlyInFlight.delete(submissionId);
    }
  }

  // Branch B: mongodb-crm mode (preserved Phase A write-first durable persistence)
  let ensureResult;
  try {
    ensureResult = await ensureLeadRecord({
      submissionId,
      payloadFingerprint,
      leadDoc,
    });
  } catch {
    // Database write failed -> DO NOT call CRM; return honest failure
    return {
      httpStatus: 503,
      payload: {
        ok: false,
        success: false,
        persisted: false,
        saved: false,
        sent: false,
        deliveryStatus: "confirmed_failure",
        submissionId,
        error:
          "We could not save your consultation request right now. Please try again or reach our desk directly on WhatsApp or +91-9911111247.",
        whatsappUrl,
      },
    };
  }

  if (ensureResult.status === "conflict") {
    return {
      httpStatus: 409,
      payload: {
        ok: false,
        success: false,
        persisted: false,
        saved: false,
        sent: false,
        deliveryStatus: "idempotency_conflict",
        submissionId,
        error:
          "This submission identifier was already used for a different request. Please submit a new consultation request.",
        whatsappUrl,
      },
    };
  }

  if (ensureResult.status === "existing") {
    const existing = ensureResult.lead;
    if (existing.crmStatus === "synced") {
      return {
        httpStatus: 200,
        payload: {
          ok: true,
          success: true,
          persisted: true,
          saved: true,
          sent: true,
          duplicate: true,
          deliveryStatus: "complete_success",
          crmStatus: "synced",
          submissionId,
          whatsappUrl,
          message:
            "Your consultation request has already been received by Ryan Clinic. Our team will contact you shortly.",
        },
      };
    }

    if (
      existing.crmStatus === "processing" ||
      existing.crmStatus === "unknown"
    ) {
      return {
        httpStatus: 200,
        payload: {
          ok: true,
          success: true,
          persisted: true,
          saved: true,
          sent: false,
          duplicate: true,
          deliveryStatus: "local_only_success",
          crmStatus: existing.crmStatus,
          submissionId,
          whatsappUrl,
          message:
            "Your consultation request has been saved by Ryan Clinic. Our team will contact you shortly.",
        },
      };
    }
  }

  // 5. Atomic claim before CRM call (only one caller wins the claim)
  let claimResult;
  try {
    claimResult = await claimLeadForCrmDelivery(submissionId, {
      allowRetryFailed: ensureResult.status === "existing",
    });
  } catch {
    return {
      httpStatus: 200,
      payload: {
        ok: true,
        success: true,
        persisted: true,
        saved: true,
        sent: false,
        deliveryStatus: "local_only_success",
        crmStatus: "pending",
        submissionId,
        whatsappUrl,
        message:
          "Your consultation request has been received by Ryan Clinic. Our team will contact you shortly.",
      },
    };
  }

  if (!claimResult.claimed) {
    const isSynced = claimResult.lead?.crmStatus === "synced";
    return {
      httpStatus: 200,
      payload: {
        ok: true,
        success: true,
        persisted: true,
        saved: true,
        sent: isSynced,
        duplicate: true,
        deliveryStatus: isSynced ? "complete_success" : "local_only_success",
        crmStatus: claimResult.lead?.crmStatus || "processing",
        submissionId,
        whatsappUrl,
        message:
          "Your consultation request has been received by Ryan Clinic. Our team will contact you shortly.",
      },
    };
  }

  // 6. Direct Ryan Medi Hub CRM delivery (single attempt, no blind retries)
  const crmResult = await sendLeadToRyanCrm(crmPayload);

  // 7. Record CRM outcome in MongoDB (never retry CRM if DB update fails)
  try {
    await recordCrmOutcome(submissionId, claimResult.claimToken, {
      crmStatus: crmResult.outcome,
      crmHttpStatus: crmResult.httpStatus,
      crmLeadId: crmResult.crmLeadId,
      errorCode: crmResult.errorCode,
    });
  } catch {
    // Lead is already durably stored; do NOT retry CRM.
  }

  const synced = crmResult.outcome === "synced";

  return {
    httpStatus: 200,
    payload: {
      ok: true,
      success: true,
      persisted: true,
      saved: true,
      sent: synced,
      duplicate: ensureResult.status === "existing",
      deliveryStatus: synced ? "complete_success" : "local_only_success",
      crmStatus: crmResult.outcome,
      submissionId,
      whatsappUrl,
      message:
        "Your consultation request has been received by Ryan Clinic. Our team will contact you shortly.",
    },
  };
}
