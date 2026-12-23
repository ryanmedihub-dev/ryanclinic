import "server-only";

export const DEFAULT_RYAN_CRM_API_URL =
  "https://www.ryanmedihub.com/api/leads/create";
export const CRM_TIMEOUT_MS = 15_000;
const MAX_CRM_RESPONSE_BYTES = 16_384;

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);
const FORBIDDEN_CRM_HOSTS = new Set([
  "clinicryan.com",
  "www.clinicryan.com",
  "ryanclinic.com",
  "www.ryanclinic.com",
]);

/**
 * Validates RYAN_CRM_API_URL (defaulting to https://www.ryanmedihub.com/api/leads/create)
 * and LEADS_API_KEY without exposing secret values.
 */
export function resolveCrmConfig() {
  const rawUrl = String(
    process.env.RYAN_CRM_API_URL || DEFAULT_RYAN_CRM_API_URL
  ).trim();
  const apiKey = String(process.env.LEADS_API_KEY || "").trim();

  if (!apiKey) {
    return {
      configured: false,
      valid: false,
      url: "",
      reason: "missing_leads_api_key",
    };
  }

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return {
      configured: true,
      valid: false,
      url: "",
      reason: "invalid_crm_url",
    };
  }

  if (parsed.username || parsed.password) {
    return {
      configured: true,
      valid: false,
      url: "",
      reason: "embedded_credentials_not_allowed",
    };
  }

  const isHttps = parsed.protocol === "https:";
  const isHttp = parsed.protocol === "http:";
  if (!isHttps && !isHttp) {
    return {
      configured: true,
      valid: false,
      url: "",
      reason: "invalid_crm_protocol",
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (FORBIDDEN_CRM_HOSTS.has(hostname)) {
    return {
      configured: true,
      valid: false,
      url: "",
      reason: "forbidden_crm_host",
    };
  }

  const isLoopback = LOOPBACK_HOSTS.has(hostname);
  const isProduction = process.env.NODE_ENV === "production";
  const allowLoopbackTest = process.env.RYAN_ALLOW_LOOPBACK_CRM === "1";

  if (isHttp && (!isLoopback || (isProduction && !allowLoopbackTest))) {
    return {
      configured: true,
      valid: false,
      url: "",
      reason: "http_crm_not_allowed",
    };
  }

  return {
    configured: true,
    valid: true,
    url: parsed.toString(),
    apiKey,
    reason: null,
  };
}

function extractCrmLeadId(parsedBody) {
  if (!parsedBody || typeof parsedBody !== "object") return null;
  const candidates = [
    parsedBody.lead?._id,
    parsedBody.lead?.id,
    parsedBody.leadId,
    parsedBody.id,
    parsedBody._id,
    parsedBody.data?.leadId,
    parsedBody.data?.id,
    parsedBody.data?._id,
  ];
  for (const val of candidates) {
    if (typeof val === "string" && val.trim()) {
      return val.trim().slice(0, 120);
    }
    if (typeof val === "number" && Number.isFinite(val)) {
      return String(val);
    }
  }
  return null;
}

async function readBoundedText(response, maxBytes = MAX_CRM_RESPONSE_BYTES) {
  if (!response.body || typeof response.body.getReader !== "function") {
    const text = await response.text();
    return text.slice(0, maxBytes);
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: false });
  let totalBytes = 0;
  let result = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          // Ignore cancel errors
        }
        break;
      }
      result += decoder.decode(value, { stream: true });
    }
  }
  result += decoder.decode();
  return result;
}

/**
 * Sends a single non-retried lead POST directly to Ryan Medi Hub CRM using
 * the exact 8-field contract:
 *   { name, phone, email, location, visitPlan, visitDate, remarks, tag }
 *
 * Never logs raw PII or the API key.
 * Distinguishes:
 *   - "synced"  (HTTP 2xx acknowledgement from CRM)
 *   - "failed"  (confirmed non-2xx rejection or unconfigured CRM)
 *   - "unknown" (timeout, network interruption, or unexpected 3xx redirect)
 */
export async function sendLeadToRyanCrm(crmPayload) {
  const config = resolveCrmConfig();
  if (!config.configured || !config.valid) {
    return {
      outcome: "failed",
      httpStatus: null,
      crmLeadId: null,
      errorCode: config.reason || "crm_not_configured",
    };
  }

  const body = {
    name: String(crmPayload?.name || ""),
    phone: String(crmPayload?.phone || ""),
    email: String(crmPayload?.email || ""),
    location: String(crmPayload?.location || ""),
    visitPlan: String(crmPayload?.visitPlan || ""),
    visitDate: String(crmPayload?.visitDate || ""),
    remarks: String(crmPayload?.remarks || ""),
    tag: String(crmPayload?.tag || "Form Leads"),
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CRM_TIMEOUT_MS);

  try {
    const response = await fetch(config.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": config.apiKey,
      },
      body: JSON.stringify(body),
      redirect: "manual",
      signal: controller.signal,
    });

    if (response.status >= 300 && response.status < 400) {
      try {
        await response.body?.cancel?.();
      } catch {
        // Ignore cancel errors
      }
      return {
        outcome: "unknown",
        httpStatus: response.status,
        crmLeadId: null,
        errorCode: "unexpected_crm_redirect",
      };
    }

    const rawText = await readBoundedText(response);
    let parsedBody = null;
    try {
      parsedBody = rawText ? JSON.parse(rawText) : null;
    } catch {
      parsedBody = null;
    }

    if (response.status >= 200 && response.status < 300) {
      const crmLeadId = extractCrmLeadId(parsedBody);
      if (parsedBody?.success === true && crmLeadId) {
        return {
          outcome: "synced",
          httpStatus: response.status,
          crmLeadId,
          errorCode: null,
        };
      }
      // Ambiguous 2xx (missing success:true or lead._id) -> conservative unknown_delivery
      return {
        outcome: "unknown",
        httpStatus: response.status,
        crmLeadId: null,
        errorCode: "ambiguous_crm_2xx_response",
      };
    }

    // Confirmed 4xx client/validation/auth rejection -> failed (lead not created)
    if (response.status >= 400 && response.status < 500) {
      return {
        outcome: "failed",
        httpStatus: response.status,
        crmLeadId: null,
        errorCode: `crm_http_${response.status}`,
      };
    }

    // Generic/ambiguous 5xx (including HTTP 500): CRM may have persisted before
    // failing a post-write step -> classify conservatively as unknown_delivery
    return {
      outcome: "unknown",
      httpStatus: response.status,
      crmLeadId: null,
      errorCode: `crm_http_${response.status}`,
    };
  } catch (err) {
    const timedOut = Boolean(
      controller.signal.aborted || (err && err.name === "AbortError")
    );
    return {
      outcome: "unknown",
      httpStatus: null,
      crmLeadId: null,
      errorCode: timedOut ? "crm_timeout" : "crm_network_error",
    };
  } finally {
    clearTimeout(timeout);
  }
}
