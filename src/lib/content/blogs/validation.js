/**
 * Independent blog document validation & public DTO mapping for ryanclinic.com.
 */

import { normalizeBlogImageUrl, sanitizeBlogHtml } from "./sanitize.js";

export const ALLOWED_BLOG_STATUSES = new Set(["draft", "published", "archived"]);
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function normalizeSlug(rawSlug) {
  return String(rawSlug || "")
    .trim()
    .toLowerCase()
    .replace(/^\/+|\/+$/g, "")
    .replace(/^blog\//, "");
}

export function formatDisplayDate(rawDate) {
  if (!rawDate) return "";
  if (typeof rawDate === "string" && !/^\d{4}-\d{2}-\d{2}/.test(rawDate.trim())) {
    return rawDate.trim();
  }
  const d = rawDate instanceof Date ? rawDate : new Date(rawDate);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function toIsoStringOrNull(rawDate) {
  if (!rawDate) return null;
  const d = rawDate instanceof Date ? rawDate : new Date(rawDate);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

export function validateFeaturedImage(featuredImage) {
  if (!featuredImage || typeof featuredImage !== "object") {
    return { ok: false, error: "featuredImage object with a valid url is required." };
  }
  const safeUrl = normalizeBlogImageUrl(featuredImage.url);
  if (!safeUrl) {
    return {
      ok: false,
      error:
        "featuredImage.url must be an HTTPS Cloudinary/ryanclinic.com URL or local /images/ path (no Base64 or clinicryan.com URLs).",
    };
  }
  return {
    ok: true,
    value: {
      url: safeUrl,
      publicId: featuredImage.publicId
        ? String(featuredImage.publicId).trim().slice(0, 200)
        : null,
      assetId: featuredImage.assetId
        ? String(featuredImage.assetId).trim().slice(0, 200)
        : null,
      alt: String(featuredImage.alt || "").trim().slice(0, 200),
      width: Number.isFinite(featuredImage.width) ? featuredImage.width : null,
      height: Number.isFinite(featuredImage.height) ? featuredImage.height : null,
      format: featuredImage.format
        ? String(featuredImage.format).trim().toLowerCase().slice(0, 20)
        : null,
    },
  };
}

/**
 * Validates a full blog document for creation/seeding.
 * Defaults `status` to `"draft"` unless explicitly specified and valid.
 */
export function validateBlogDocument(input, { publishedBlogSlugs = new Set() } = {}) {
  const errors = [];

  const slug = normalizeSlug(input?.slug);
  if (!slug || !SLUG_PATTERN.test(slug) || slug.length > 140) {
    errors.push("slug must be a valid lowercase hyphenated URL slug (1–140 chars).");
  }

  const title = String(input?.title || "").trim().slice(0, 180);
  if (title.length < 3) {
    errors.push("title is required (min 3 characters).");
  }

  const detailTitle = String(input?.detailTitle || title).trim().slice(0, 200);
  const excerpt = String(input?.excerpt || "").trim().slice(0, 500);

  const rawStatus = input?.status ? String(input.status).trim().toLowerCase() : "draft";
  if (!ALLOWED_BLOG_STATUSES.has(rawStatus)) {
    errors.push("status must be one of: draft, published, archived.");
  }

  const imgCheck = validateFeaturedImage(input?.featuredImage);
  if (!imgCheck.ok) {
    errors.push(imgCheck.error);
  }

  const { html: contentHtml, unmappedLinks } = sanitizeBlogHtml(
    String(input?.contentHtml || ""),
    { publishedBlogSlugs }
  );

  const author = String(input?.author || "Ryan Clinic").trim().slice(0, 100);
  const category = String(input?.category || "Hair Restoration").trim().slice(0, 80);
  const tags = Array.isArray(input?.tags)
    ? input.tags
        .filter((t) => typeof t === "string" && t.trim())
        .map((t) => t.trim().slice(0, 40))
        .slice(0, 12)
    : [];

  const seo = {
    metaTitle: String(input?.seo?.metaTitle || `${detailTitle} | Ryan Clinic`)
      .trim()
      .slice(0, 160),
    metaDescription: String(input?.seo?.metaDescription || excerpt)
      .trim()
      .slice(0, 320),
    ogImage: input?.seo?.ogImage
      ? normalizeBlogImageUrl(input.seo.ogImage)
      : null,
  };

  if (errors.length > 0) {
    return { ok: false, errors, document: null, unmappedLinks };
  }

  return {
    ok: true,
    errors: [],
    unmappedLinks,
    document: {
      slug,
      title,
      detailTitle,
      excerpt,
      contentHtml,
      featuredImage: imgCheck.value,
      author,
      category,
      tags,
      seo,
      status: rawStatus,
      displayDate: input?.displayDate ? String(input.displayDate).trim().slice(0, 40) : "",
      publishedAt: input?.publishedAt ? new Date(input.publishedAt) : null,
    },
  };
}

/**
 * Maps a validated MongoDB blog document into the exact public frontend DTO
 * consumed by `/blog`, `/blog/[slug]`, `LatestArticles`, and `sitemap.js`.
 */
export function mapBlogDocToPublicDto(doc, { publishedBlogSlugs = new Set() } = {}) {
  const slug = normalizeSlug(doc.slug);
  const { html: safeHtml } = sanitizeBlogHtml(doc.contentHtml || "", {
    publishedBlogSlugs,
  });

  const image = normalizeBlogImageUrl(doc.featuredImage?.url) || "";
  const imageAlt = doc.featuredImage?.alt || doc.detailTitle || doc.title;

  return {
    slug,
    href: `/blog/${slug}`,
    title: doc.title,
    detailTitle: doc.detailTitle || doc.title,
    excerpt: doc.excerpt || "",
    contentHtml: safeHtml,
    image,
    imageAlt,
    date: doc.displayDate || formatDisplayDate(doc.publishedAt),
    publishedAtIso: toIsoStringOrNull(doc.publishedAt),
    updatedAtIso: toIsoStringOrNull(doc.updatedAt),
    seoTitle: doc.seo?.metaTitle || `${doc.detailTitle || doc.title} | Ryan Clinic`,
    seoDescription: doc.seo?.metaDescription || doc.excerpt || "",
    author: doc.author || "Ryan Clinic",
    category: doc.category || "Hair Restoration",
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    source: "database",
  };
}
