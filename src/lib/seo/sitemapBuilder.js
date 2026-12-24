/**
 * Pure, deterministic sitemap entry builder for ryanclinic.com.
 *
 * Combines:
 *   1. Build-time discovered eligible static public App Router routes.
 *   2. Published dynamic blog article slugs (with genuine lastModified only when available).
 *   3. Approved dynamic doctor profile slugs (only status === "approved").
 *   4. Approved /privacy-policy route (only when legal details are complete AND enabled).
 *
 * Enforces canonical origin (`https://www.ryanclinic.com`), non-trailing-slash paths,
 * strict deduplication, mandatory private/draft/redirect/placeholder exclusions, and
 * zero fabricated modification dates, priorities, or change frequencies.
 */

export const CANONICAL_SITEMAP_ORIGIN = "https://www.ryanclinic.com";

const EXCLUDED_PREFIXES = ["/admin", "/api", "/_next"];
const EXCLUDED_SEGMENTS = new Set(["profile-preview", "preview"]);
const STATIC_ASSET_EXT_RE =
  /\.(ico|png|jpe?g|webp|avif|gif|svg|css|js|mjs|cjs|json|xml|txt|woff2?|ttf|eot|glb|gltf|pdf|mp4|webm|map)$/i;

/**
 * Parses a genuine date value into a valid Date instance, or returns null
 * so synthetic/current dates are never fabricated.
 */
function parseGenuineDate(value) {
  if (!value) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  if (typeof value !== "string" || !value.trim()) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Validates and normalizes a candidate public route path to canonical non-trailing-slash
 * format (`""` for homepage root, `"/segment"` for subpages). Returns `null` if excluded
 * or invalid.
 */
export function normalizeSitemapPath(
  rawInput,
  { redirectSources = [] } = {}
) {
  if (typeof rawInput !== "string") return null;
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  // Reject old domain or foreign origins
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.origin !== CANONICAL_SITEMAP_ORIGIN) {
        return null;
      }
      if (parsed.search || parsed.hash) {
        return null;
      }
      return normalizeSitemapPath(parsed.pathname, { redirectSources });
    } catch {
      return null;
    }
  }

  // Reject URL fragments, tracking query parameters, and dynamic route placeholders
  if (
    trimmed.includes("#") ||
    trimmed.includes("?") ||
    trimmed.includes("[") ||
    trimmed.includes("]") ||
    trimmed.includes("clinicryan.com")
  ) {
    return null;
  }

  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  // Collapse repeated slashes and strip trailing slashes
  const collapsed = withLeading.replace(/\/{2,}/g, "/").replace(/\/+$/, "");

  // Reject static asset paths
  if (collapsed && STATIC_ASSET_EXT_RE.test(collapsed)) {
    return null;
  }

  // Reject private/admin/api/internal prefixes
  if (
    EXCLUDED_PREFIXES.some(
      (prefix) => collapsed === prefix || collapsed.startsWith(`${prefix}/`)
    )
  ) {
    return null;
  }

  // Reject preview or underscore internal segments
  const segments = collapsed.split("/").filter(Boolean);
  if (
    segments.some(
      (seg) =>
        EXCLUDED_SEGMENTS.has(seg.toLowerCase()) ||
        seg.startsWith("_") ||
        seg.startsWith("@")
    )
  ) {
    return null;
  }

  // Reject redirect-only source URLs
  const normalizedRedirects = new Set(
    redirectSources.map((r) =>
      String(r || "")
        .trim()
        .replace(/\/{2,}/g, "/")
        .replace(/\/+$/, "")
    )
  );
  if (normalizedRedirects.has(collapsed)) {
    return null;
  }

  return collapsed; // "" for homepage, "/slug" for all subpages
}

/**
 * Determines whether a blog article record is eligible for public sitemap inclusion.
 * Draft, unpublished, archived, withdrawn, and deleted articles are strictly excluded.
 */
function isPublishedArticleEligible(article) {
  if (!article || typeof article !== "object") return false;
  if (!article.slug || typeof article.slug !== "string") return false;
  if (article.isDeleted || article.withdrawn || article.noindex) return false;
  if (
    typeof article.status === "string" &&
    article.status.toLowerCase() !== "published"
  ) {
    return false;
  }
  return true;
}

/**
 * Determines whether a doctor record is eligible for public sitemap inclusion.
 */
function isApprovedDoctorEligible(doctor) {
  if (!doctor || typeof doctor !== "object") return false;
  return (
    doctor.status === "approved" &&
    typeof doctor.slug === "string" &&
    doctor.slug.trim().length > 0 &&
    Boolean(doctor.fullName) &&
    Boolean(doctor.role) &&
    Boolean(doctor.qualifications) &&
    Boolean(doctor.registrationAuthority) &&
    Boolean(doctor.registrationNumber) &&
    Array.isArray(doctor.cities) &&
    doctor.cities.length > 0
  );
}

/**
 * Builds the authoritative, deduplicated, canonical sitemap entries array for Next.js.
 */
export function buildSitemapEntries({
  baseUrl = CANONICAL_SITEMAP_ORIGIN,
  staticRoutes = [],
  articles = [],
  doctors = [],
  privacyPolicyEnabled = false,
  privacyPolicyEffectiveDate = null,
  redirectSources = [],
} = {}) {
  const origin = String(baseUrl || CANONICAL_SITEMAP_ORIGIN).replace(/\/+$/, "");
  const seen = new Set();
  const entries = [];

  function addEntry(rawPath, lastModifiedValue = null) {
    const normalized = normalizeSitemapPath(rawPath, { redirectSources });
    if (normalized === null) return;
    if (seen.has(normalized)) return;
    seen.add(normalized);

    const entry = {
      url: `${origin}${normalized}`,
    };

    const genuineDate = parseGenuineDate(lastModifiedValue);
    if (genuineDate) {
      entry.lastModified = genuineDate;
    }

    entries.push(entry);
  }

  // 1. Build-time discovered static public routes (never includes /privacy-policy unless enabled below)
  for (const route of staticRoutes) {
    const normalized = normalizeSitemapPath(route, { redirectSources });
    if (normalized === "/privacy-policy") continue;
    addEntry(route);
  }

  // 2. Published dynamic blog articles (actual published slugs + genuine timestamps when present)
  for (const article of articles) {
    if (!isPublishedArticleEligible(article)) continue;
    const cleanSlug = article.slug.trim().replace(/^\/+|\/+$/g, "");
    if (!cleanSlug || cleanSlug.includes("/") || cleanSlug.includes("[")) {
      continue;
    }
    const lastMod =
      article.updatedAtIso ||
      article.updatedAt ||
      article.publishedAtIso ||
      article.publishedAt ||
      null;
    addEntry(`/blog/${cleanSlug}`, lastMod);
  }

  // 3. Approved dynamic doctor profile pages (automatically included once approved records exist)
  for (const doctor of doctors) {
    if (!isApprovedDoctorEligible(doctor)) continue;
    const cleanSlug = doctor.slug.trim().replace(/^\/+|\/+$/g, "");
    if (!cleanSlug || cleanSlug.includes("/") || cleanSlug.includes("[")) {
      continue;
    }
    addEntry(`/doctors/${cleanSlug}`, doctor.updatedAt || null);
  }

  // 4. Legal privacy policy — strictly gated on complete legal details + explicit approval flag
  if (privacyPolicyEnabled === true) {
    addEntry("/privacy-policy", privacyPolicyEffectiveDate);
  }

  return entries;
}
