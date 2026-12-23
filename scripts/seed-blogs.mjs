/**
 * Idempotent developer migration script: seeds the 6 existing new-site
 * ARTICLES_DATA records into the independent MongoDB `blogs` collection.
 *
 * Defaults to DRY-RUN mode. Pass `--execute` to write to MongoDB.
 * NEVER overwrites existing database articles.
 *
 * Usage:
 *   Dry-run:  MONGO_URL="..." MONGO_DB_NAME="..." node scripts/seed-blogs.mjs
 *   Execute:  MONGO_URL="..." MONGO_DB_NAME="..." node scripts/seed-blogs.mjs --execute
 */

import { MongoClient } from "mongodb";
import { ARTICLES_DATA } from "../src/data/homeData.js";
import { validateBlogDocument } from "../src/lib/content/blogs/validation.js";

const BLOGS_COLLECTION = "blogs";

function requireEnv(name) {
  const value = String(process.env[name] || "").trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function main() {
  const execute = process.argv.includes("--execute");
  const mongoUrl = requireEnv("MONGO_URL");
  const dbName = requireEnv("MONGO_DB_NAME");

  const candidates = (ARTICLES_DATA.items || []).map((item) => {
    const parsedDate = item.date ? new Date(item.date) : null;
    const publishedAt =
      parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate : new Date();

    return validateBlogDocument({
      slug: item.href,
      title: item.title,
      detailTitle: item.detailTitle || item.title,
      excerpt: ARTICLES_DATA.description,
      contentHtml: "",
      featuredImage: {
        url: item.image,
        alt: item.title,
      },
      author: "Ryan Clinic",
      category: "Hair Restoration",
      tags: ["Hair Transplant"],
      seo: {
        metaTitle: `${item.detailTitle || item.title} | Ryan Clinic`,
        metaDescription: ARTICLES_DATA.description,
      },
      status: "published",
      displayDate: item.date || "",
      publishedAt,
    });
  });

  const invalid = candidates.filter((c) => !c.ok);
  if (invalid.length > 0) {
    console.error("Validation failed for local articles:", invalid);
    process.exit(1);
  }

  const client = new MongoClient(mongoUrl, {
    connectTimeoutMS: 8_000,
    serverSelectionTimeoutMS: 8_000,
  });

  try {
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection(BLOGS_COLLECTION);

    const summary = {
      ok: true,
      mode: execute ? "execute" : "dry-run",
      dbName,
      totalSourceArticles: candidates.length,
      inserted: [],
      skippedExisting: [],
    };

    for (const { document } of candidates) {
      const existing = await collection.findOne(
        { slug: document.slug },
        { projection: { _id: 1, slug: 1, status: 1 } }
      );
      if (existing) {
        summary.skippedExisting.push({
          slug: document.slug,
          existingStatus: existing.status,
        });
        continue;
      }

      if (execute) {
        const now = new Date();
        await collection.insertOne({
          ...document,
          createdAt: now,
          updatedAt: now,
        });
      }
      summary.inserted.push(document.slug);
    }

    console.log(JSON.stringify(summary, null, 2));
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("Blog seed failed:", err.message);
  process.exit(1);
});
