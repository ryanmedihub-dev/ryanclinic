/**
 * Independent Phase A Lead, CRM, Idempotency & CTA Regression Test Suite.
 *
 * Self-verifies `server-only` protection, then re-execs with
 * `--conditions=react-server` to test all server-side modules against an
 * in-memory Mongo-compatible repository adapter and a local loopback mock CRM.
 *
 * NOTE: Mocked repository tests validate application logic, contracts, and
 * shutdown independence — they do NOT substitute for live MongoDB or live
 * Ryan Medi Hub CRM integration verification.
 */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import http from "node:http";

const IS_REACT_SERVER = process.env.__RYAN_PHASE_A_CHILD === "1";

if (!IS_REACT_SERVER) {
  // 1. Verify server-only guard throws in standard Node runtime
  let threwServerOnly = false;
  try {
    await import("../src/lib/db/mongodb.js");
  } catch (err) {
    threwServerOnly = String(err?.message || "").includes("Server Component");
  }
  assert.equal(
    threwServerOnly,
    true,
    "src/lib/db/mongodb.js must enforce `server-only` outside react-server runtime"
  );

  // 2. Re-exec with --conditions=react-server
  const res = spawnSync(
    process.execPath,
    ["--conditions=react-server", process.argv[1]],
    {
      stdio: "inherit",
      env: { ...process.env, __RYAN_PHASE_A_CHILD: "1", RYAN_TEST_MODE: "1" },
    }
  );
  process.exit(res.status ?? 1);
}

// --- Child process running with --conditions=react-server ---

const { getMongoConfigStatus } = await import("../src/lib/db/mongodb.js");
const { resolveCrmConfig } = await import("../src/lib/leads/crm.js");
const {
  insertCtaEvent,
  setRepositoryAdapterForTests,
} = await import("../src/lib/leads/repository.js");
const {
  buildSafePostLeadWhatsAppUrl,
  isCtaRateLimited,
  isRateLimited,
  parseBoundedJson,
  processLeadSubmission,
  resetInternalStoresForTests,
  resolveLeadStorageMode,
} = await import("../src/lib/leads.js");

function createInMemoryRepo({ failEnsure = false, failRecordOutcome = false } = {}) {
  const leads = new Map();
  const ctaEvents = [];

  return {
    leads,
    ctaEvents,
    async ensureLeadRecord({ submissionId, payloadFingerprint, leadDoc }) {
      if (failEnsure) throw new Error("Simulated MongoDB write failure");
      if (leads.has(submissionId)) {
        const existing = leads.get(submissionId);
        if (existing.payloadFingerprint !== payloadFingerprint) {
          return { status: "conflict", lead: null };
        }
        return { status: "existing", lead: { ...existing } };
      }
      const doc = {
        ...leadDoc,
        submissionId,
        payloadFingerprint,
        crmStatus: "pending",
        crmAttempts: 0,
        lastCrmAttemptAt: null,
        crmHttpStatus: null,
        crmLeadId: null,
        lastCrmErrorCode: null,
        claimToken: null,
        claimExpiresAt: null,
        syncedAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      leads.set(submissionId, doc);
      return { status: "created", lead: { ...doc } };
    },
    async claimLeadForCrmDelivery(
      submissionId,
      { leaseMs = 60_000, allowRetryFailed = false } = {}
    ) {
      const doc = leads.get(submissionId);
      if (!doc) return { claimed: false, claimToken: null, lead: null };
      const eligible = allowRetryFailed
        ? doc.crmStatus === "pending" || doc.crmStatus === "failed"
        : doc.crmStatus === "pending";
      if (!eligible) {
        return { claimed: false, claimToken: null, lead: { ...doc } };
      }
      const claimToken = crypto.randomUUID();
      doc.crmStatus = "processing";
      doc.crmAttempts += 1;
      doc.lastCrmAttemptAt = new Date();
      doc.claimToken = claimToken;
      doc.claimExpiresAt = new Date(Date.now() + leaseMs);
      doc.updatedAt = new Date();
      return { claimed: true, claimToken, lead: { ...doc } };
    },
    async recordCrmOutcome(
      submissionId,
      claimToken,
      { crmStatus, crmHttpStatus = null, crmLeadId = null, errorCode = null }
    ) {
      if (failRecordOutcome) {
        throw new Error("Simulated post-CRM DB update failure");
      }
      const doc = leads.get(submissionId);
      if (!doc || doc.claimToken !== claimToken) return { modifiedCount: 0 };
      doc.crmStatus = crmStatus;
      doc.crmHttpStatus = crmHttpStatus;
      if (crmLeadId) doc.crmLeadId = crmLeadId;
      doc.lastCrmErrorCode = errorCode;
      doc.claimToken = null;
      doc.claimExpiresAt = null;
      if (crmStatus === "synced") doc.syncedAt = new Date();
      doc.updatedAt = new Date();
      return { modifiedCount: 1 };
    },
    async insertCtaEvent(event) {
      ctaEvents.push({ ...event, createdAt: new Date() });
      return { insertedId: `cta_${ctaEvents.length}` };
    },
  };
}

// Local mock CRM server
let crmMode = "ok";
const crmRequests = [];

const mockCrmServer = http.createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const bodyText = Buffer.concat(chunks).toString("utf8");
  crmRequests.push({
    method: req.method,
    url: req.url,
    apiKey: req.headers["x-api-key"],
    body: bodyText ? JSON.parse(bodyText) : null,
  });

  if (crmMode === "ok") {
    res.writeHead(201, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: true, lead: { _id: "crm_lead_123" } }));
    return;
  }
  if (crmMode === "fail_400") {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: false, error: "Invalid CRM payload" }));
    return;
  }
  if (crmMode === "fail_500") {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: false, error: "CRM error" }));
    return;
  }
  if (crmMode === "ambiguous_200") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: true }));
    return;
  }
  if (crmMode === "redirect_302") {
    res.writeHead(302, { Location: "https://evil.example/redirect" });
    res.end();
    return;
  }
});

