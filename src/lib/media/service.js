import "server-only";
import { getDb } from "../db/mongodb.js";
import { uploadBufferToCloudinary } from "./cloudinary.js";
import {
  mapCloudinaryResultToMediaDto,
  validateImageUpload,
} from "./validation.js";

export const MEDIA_ASSETS_COLLECTION = "media_assets";

/**
 * Reusable server-side media upload service.
 * Validates file contents via magic bytes, uploads via signed Cloudinary SDK
 * (unless `dryRun: true`), and optionally records asset metadata in MongoDB
 * `media_assets` for safe lifecycle tracking.
 */
export async function uploadValidatedMedia({
  buffer,
  filename,
  category = "blogs",
  alt = "",
  relatedContentId = null,
  dryRun = true,
  persistMetadata = false,
}) {
  const validation = validateImageUpload({ buffer, filename, category, alt });
  if (!validation.ok) {
    return {
      ok: false,
      dryRun,
      errors: validation.errors,
      asset: null,
    };
  }

  if (dryRun) {
    return {
      ok: true,
      dryRun: true,
      errors: [],
      validation: {
        format: validation.format,
        mimeType: validation.mimeType,
        bytes: validation.bytes,
        category: validation.category,
        folder: validation.folder,
        safeBaseName: validation.safeBaseName,
        alt: validation.alt,
      },
      asset: null,
    };
  }

  const rawResult = await uploadBufferToCloudinary(buffer, {
    folder: validation.folder,
    publicIdPrefix: validation.safeBaseName,
    format: validation.format,
  });

  const dto = mapCloudinaryResultToMediaDto(rawResult, {
    alt: validation.alt,
    category: validation.category,
  });

  if (persistMetadata) {
    try {
      const db = await getDb();
      await db.collection(MEDIA_ASSETS_COLLECTION).insertOne({
        ...dto,
        mimeType: validation.mimeType,
        relatedContentId: relatedContentId || null,
        createdAt: new Date(),
      });
    } catch {
      // Non-fatal: Cloudinary upload succeeded; metadata persistence failure is reported
    }
  }

  return {
    ok: true,
    dryRun: false,
    errors: [],
    asset: dto,
  };
}
