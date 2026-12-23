/**
 * Developer CLI for managing independent MongoDB blog articles.
 *
 * Actions:
 *   list                                    — List blog metadata (read-only)
 *   create-draft --file=<article.json>      — Create a new draft article
 *   update --slug=<slug> --file=<patch.json>— Update an existing article (slug immutable)
 *   publish --slug=<slug>                   — Transition article to published
 *   archive --slug=<slug>                   — Transition article to archived
 *
 * Mutations default to DRY-RUN; pass `--execute` to write to MongoDB.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { MongoClient } from "mongodb";
import {
  normalizeSlug,
  validateBlogDocument,
} from "../src/lib/content/blogs/validation.js";

const BLOGS_COLLECTION = "blogs";

function requireEnv(name) {
  const value = String(process.env[name] || "").trim();
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function parseArgs(argv) {
  const action = argv[0] || "list";
  const opts = { action, slug: "", file: "", execute: false };
  for (const arg of argv.slice(1)) {
    if (arg === "--execute") opts.execute = true;
    else if (arg.startsWith("--slug=")) opts.slug = normalizeSlug(arg.slice("--slug=".length));
    else if (arg.startsWith("--file=")) opts.file = arg.slice("--file=".length);
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const mongoUrl = requireEnv("MONGO_URL");
  const dbName = requireEnv("MONGO_DB_NAME");

  const client = new MongoClient(mongoUrl, {
    connectTimeoutMS: 8_000,
    serverSelectionTimeoutMS: 8_000,
  });

  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection(BLOGS_COLLECTION);

    if (opts.action === "list") {
      const rows = await col
        .find(
          {},
          {
            projection: {
              _id: 0,
              slug: 1,
              title: 1,
              status: 1,
              publishedAt: 1,
              updatedAt: 1,
            },
          }
        )
        .sort({ updatedAt: -1 })
        .toArray();
      console.log(JSON.stringify({ ok: true, count: rows.length, blogs: rows }, null, 2));
      return;
    }

    if (opts.action === "create-draft") {
      if (!opts.file) throw new Error("Missing --file=<article.json>");
      const raw = JSON.parse(await fs.readFile(path.resolve(opts.file), "utf8"));
      const checked = validateBlogDocument({ ...raw, status: "draft" });
      if (!checked.ok) {
        console.error(JSON.stringify({ ok: false, errors: checked.errors }, null, 2));
        process.exit(1);
      }
      if (!opts.execute) {
        console.log(JSON.stringify({ ok: true, mode: "dry-run", wouldCreate: checked.document.slug }, null, 2));
        return;
      }
      const now = new Date();
      await col.insertOne({ ...checked.document, createdAt: now, updatedAt: now });
      console.log(JSON.stringify({ ok: true, mode: "execute", created: checked.document.slug, status: "draft" }, null, 2));
      return;
    }

    if (opts.action === "publish" || opts.action === "archive") {
      if (!opts.slug) throw new Error("Missing --slug=<slug>");
      const targetStatus = opts.action === "publish" ? "published" : "archived";
      if (!opts.execute) {
        console.log(JSON.stringify({ ok: true, mode: "dry-run", slug: opts.slug, targetStatus }, null, 2));
        return;
      }
      const update = { status: targetStatus, updatedAt: new Date() };
      if (targetStatus === "published") update.publishedAt = new Date();
      const res = await col.updateOne({ slug: opts.slug }, { $set: update });
      console.log(JSON.stringify({ ok: true, mode: "execute", slug: opts.slug, targetStatus, matched: res.matchedCount }, null, 2));
      return;
    }

    throw new Error(`Unknown action: ${opts.action}`);
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("Blog CLI failed:", err.message);
  process.exit(1);
});
