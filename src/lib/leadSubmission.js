/**
 * Shared client-side lead submission service for Ryan Clinic forms.
 *
 * Phase A Idempotency:
 * - Generates a stable client `submissionId` per intentional submission
 *   (retained across retries of the exact same form payload, regenerated when
 *   fields change or after a confirmed submission completes).
 * - Coordinated timeout: 24s client deadline > 15s server CRM timeout so the
 *   browser receives the server's structured confirmation or failure status.
 */

const REQUEST_TIMEOUT_MS = 24_000;
const activeSubmissionIds = new Map();

export function createSubmissionId() {
  if (
    typeof globalThis !== "undefined" &&
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID === "function"
  ) {
    return globalThis.crypto.randomUUID();
  }
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

function buildPayloadAttemptKey(endpoint, payload, pagePath) {
  const normalized = {};
  for (const key of Object.keys(payload || {}).sort()) {
    if (key === "submissionId") continue;
    normalized[key] = payload[key];
  }
  normalized.pagePath = pagePath;
  return `${endpoint}::${JSON.stringify(normalized)}`;
}

export async function submitLead(payload, { endpoint = "/api/leads" } = {}) {
  const pagePath =
    typeof window !== "undefined" ? window.location.pathname || "/" : "/";

  const attemptKey = buildPayloadAttemptKey(endpoint, payload, pagePath);
  const submissionId =
    (typeof payload?.submissionId === "string" && payload.submissionId.trim()) ||
    activeSubmissionIds.get(attemptKey) ||
    createSubmissionId();

  activeSubmissionIds.set(attemptKey, submissionId);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        submissionId,
        pagePath,
      }),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));

    // Honeypot ignored response must never render as confirmed patient success
    if (data.deliveryStatus === "ignored") {
      activeSubmissionIds.delete(attemptKey);
      return {
        ok: false,
        persisted: false,
        saved: false,
        sent: false,
        deliveryStatus: "ignored",
        error: "Unable to process this request. Please contact our clinic directly.",
        fieldErrors: {},
        whatsappUrl: "",
      };
    }

    const persisted =
      res.ok &&
      data.ok === true &&
      data.success === true &&
      data.persisted === true &&
      (data.saved === true || data.sent === true);

    if (!persisted) {
      const deliveryStatus =
        data.deliveryStatus ||
        (res.status === 400
          ? "validation_error"
          : res.status === 409
            ? "idempotency_conflict"
            : res.status === 429
              ? "rate_limited"
              : "unknown_delivery");

      if (deliveryStatus === "idempotency_conflict") {
        activeSubmissionIds.delete(attemptKey);
      }

      const defaultError =
        deliveryStatus === "unknown_delivery"
          ? "We could not confirm whether your request was received. Please avoid submitting repeatedly and contact our desk on WhatsApp or +91-9911111247."
          : "We could not save your consultation request right now. Please try again or contact our desk on WhatsApp or +91-9911111247.";

      return {
        ok: false,
        persisted: false,
        saved: typeof data.saved === "boolean" ? data.saved : null,
        sent: typeof data.sent === "boolean" ? data.sent : null,
        deliveryStatus,
        submissionId,
        suppressedDuplicate: Boolean(data.suppressedDuplicate),
        error: data.error || defaultError,
        fieldErrors: data.fieldErrors || {},
        whatsappUrl: data.whatsappUrl || "",
      };
    }

    activeSubmissionIds.delete(attemptKey);

    return {
      ok: true,
      persisted: true,
      saved: Boolean(data.saved),
      sent: Boolean(data.sent),
      duplicate: Boolean(data.duplicate),
      deliveryStatus: data.deliveryStatus || "complete_success",
      crmStatus: data.crmStatus || (data.sent ? "synced" : "pending"),
      submissionId: data.submissionId || submissionId,
      whatsappUrl: data.whatsappUrl || "",
      message:
        data.message ||
        "Your consultation request has been received by Ryan Clinic. Our team will contact you shortly.",
    };
  } catch (err) {
    const isTimeout = Boolean(err && err.name === "AbortError");
    return {
      ok: false,
      persisted: false,
      saved: null,
      sent: null,
      deliveryStatus: "unknown_delivery",
      submissionId,
      error: isTimeout
        ? "The request timed out before confirmation was received. Your request may still have been received — please avoid submitting repeatedly and contact our desk on WhatsApp or +91-9911111247."
        : "A network interruption occurred before confirmation was received. Your request may still have been received — please contact our desk on WhatsApp or +91-9911111247.",
      fieldErrors: {},
      whatsappUrl: "",
    };
  } finally {
    clearTimeout(timeout);
  }
}
