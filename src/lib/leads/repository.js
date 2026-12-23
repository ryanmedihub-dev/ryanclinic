import "server-only";
import crypto from "node:crypto";
import { getDb } from "../db/mongodb.js";

export const LEADS_COLLECTION = "leads";
export const CTA_EVENTS_COLLECTION = "cta_events";
export const DEFAULT_CLAIM_LEASE_MS = 60_000;

let testRepositoryAdapter = null;

/**
 * Allows isolated unit/regression tests to inject a deterministic repository
 * adapter without connecting to a live MongoDB server. Ignored in production
 * unless RYAN_TEST_MODE=1 is explicitly set.
 */
export function setRepositoryAdapterForTests(adapter) {
  if (
    process.env.NODE_ENV === "production" &&
    process.env.RYAN_TEST_MODE !== "1"
  ) {
    throw new Error("Test repository adapter cannot be set in production.");
  }
  testRepositoryAdapter = adapter || null;
}

function createMongoRepository() {
  return {
    async ensureLeadRecord({ submissionId, payloadFingerprint, leadDoc }) {
      const db = await getDb();
      const collection = db.collection(LEADS_COLLECTION);
      const now = new Date();

      const document = {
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
        createdAt: now,
        updatedAt: now,
      };

      try {
        const result = await collection.insertOne(document);
        return {
          status: "created",
          lead: { ...document, _id: result.insertedId },
        };
      } catch (err) {
        if (err && err.code === 11000) {
          const existing = await collection.findOne({ submissionId });
          if (!existing) {
            throw err;
          }
          if (existing.payloadFingerprint !== payloadFingerprint) {
            return { status: "conflict", lead: null };
          }
          return { status: "existing", lead: existing };
        }
        throw err;
      }
    },

    async claimLeadForCrmDelivery(
      submissionId,
      { leaseMs = DEFAULT_CLAIM_LEASE_MS, allowRetryFailed = false } = {}
    ) {
      const db = await getDb();
      const collection = db.collection(LEADS_COLLECTION);
      const now = new Date();
      const claimToken = crypto.randomUUID();
      const claimExpiresAt = new Date(now.getTime() + leaseMs);

      const eligibleStatuses = allowRetryFailed
        ? ["pending", "failed"]
        : ["pending"];

      const updated = await collection.findOneAndUpdate(
        {
          submissionId,
          crmStatus: { $in: eligibleStatuses },
        },
        {
          $set: {
            crmStatus: "processing",
            lastCrmAttemptAt: now,
            claimToken,
            claimExpiresAt,
            updatedAt: now,
          },
          $inc: {
            crmAttempts: 1,
          },
        },
        {
          returnDocument: "after",
        }
      );

      if (!updated) {
        const current = await collection.findOne({ submissionId });
        return {
          claimed: false,
          claimToken: null,
          lead: current || null,
        };
      }

      return {
        claimed: true,
        claimToken,
        lead: updated,
      };
    },

    async recordCrmOutcome(
      submissionId,
      claimToken,
      { crmStatus, crmHttpStatus = null, crmLeadId = null, errorCode = null }
    ) {
      const db = await getDb();
      const collection = db.collection(LEADS_COLLECTION);
      const now = new Date();

      const updateFields = {
        crmStatus,
        crmHttpStatus,
        lastCrmErrorCode: errorCode,
        claimToken: null,
        claimExpiresAt: null,
        updatedAt: now,
      };
      if (crmLeadId) {
        updateFields.crmLeadId = crmLeadId;
      }
      if (crmStatus === "synced") {
        updateFields.syncedAt = now;
      }

      const result = await collection.updateOne(
        { submissionId, claimToken },
        { $set: updateFields }
      );
      return { modifiedCount: result.modifiedCount };
    },

    async insertCtaEvent({ type, ctaName, buttonLocation, pageName, slug }) {
      const db = await getDb();
      const collection = db.collection(CTA_EVENTS_COLLECTION);
      const doc = {
        type,
        ctaName,
        buttonLocation,
        pageName,
        slug,
        createdAt: new Date(),
      };
      const result = await collection.insertOne(doc);
      return { insertedId: result.insertedId };
    },
  };
}

function getActiveRepository() {
  return testRepositoryAdapter || createMongoRepository();
}

export async function ensureLeadRecord(params) {
  return getActiveRepository().ensureLeadRecord(params);
}

export async function claimLeadForCrmDelivery(submissionId, options) {
  return getActiveRepository().claimLeadForCrmDelivery(submissionId, options);
}

export async function recordCrmOutcome(submissionId, claimToken, outcome) {
  return getActiveRepository().recordCrmOutcome(submissionId, claimToken, outcome);
}

export async function insertCtaEvent(event) {
  return getActiveRepository().insertCtaEvent(event);
}
