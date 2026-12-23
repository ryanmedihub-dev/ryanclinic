/**
 * Read-only CRM synchronization status summary script.
 * Prints aggregate counts only — zero patient PII, zero credentials.
 *
 * Usage:
 *   MONGO_URL="..." MONGO_DB_NAME="ryanclinic_prod" node scripts/report-crm-sync.mjs
 */

import { MongoClient } from "mongodb";

const LEADS_COLLECTION = "leads";

function requireEnv(name) {
  const value = String(process.env[name] || "").trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function main() {
  const mongoUrl = requireEnv("MONGO_URL");
  const dbName = requireEnv("MONGO_DB_NAME");

  const client = new MongoClient(mongoUrl, {
    connectTimeoutMS: 8_000,
    serverSelectionTimeoutMS: 8_000,
  });

  try {
    await client.connect();
    const db = client.db(dbName);
    const leads = db.collection(LEADS_COLLECTION);

    const statusCountsAgg = await leads
      .aggregate([{ $group: { _id: "$crmStatus", count: { $sum: 1 } } }])
      .toArray();

    const counts = {
      pending: 0,
      processing: 0,
      synced: 0,
      failed: 0,
      unknown: 0,
    };

    for (const row of statusCountsAgg) {
      if (row._id && Object.prototype.hasOwnProperty.call(counts, row._id)) {
        counts[row._id] = row.count;
      } else {
        counts[String(row._id || "unset")] = row.count;
      }
    }

    const now = new Date();
    const staleProcessingCount = await leads.countDocuments({
      crmStatus: "processing",
      claimExpiresAt: { $lt: now },
    });

    const total = await leads.countDocuments({});

    console.log(
      JSON.stringify(
        {
          ok: true,
          dbName,
          collection: LEADS_COLLECTION,
          generatedAt: now.toISOString(),
          totalLeads: total,
          byCrmStatus: counts,
          staleProcessingClaimsForManualReview: staleProcessingCount,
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
  console.error("CRM sync report failed:", err.message);
  process.exit(1);
});
