/**
 * Pure media upload & URL validation utilities for ryanclinic.com.
 *
 * - Inspects actual file magic bytes (JPEG, PNG, WebP, AVIF).
 * - Rejects SVG, HTML, scripts, executables, and oversized files (>5 MB).
 * - Enforces structured Cloudinary folder namespaces (`ryanclinic/<category>`).
 */

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_MEDIA_CATEGORIES = new Set([
  "blogs",
  "doctors",
  "gallery",
  "general",
]);

export const ALLOWED_IMAGE_FORMATS = new Set(["jpeg", "png", "webp", "avif"]);

const MIME_BY_FORMAT = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

/**
 * Detects real image format from magic bytes. Never trusts file extension alone.
 * Explicitly rejects SVG/XML/HTML/script/executable payloads.
 */
export function detectImageFormatFromBuffer(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) {
    return null;
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return "png";
  }

  // WebP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }

  // AVIF: ....ftypavif or ....ftypavis
  if (buffer.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = buffer.subarray(8, 12).toString("ascii");
    if (brand === "avif" || brand === "avis") {
      return "avif";
    }
  }

  return null;
}

export function sanitizeFilename(rawName) {
  const base = String(rawName || "image")
    .split(/[\\/]/)
    .pop()
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

  return base || "ryanclinic-image";
}

export function resolveMediaFolder(category) {
  const normalized = String(category || "").trim().toLowerCase();
  if (!ALLOWED_MEDIA_CATEGORIES.has(normalized)) {
    return null;
  }
  return `ryanclinic/${normalized}`;
}

export function validateImageUpload({
  buffer,
  filename = "",
  category = "blogs",
  alt = "",
}) {
  const errors = [];

  if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
    errors.push("Image buffer is empty or invalid.");
  } else if (buffer.length > MAX_IMAGE_BYTES) {
    errors.push(
      `Image exceeds maximum allowed size of ${MAX_IMAGE_BYTES / (1024 * 1024)} MB.`
    );
  }

  const format = Buffer.isBuffer(buffer)
    ? detectImageFormatFromBuffer(buffer)
    : null;
  if (!format || !ALLOWED_IMAGE_FORMATS.has(format)) {
    errors.push(
      "Unsupported or unsafe file format. Only JPEG, PNG, WebP, and AVIF images are allowed."
    );
  }

  const normalizedCategory = String(category || "").trim().toLowerCase();
  const folder = resolveMediaFolder(normalizedCategory);
  if (!folder) {
    errors.push(
      `Invalid media category. Allowed: ${Array.from(ALLOWED_MEDIA_CATEGORIES).join(", ")}.`
    );
  }

  const cleanAlt = String(alt || "").trim().slice(0, 200);
  const safeBaseName = sanitizeFilename(filename);

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: [],
    format,
    mimeType: MIME_BY_FORMAT[format],
    bytes: buffer.length,
    category: normalizedCategory,
    folder,
    safeBaseName,
    alt: cleanAlt,
  };
}

export function mapCloudinaryResultToMediaDto(
  result,
  { alt = "", category = "blogs" } = {}
) {
  const url = String(result?.secure_url || "").trim();
  if (!url.startsWith("https://")) {
    throw new Error("Cloudinary did not return a valid HTTPS delivery URL.");
  }

  return {
    url,
    publicId: String(result?.public_id || "").trim(),
    assetId: String(result?.asset_id || "").trim() || null,
    alt: String(alt || "").trim().slice(0, 200),
    width: Number.isFinite(result?.width) ? result.width : null,
    height: Number.isFinite(result?.height) ? result.height : null,
    format: String(result?.format || "").trim().toLowerCase() || null,
    bytes: Number.isFinite(result?.bytes) ? result.bytes : null,
    category,
  };
}
