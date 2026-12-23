/**
 * Shared client-side lead submission service for all Ryan Clinic forms
 * (ConsultationPopupModal, ContactConsultationForm, NationalFooter).
 * Sends validated payloads to POST /api/leads and returns a consistent,
 * honest persistence result (never claiming saved unless server confirms).
 */

const REQUEST_TIMEOUT_MS = 12_000;

function collectAttribution() {
  if (typeof window === "undefined") {
    return { pagePath: "/", utm: {} };
  }

  const pagePath = window.location.pathname || "/";
  const params = new URLSearchParams(window.location.search || "");
  const utm = {};

  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ]) {
    const val = params.get(key);
    if (val) utm[key] = val.trim().slice(0, 150);
  }

  if (typeof document !== "undefined" && document.referrer) {
    utm.referrer = document.referrer.slice(0, 150);
  }

  return { pagePath, utm };
}

export async function submitLead(payload) {
  const { pagePath, utm } = collectAttribution();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        pagePath,
        utm,
      }),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok || data.ok === false) {
      return {
        ok: false,
        persisted: false,
        mode: data.mode || "error",
        error:
          data.error ||
          "Unable to submit your request right now. Please try again or contact us on WhatsApp.",
        fieldErrors: data.fieldErrors || {},
        whatsappUrl: data.whatsappUrl || "",
      };
    }

    return {
      ok: true,
      persisted: Boolean(data.persisted),
      duplicate: Boolean(data.duplicate),
      mode: data.mode || (data.persisted ? "webhook_persisted" : "whatsapp_handoff"),
      submissionId: data.submissionId || "",
      whatsappUrl: data.whatsappUrl || "",
      message: data.message || "",
    };
  } catch (err) {
    const isTimeout = err && err.name === "AbortError";
    return {
      ok: false,
      persisted: false,
      mode: isTimeout ? "timeout" : "network_error",
      error: isTimeout
        ? "The request timed out. Please try again or connect directly on WhatsApp."
        : "Network error while sending your request. Please try again or call +91-9911111247.",
      fieldErrors: {},
      whatsappUrl: "",
    };
  } finally {
    clearTimeout(timeout);
  }
}
