/**
 * Genuine MongoDB integration & concurrency test for ryanclinic.com Phase A.
 *
 * Requires a disposable MongoDB instance via TEST_MONGO_URL (never run against
 * production). Automatically skips with exit code 0 when TEST_MONGO_URL is not
 * configured in the local environment.
 *
 * Usage:
 *   TEST_MONGO_URL="mongodb://127.0.0.1:27017" node --conditions=react-server tests/db-concurrency.integration.mjs
 */

import assert from "node:assert/strict";
import crypto from "node:crypto";
import { MongoClient } from "mongodb";

const testMongoUrl = String(process.env.TEST_MONGO_URL || "").trim();

if (!testMongoUrl) {
  console.log(
    "SKIPPED: tests/db-concurrency.integration.mjs (set TEST_MONGO_URL to a disposable MongoDB instance to execute live DB concurrency tests)"
  );
  process.exit(0);
}

const dbName = `ryanclinic_test_${Date.now()}`;
process.env.MONGO_URL = testMongoUrl;
process.env.MONGO_DB_NAME = dbName;

const { closeMongoClient, getDb } = await import("../src/lib/db/mongodb.js");
const {
  LEADS_COLLECTION,
  claimLeadForCrmDelivery,
  ensureLeadRecord,
  insertCtaEvent,
  recordCrmOutcome,
} = await import("../src/lib/leads/repository.js");

const adminClient = new MongoClient(testMongoUrl);

try {
  const db = await getDb();
  await db
    .collection(LEADS_COLLECTION)
    .createIndex({ submissionId: 1 }, { unique: true });

  const submissionId = `int-${crypto.randomUUID()}`;
  const fingerprint = "fp_same_payload";

  // Concurrent inserts with identical submissionId
  const [insA, insB] = await Promise.all([
    ensureLeadRecord({
      submissionId,
      payloadFingerprint: fingerprint,
      leadDoc: { name: "Test", phone: "9876543210", tag: "Google Leads" },
    }),
    ensureLeadRecord({
      submissionId,
      payloadFingerprint: fingerprint,
      leadDoc: { name: "Test", phone: "9876543210", tag: "Google Leads" },
    }),
  ]);

  const statuses = [insA.status, insB.status].sort();
  assert.deepEqual(statuses, ["created", "existing"]);

  // Conflicting fingerprint rejected
  const conflict = await ensureLeadRecord({
    submissionId,
    payloadFingerprint: "fp_different_payload",
    leadDoc: { name: "Other", phone: "9876543299", tag: "Google Leads" },
  });
  assert.equal(conflict.status, "conflict");

  // Concurrent atomic claims: exactly ONE caller wins
  const [claimA, claimB] = await Promise.all([
    claimLeadForCrmDelivery(submissionId),
    claimLeadForCrmDelivery(submissionId),
  ]);
  const winners = [claimA, claimB].filter((c) => c.claimed);
  assert.equal(winners.length, 1, "Exactly one concurrent worker may win the CRM claim");

  await recordCrmOutcome(submissionId, winners[0].claimToken, {
    crmStatus: "synced",
    crmHttpStatus: 201,
    crmLeadId: "live_test_id",
  });

  // CTA event persistence
  const ctaRes = await insertCtaEvent({
    type: "call",
    ctaName: "Header Call",
    buttonLocation: "Header",
    pageName: "Home",
    slug: "/",
  });
  assert.ok(ctaRes.insertedId);

  console.log("PASS: Live MongoDB concurrency & uniqueness integration tests");
} finally {
  await closeMongoClient();
  await adminClient.connect();
  await adminClient.db(dbName).dropDatabase();
  await adminClient.close();
}
