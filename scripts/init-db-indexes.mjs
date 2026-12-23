/**
 * Explicit MongoDB index initialization script for ryanclinic.com.
 *
 * Covers:
 * - `leads` (unique submissionId, crmStatus+createdAt, createdAt)
 * - `cta_events` (createdAt, type+createdAt, slug+createdAt)
 * - `blogs` (unique slug, status+publishedAt, updatedAt)
 * - `media_assets` (unique publicId, category+createdAt)
 *
 * Usage:
 *   MONGO_URL="..." MONGO_DB_NAME="ryanclinic_prod" node scripts/init-db-indexes.mjs
 *
 * Never runs automatically during `next build` or module import.
 */

import { MongoClient } from "mongodb";

const LEADS_COLLECTION = "leads";
const CTA_EVENTS_COLLECTION = "cta_events";
const BLOGS_COLLECTION = "blogs";
const MEDIA_ASSETS_COLLECTION = "media_assets";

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
    await leads.createIndex(
      { submissionId: 1 },
      { unique: true, name: "uniq_leads_submissionId" }
    );
    await leads.createIndex(
      { crmStatus: 1, createdAt: 1 },
      { name: "idx_leads_crmStatus_createdAt" }
    );
    await leads.createIndex(
      { createdAt: -1 },
      { name: "idx_leads_createdAt_desc" }
    );

    const ctaEvents = db.collection(CTA_EVENTS_COLLECTION);
    await ctaEvents.createIndex(
      { createdAt: -1 },
      { name: "idx_cta_events_createdAt_desc" }
    );
    await ctaEvents.createIndex(
      { type: 1, createdAt: -1 },
      { name: "idx_cta_events_type_createdAt" }
    );
    await ctaEvents.createIndex(
      { slug: 1, createdAt: -1 },
      { name: "idx_cta_events_slug_createdAt" }
    );

    const blogs = db.collection(BLOGS_COLLECTION);
    await blogs.createIndex(
      { slug: 1 },
      { unique: true, name: "uniq_blogs_slug" }
    );
    await blogs.createIndex(
      { status: 1, publishedAt: -1 },
      { name: "idx_blogs_status_publishedAt" }
    );
    await blogs.createIndex(
      { updatedAt: -1 },
      { name: "idx_blogs_updatedAt_desc" }
    );

    const mediaAssets = db.collection(MEDIA_ASSETS_COLLECTION);
    await mediaAssets.createIndex(
      { publicId: 1 },
      { unique: true, name: "uniq_media_publicId" }
    );
    await mediaAssets.createIndex(
      { category: 1, createdAt: -1 },
      { name: "idx_media_category_createdAt" }
    );

    console.log(
      JSON.stringify(
        {
          ok: true,
          dbName,
          indexesEnsured: {
            [LEADS_COLLECTION]: [
              "uniq_leads_submissionId",
              "idx_leads_crmStatus_createdAt",
              "idx_leads_createdAt_desc",
            ],
            [CTA_EVENTS_COLLECTION]: [
              "idx_cta_events_createdAt_desc",
              "idx_cta_events_type_createdAt",
              "idx_cta_events_slug_createdAt",
            ],
            [BLOGS_COLLECTION]: [
              "uniq_blogs_slug",
              "idx_blogs_status_publishedAt",
              "idx_blogs_updatedAt_desc",
            ],
            [MEDIA_ASSETS_COLLECTION]: [
              "uniq_media_publicId",
              "idx_media_category_createdAt",
            ],
          },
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
  console.error("Index initialization failed:", err.message);
  process.exit(1);
});
