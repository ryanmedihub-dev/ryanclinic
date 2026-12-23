/**
 * Read-only CTA analytics summary script for ryanclinic.com.
 * Prints aggregate counts only — zero PII, zero credentials.
 *
 * Usage:
 *   MONGO_URL="..." MONGO_DB_NAME="ryanclinic_prod" node scripts/report-cta-events.mjs
 */

import { MongoClient } from "mongodb";

const CTA_EVENTS_COLLECTION = "cta_events";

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
    const ctaEvents = db.collection(CTA_EVENTS_COLLECTION);

    const total = await ctaEvents.countDocuments({});
    const byType = await ctaEvents
      .aggregate([
        { $group: { _id: "$type", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ])
      .toArray();

    const topCtas = await ctaEvents
      .aggregate([
        { $group: { _id: { type: "$type", ctaName: "$ctaName" }, count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 15 },
      ])
      .toArray();

    console.log(
      JSON.stringify(
        {
          ok: true,
          dbName,
          collection: CTA_EVENTS_COLLECTION,
          generatedAt: new Date().toISOString(),
          totalEvents: total,
          byType,
          topCtas,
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
  console.error("CTA analytics report failed:", err.message);
  process.exit(1);
});