await new Promise((resolve) => mockCrmServer.listen(0, "127.0.0.1", resolve));
const { port } = mockCrmServer.address();
const mockCrmUrl = `http://127.0.0.1:${port}/api/leads/create`;

try {
  // 1. MongoDB config validation
  delete process.env.MONGO_URL;
  delete process.env.MONGO_DB_NAME;
  assert.equal(getMongoConfigStatus().reason, "missing_mongo_url");
  process.env.MONGO_URL = "http://invalid";
  assert.equal(getMongoConfigStatus().reason, "invalid_mongo_url_scheme");
  process.env.MONGO_URL = "mongodb://127.0.0.1:27017";
  assert.equal(getMongoConfigStatus().reason, "missing_mongo_db_name");
  process.env.MONGO_DB_NAME = "ryanclinic_test";
  assert.equal(getMongoConfigStatus().valid, true);

  // 2. CRM config validation (rejects clinicryan.com & missing key)
  delete process.env.LEADS_API_KEY;
  assert.equal(resolveCrmConfig().reason, "missing_leads_api_key");
  process.env.LEADS_API_KEY = "test-crm-key";
  process.env.RYAN_CRM_API_URL = "https://www.clinicryan.com/api/leads";
  assert.equal(resolveCrmConfig().reason, "forbidden_crm_host");

  // Point CRM to local mock; ensure RYAN_LEGACY_API_ORIGIN is unset (shutdown independence)
  delete process.env.RYAN_LEGACY_API_ORIGIN;
  process.env.RYAN_ALLOW_LOOPBACK_CRM = "1";
  process.env.RYAN_CRM_API_URL = mockCrmUrl;
  assert.equal(resolveCrmConfig().valid, true);

  // 2b. Missing or invalid LEAD_STORAGE_MODE safely rejected (503, zero CRM/DB calls)
  delete process.env.LEAD_STORAGE_MODE;
  assert.equal(resolveLeadStorageMode().valid, false);
  const missingModeRes = await processLeadSubmission(
    { name: "Mode Test", phone: "9876543210" },
    { ip: "10.0.0.99", endpointPath: "/api/leads" }
  );
  assert.equal(missingModeRes.httpStatus, 503);
  assert.equal(missingModeRes.payload.deliveryStatus, "confirmed_failure");

  process.env.LEAD_STORAGE_MODE = "invalid-mode";
  assert.equal(resolveLeadStorageMode().valid, false);

  // 2c. Direct CRM-only mode (ZERO MongoDB config or calls)
  delete process.env.MONGO_URL;
  delete process.env.MONGO_DB_NAME;
  process.env.LEAD_STORAGE_MODE = "crm-only";
  setRepositoryAdapterForTests({
    async ensureLeadRecord() {
      throw new Error("VIOLATION: MongoDB must NEVER be called in crm-only mode");
    },
  });
  resetInternalStoresForTests();
  crmMode = "ok";
  crmRequests.length = 0;

  const crmOnlyOk = await processLeadSubmission(
    {
      submissionId: "sub-crm-only-01",
      name: "Ananya Rao",
      phone: "9876543220",
      email: "ananya@example.com",
      location: "Hyderabad",
      service: "FUE Hair Transplant",
      message: "Consultation enquiry",
      pagePath: "/fue-hair-transplant",
    },
    { ip: "10.0.1.1", endpointPath: "/api/leads" }
  );
  assert.equal(crmOnlyOk.httpStatus, 200);
  assert.equal(crmOnlyOk.payload.deliveryStatus, "crm_only_success");
  assert.equal(crmOnlyOk.payload.persisted, true);
  assert.equal(crmOnlyOk.payload.saved, false);
  assert.equal(crmOnlyOk.payload.sent, true);
  assert.equal(crmRequests.length, 1);
  assert.equal(crmRequests[0].body.tag, "Google Leads");
  assert.ok(crmOnlyOk.payload.whatsappUrl.includes("FUE+Hair+Transplant"));

  // Duplicate confirmed submissionId in crm-only mode -> 0 extra CRM calls
  const crmOnlyDup = await processLeadSubmission(
    {
      submissionId: "sub-crm-only-01",
      name: "Ananya Rao",
      phone: "9876543220",
      email: "ananya@example.com",
      location: "Hyderabad",
      service: "FUE Hair Transplant",
      message: "Consultation enquiry",
      pagePath: "/fue-hair-transplant",
    },
    { ip: "10.0.1.1", endpointPath: "/api/leads" }
  );
  assert.equal(crmOnlyDup.httpStatus, 200);
  assert.equal(crmOnlyDup.payload.duplicate, true);
  assert.equal(crmRequests.length, 1);

  // Conflicting payload with same submissionId in crm-only mode -> 409
  const crmOnlyConflict = await processLeadSubmission(
    {
      submissionId: "sub-crm-only-01",
      name: "Other User",
      phone: "9876543299",
    },
    { ip: "10.0.1.1", endpointPath: "/api/leads" }
  );
  assert.equal(crmOnlyConflict.httpStatus, 409);
  assert.equal(crmOnlyConflict.payload.deliveryStatus, "idempotency_conflict");

  // Confirmed CRM 400 rejection in crm-only mode -> 502 confirmed_failure
  crmMode = "fail_400";
  const crmOnlyFail = await processLeadSubmission(
    { submissionId: "sub-crm-only-fail", name: "Fail Test", phone: "9876543221" },
    { ip: "10.0.1.2", endpointPath: "/api/book-consult" }
  );
  assert.equal(crmOnlyFail.httpStatus, 502);
  assert.equal(crmOnlyFail.payload.deliveryStatus, "confirmed_failure");
  assert.equal(crmOnlyFail.payload.persisted, false);
  assert.equal(crmOnlyFail.payload.sent, false);

  // Ambiguous CRM HTTP 500 in crm-only mode -> unknown_delivery (never confirmed_failure)
  crmMode = "fail_500";
  const crmOnly500 = await processLeadSubmission(
    { submissionId: "sub-crm-only-500", name: "Server 500 Test", phone: "9876543223" },
    { ip: "10.0.1.4", endpointPath: "/api/leads" }
  );
  assert.equal(crmOnly500.httpStatus, 502);
  assert.equal(crmOnly500.payload.deliveryStatus, "unknown_delivery");
  assert.equal(crmOnly500.payload.crmStatus, "unknown");

  // Ambiguous 200 missing lead._id -> unknown_delivery
  crmMode = "ambiguous_200";
  const crmOnlyAmb = await processLeadSubmission(
    { submissionId: "sub-crm-only-amb", name: "Ambiguous 200 Test", phone: "9876543224" },
    { ip: "10.0.1.5", endpointPath: "/api/leads" }
  );
  assert.equal(crmOnlyAmb.httpStatus, 502);
  assert.equal(crmOnlyAmb.payload.deliveryStatus, "unknown_delivery");

  // Uncertain CRM delivery (3xx redirect) in crm-only mode -> unknown_delivery + retry suppressed
  crmMode = "redirect_302";
  const countBeforeCrmUnk = crmRequests.length;
  const crmOnlyUnk = await processLeadSubmission(
    { submissionId: "sub-crm-only-unk", name: "Unk Test", phone: "9876543222" },
    { ip: "10.0.1.3", endpointPath: "/api/send-to-sheet" }
  );
  assert.equal(crmOnlyUnk.httpStatus, 502);
  assert.equal(crmOnlyUnk.payload.deliveryStatus, "unknown_delivery");
  assert.equal(crmRequests.length, countBeforeCrmUnk + 1);

  const crmOnlyUnkRetry = await processLeadSubmission(
    { submissionId: "sub-crm-only-unk", name: "Unk Test", phone: "9876543222" },
    { ip: "10.0.1.3", endpointPath: "/api/send-to-sheet" }
  );
  assert.equal(crmOnlyUnkRetry.payload.suppressedDuplicate, true);
  assert.equal(crmRequests.length, countBeforeCrmUnk + 1);

  // Switch to mongodb-crm mode to verify Phase A preservation
  process.env.LEAD_STORAGE_MODE = "mongodb-crm";

  // 3. Write-first guarantee: DB failure => ZERO CRM calls, 503 confirmed_failure
  resetInternalStoresForTests();
  setRepositoryAdapterForTests(createInMemoryRepo({ failEnsure: true }));
  crmRequests.length = 0;
  const dbFailRes = await processLeadSubmission(
    { name: "Test Patient", phone: "9876543210", email: "test@example.com" },
    { ip: "10.0.0.1", endpointPath: "/api/leads" }
  );
  assert.equal(dbFailRes.httpStatus, 503);
  assert.equal(dbFailRes.payload.deliveryStatus, "confirmed_failure");
  assert.equal(dbFailRes.payload.saved, false);
  assert.equal(dbFailRes.payload.sent, false);
  assert.equal(crmRequests.length, 0, "CRM must NEVER be called when MongoDB write fails");

  // 4. Endpoint contracts: /api/leads ("Google Leads"), /api/book-consult ("Form Leads"), /api/send-to-sheet ("Form Leads")
  const repo = createInMemoryRepo();
  setRepositoryAdapterForTests(repo);
  crmMode = "ok";
  crmRequests.length = 0;

  const r1 = await processLeadSubmission(
    {
      submissionId: "sub-leads-0001",
      name: "Aarav Sharma",
      phone: "9876543210",
      email: "aarav@example.com",
      location: "Delhi Clinic",
      service: "Sapphire FUE",
      message: "Need graft estimate",
      pagePath: "/sapphire-fue-hair-transplant",
    },
    { ip: "10.0.0.2", endpointPath: "/api/leads" }
  );
  assert.equal(r1.httpStatus, 200);
  assert.equal(r1.payload.deliveryStatus, "complete_success");
  assert.equal(r1.payload.saved, true);
  assert.equal(r1.payload.sent, true);
  assert.equal(crmRequests.length, 1);
  assert.equal(crmRequests[0].apiKey, "test-crm-key");
  assert.equal(crmRequests[0].body.tag, "Google Leads");
  assert.equal(crmRequests[0].body.location, "Delhi");
  assert.ok(crmRequests[0].body.remarks.includes("Service: Sapphire FUE"));
  assert.equal(repo.leads.get("sub-leads-0001").crmLeadId, "crm_lead_123");

  const r2 = await processLeadSubmission(
    {
      submissionId: "sub-book-0001",
      name: "Priya Verma",
      phone: "9876543211",
      city: "Mumbai",
      visit: "In-Clinic",
      date: "2026-12-30",
      notes: "Morning slot",
    },
    { ip: "10.0.0.3", endpointPath: "/api/book-consult" }
  );
  assert.equal(r2.httpStatus, 200);
  assert.equal(crmRequests[1].body.tag, "Form Leads");
  assert.equal(crmRequests[1].body.visitPlan, "In-Clinic");
  assert.equal(crmRequests[1].body.visitDate, "2026-12-30");

  const r3 = await processLeadSubmission(
    {
      submissionId: "sub-sheet-0001",
      name: "Rohan Mehta",
      phone: "9876543212",
      location: "Noida",
      visit: "Video",
      visitDate: "2026-12-31",
      remarks: "Crown thinning",
    },
    { ip: "10.0.0.4", endpointPath: "/api/send-to-sheet" }
  );
  assert.equal(r3.httpStatus, 200);
  assert.equal(crmRequests[2].body.tag, "Form Leads");
  assert.equal(crmRequests[2].body.location, "Noida");

  // 5. Persistent submissionId idempotency: duplicate retry => 0 extra CRM calls
  const dupRes = await processLeadSubmission(
    {
      submissionId: "sub-leads-0001",
      name: "Aarav Sharma",
      phone: "9876543210",
      email: "aarav@example.com",
      location: "Delhi Clinic",
      service: "Sapphire FUE",
      message: "Need graft estimate",
      pagePath: "/sapphire-fue-hair-transplant",
    },
    { ip: "10.0.0.2", endpointPath: "/api/leads" }
  );
  assert.equal(dupRes.httpStatus, 200);
  assert.equal(dupRes.payload.duplicate, true);
  assert.equal(crmRequests.length, 3, "Duplicate synced submissionId must NOT re-call CRM");

  // 6. Conflicting payload with same submissionId => 409 idempotency_conflict, 0 CRM calls
  const conflictRes = await processLeadSubmission(
    {
      submissionId: "sub-leads-0001",
      name: "Different Person",
      phone: "9876543299",
    },
    { ip: "10.0.0.2", endpointPath: "/api/leads" }
  );
  assert.equal(conflictRes.httpStatus, 409);
  assert.equal(conflictRes.payload.deliveryStatus, "idempotency_conflict");
  assert.equal(crmRequests.length, 3);

  // 7. CRM HTTP 400 failure => lead saved (local_only_success, crmStatus: "failed")
  crmMode = "fail_400";
  const failCrmRes = await processLeadSubmission(
    {
      submissionId: "sub-crm-fail-01",
      name: "Vikram Singh",
      phone: "9876543213",
    },
    { ip: "10.0.0.5", endpointPath: "/api/leads" }
  );
  assert.equal(failCrmRes.httpStatus, 200);
  assert.equal(failCrmRes.payload.saved, true);
  assert.equal(failCrmRes.payload.sent, false);
  assert.equal(failCrmRes.payload.deliveryStatus, "local_only_success");
  assert.equal(failCrmRes.payload.crmStatus, "failed");

  // 8. CRM 3xx redirect => unknown (never blindly retried on duplicate submissionId)
  crmMode = "redirect_302";
  const countBeforeRedirect = crmRequests.length;
  const redirectRes = await processLeadSubmission(
    {
      submissionId: "sub-crm-unk-01",
      name: "Neha Kapoor",
      phone: "9876543214",
    },
    { ip: "10.0.0.6", endpointPath: "/api/leads" }
  );
  assert.equal(redirectRes.httpStatus, 200);
  assert.equal(redirectRes.payload.crmStatus, "unknown");
  assert.equal(crmRequests.length, countBeforeRedirect + 1);

  const retryUnknownRes = await processLeadSubmission(
    {
      submissionId: "sub-crm-unk-01",
      name: "Neha Kapoor",
      phone: "9876543214",
    },
    { ip: "10.0.0.6", endpointPath: "/api/leads" }
  );
  assert.equal(retryUnknownRes.payload.duplicate, true);
  assert.equal(
    crmRequests.length,
    countBeforeRedirect + 1,
    "Unknown CRM status must NEVER be blindly retried"
  );

  // 9. Post-CRM DB update failure => does NOT retry CRM
  crmMode = "ok";
  setRepositoryAdapterForTests(createInMemoryRepo({ failRecordOutcome: true }));
  const countBeforePostFail = crmRequests.length;
  const postFailRes = await processLeadSubmission(
    {
      submissionId: "sub-post-db-fail",
      name: "Karan Patel",
      phone: "9876543215",
    },
    { ip: "10.0.0.7", endpointPath: "/api/leads" }
  );
  assert.equal(postFailRes.httpStatus, 200);
  assert.equal(postFailRes.payload.saved, true);
  assert.equal(postFailRes.payload.sent, true);
  assert.equal(crmRequests.length, countBeforePostFail + 1);

  // 10. Privacy-safe WhatsApp URL (zero PII)
  const waUrl = buildSafePostLeadWhatsAppUrl({ source: "contact-page" });
  assert.ok(!waUrl.includes("Aarav"));
  assert.ok(!waUrl.includes("9876543210"));

  // 11. CTA event persistence (zero clinicryan.com dependency)
  setRepositoryAdapterForTests(repo);
  await insertCtaEvent({
    type: "whatsapp",
    ctaName: "Header WhatsApp",
    buttonLocation: "Header",
    pageName: "Home",
    slug: "/",
  });
  assert.equal(repo.ctaEvents.length, 1);

  // 12. Rate limit isolation (CTA vs Lead)
  resetInternalStoresForTests();
  for (let i = 0; i < 10; i += 1) assert.equal(isRateLimited("10.1.1.1"), false);
  assert.equal(isRateLimited("10.1.1.1"), true);
  assert.equal(isCtaRateLimited("10.1.1.1"), false);

  // 13. Bounded JSON parser (>16KB rejected with 413)
  const bigReq = new Request("http://localhost/api/leads", {
    method: "POST",
    body: JSON.stringify({ pad: "x".repeat(20_000) }),
  });
  const parsedBig = await parseBoundedJson(bigReq);
  assert.equal(parsedBig.ok, false);
  assert.equal(parsedBig.status, 413);

  console.log("PASS: Phase A independent lead, CRM, idempotency, and CTA regression suite (13/13 checks)");
} finally {
  setRepositoryAdapterForTests(null);
  mockCrmServer.close();
}
