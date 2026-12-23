/**
 * Safe CRM lead reconciliation utility for ryanclinic.com.
 *
 * Defaults to DRY-RUN mode. Requires explicit `--execute` to send leads to CRM.
 *
 * Safety rules:
 * - Only eligible for `crmStatus` in ["pending", "failed"] with `crmAttempts < maxAttempts`.
 * - Uses atomic `findOneAndUpdate` delivery claims (`pending|failed` -> `processing`).
 * - NEVER retries `synced`, `unknown`, or `processing` (including abandoned processing claims).
 * - Prints zero patient PII and zero credentials.
 *
 * Usage:
 *   Dry-run:  MONGO_URL="..." MONGO_DB_NAME="..." node scripts/reconcile-crm-leads.mjs
 *   Execute:  MONGO_URL="..." MONGO_DB_NAME="..." LEADS_API_KEY="..." node scripts/reconcile-crm-leads.mjs --execute --limit=25
 */

import crypto from "node:crypto";
import { MongoClient } from "mongodb";

const LEADS_COLLECTION = "leads";
const DEFAULT_CRM_URL = "https://www.ryanmedihub.com/api/leads/create";
const DEFAULT_LIMIT = 25;
const DEFAULT_MAX_ATTEMPTS = 5;
const CLAIM_LEASE_MS = 60_000;
const CRM_TIMEOUT_MS = 15_000;

function parseArgs(argv) {
  const args = {
    execute: false,
    limit: DEFAULT_LIMIT,
    maxAttempts: DEFAULT_MAX_ATTEMPTS,
  };
  for (const token of argv) {
    if (token === "--execute") {
      args.execute = true;
    } else if (token.startsWith("--limit=")) {
      const n = Number(token.slice("--limit=".length));
      if (Number.isInteger(n) && n > 0 && n <= 200) args.limit = n;
    } else if (token.startsWith("--max-attempts=")) {
      const n = Number(token.slice("--max-attempts=".length));
      if (Number.isInteger(n) && n > 0 && n <= 20) args.maxAttempts = n;
    }
  }
  return args;
}

function requireEnv(name) {
  const value = String(process.env[name] || "").trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function postToCrm(crmUrl, apiKey, lead) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CRM_TIMEOUT_MS);

  try {
    const res = await fetch(crmUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        name: String(lead.name || ""),
        phone: String(lead.phone || ""),
        email: String(lead.email || ""),
        location: String(lead.location || ""),
        visitPlan: String(lead.visitPlan || ""),
        visitDate: String(lead.visitDate || ""),
        remarks: String(lead.remarks || ""),
        tag: String(lead.tag || "Form Leads"),
      }),
      redirect: "manual",
      signal: controller.signal,
    });

    if (res.status >= 300 && res.status < 400) {
      await res.body?.cancel?.().catch(() => {});
      return { outcome: "unknown", httpStatus: res.status, errorCode: "unexpected_crm_redirect" };
    }

    const rawText = await res.text();
    let parsed = null;
    try {
      parsed = rawText ? JSON.parse(rawText) : null;
    } catch {
      parsed = null;
    }

    if (res.status >= 200 && res.status < 300) {
      const crmLeadId =
        parsed?.leadId || parsed?.id || parsed?._id || parsed?.data?.id || null;
      return {
        outcome: "synced",
        httpStatus: res.status,
        crmLeadId: crmLeadId ? String(crmLeadId).slice(0, 120) : null,
        errorCode: null,
      };
    }

    return {
      outcome: "failed",
      httpStatus: res.status,
      crmLeadId: null,
      errorCode: `crm_http_${res.status}`,
    };
  } catch (err) {
    const timedOut = Boolean(controller.signal.aborted || err?.name === "AbortError");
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

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const mongoUrl = requireEnv("MONGO_URL");
  const dbName = requireEnv("MONGO_DB_NAME");
  const crmUrl = String(process.env.RYAN_CRM_API_URL || DEFAULT_CRM_URL).trim();
  const apiKey = opts.execute ? requireEnv("LEADS_API_KEY") : "";

  const client = new MongoClient(mongoUrl, {
    connectTimeoutMS: 8_000,
    serverSelectionTimeoutMS: 8_000,
  });

  try {
    await client.connect();
    const db = client.db(dbName);
    const leads = db.collection(LEADS_COLLECTION);

    const eligibleFilter = {
      crmStatus: { $in: ["pending", "failed"] },
      crmAttempts: { $lt: opts.maxAttempts },
    };

    const eligibleCount = await leads.countDocuments(eligibleFilter);
    const skippedUnknown = await leads.countDocuments({ crmStatus: "unknown" });
    const skippedProcessing = await leads.countDocuments({ crmStatus: "processing" });

    if (!opts.execute) {
      console.log(
        JSON.stringify(
          {
            ok: true,
            mode: "dry-run",
            dbName,
            eligibleForReconciliation: eligibleCount,
            wouldProcessUpTo: Math.min(eligibleCount, opts.limit),
            skippedUnknownManualReviewOnly: skippedUnknown,
            skippedProcessingManualReviewOnly: skippedProcessing,
            note: "Pass --execute to claim and send eligible pending/failed leads.",
          },
          null,
          2
        )
      );
      return;
    }

    const summary = {
      attempted: 0,
      synced: 0,
      failed: 0,
      unknown: 0,
    };

    for (let i = 0; i < opts.limit; i += 1) {
      const now = new Date();
      const claimToken = crypto.randomUUID();
      const claimExpiresAt = new Date(now.getTime() + CLAIM_LEASE_MS);

      const claimed = await leads.findOneAndUpdate(
        eligibleFilter,
        {
          $set: {
            crmStatus: "processing",
            lastCrmAttemptAt: now,
            claimToken,
            claimExpiresAt,
            updatedAt: now,
          },
          $inc: { crmAttempts: 1 },
        },
        {
          sort: { createdAt: 1 },
          returnDocument: "after",
        }
      );

      if (!claimed) break;

      summary.attempted += 1;
      const result = await postToCrm(crmUrl, apiKey, claimed);
      summary[result.outcome] += 1;

      const updateFields = {
        crmStatus: result.outcome,
        crmHttpStatus: result.httpStatus,
        lastCrmErrorCode: result.errorCode,
        claimToken: null,
        claimExpiresAt: null,
        updatedAt: new Date(),
      };
      if (result.crmLeadId) updateFields.crmLeadId = result.crmLeadId;
      if (result.outcome === "synced") updateFields.syncedAt = new Date();

      await leads.updateOne(
        { submissionId: claimed.submissionId, claimToken },
        { $set: updateFields }
      );
    }

    console.log(
      JSON.stringify(
        {
          ok: true,
          mode: "execute",
          dbName,
          summary,
          skippedUnknownManualReviewOnly: skippedUnknown,
          skippedProcessingManualReviewOnly: skippedProcessing,
        },
        null,
        2
      )
    );
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("CRM reconciliation failed:", err.message);
  process.exit(1);
});
