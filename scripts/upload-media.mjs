/**
 * Secure developer CLI for validated Cloudinary image uploads.
 *
 * Defaults to DRY-RUN (validation-only). Pass `--execute` to perform a signed
 * server-side upload to Cloudinary. Never prints Cloudinary API secrets.
 *
 * Usage:
 *   Dry-run:  node scripts/upload-media.mjs --file=./photo.jpg --category=blogs --alt="Hair transplant graft planning"
 *   Execute:  CLOUDINARY_CLOUD_NAME="..." CLOUDINARY_API_KEY="..." CLOUDINARY_API_SECRET="..." node scripts/upload-media.mjs --file=./photo.jpg --category=blogs --alt="..." --execute
 */

import fs from "node:fs/promises";
import path from "node:path";
import { v2 as cloudinary } from "cloudinary";
import {
  mapCloudinaryResultToMediaDto,
  validateImageUpload,
} from "../src/lib/media/validation.js";

function parseArgs(argv) {
  const opts = { file: "", category: "blogs", alt: "", execute: false };
  for (const arg of argv) {
    if (arg === "--execute") opts.execute = true;
    else if (arg.startsWith("--file=")) opts.file = arg.slice("--file=".length);
    else if (arg.startsWith("--category=")) opts.category = arg.slice("--category=".length);
    else if (arg.startsWith("--alt=")) opts.alt = arg.slice("--alt=".length);
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.file) {
    throw new Error("Missing required --file=<path> argument.");
  }

  const resolvedPath = path.resolve(opts.file);
  const buffer = await fs.readFile(resolvedPath);
  const validation = validateImageUpload({
    buffer,
    filename: path.basename(resolvedPath),
    category: opts.category,
    alt: opts.alt,
  });

  if (!validation.ok) {
    console.error(JSON.stringify({ ok: false, errors: validation.errors }, null, 2));
    process.exit(1);
  }

  if (!opts.execute) {
    console.log(
      JSON.stringify(
        {
          ok: true,
          mode: "dry-run",
          validation,
          note: "Pass --execute with CLOUDINARY_* env vars to upload.",
        },
        null,
        2
      )
    );
    return;
  }

  const cloudName = String(process.env.CLOUDINARY_CLOUD_NAME || "").trim();
  const apiKey = String(process.env.CLOUDINARY_API_KEY || "").trim();
  const apiSecret = String(process.env.CLOUDINARY_API_SECRET || "").trim();
  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Missing CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, or CLOUDINARY_API_SECRET.");
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  const rawResult = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: validation.folder,
        public_id: `${validation.safeBaseName}-${Date.now()}`,
        resource_type: "image",
        overwrite: false,
        unique_filename: true,
      },
      (err, res) => (err ? reject(err) : resolve(res))
    );
    stream.end(buffer);
  });

  const dto = mapCloudinaryResultToMediaDto(rawResult, {
    alt: validation.alt,
    category: validation.category,
  });

  console.log(JSON.stringify({ ok: true, mode: "execute", asset: dto }, null, 2));
}

main().catch((err) => {
  console.error("Media upload CLI failed:", err.message);
  process.exit(1);
});
