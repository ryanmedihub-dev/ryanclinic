/**
 * Independent parser-based HTML sanitizer and link/image validator for
 * ryanclinic.com blog content.
 *
 * - Uses `sanitize-html` (real HTML parser, never regex-only sanitization).
 * - ZERO clinicryan.com fallbacks or image host allowances.
 * - Flags unsupported internal routes for review instead of creating 404s
 *   or linking to the retired domain.
 */

import sanitizeHtml from "sanitize-html";

const NEW_SITE_HOSTS = new Set(["ryanclinic.com", "www.ryanclinic.com"]);

const ALLOWED_IMAGE_HOSTS = new Set([
  "res.cloudinary.com",
  "www.ryanclinic.com",
  "ryanclinic.com",
]);

export const VERIFIED_SITE_ROUTES = new Set([
  "/",
  "/about-us",
  "/contact-us",
  "/hair-transplant-cost",
  "/gallery",
  "/blog",
  "/doctors",
  "/fue-hair-transplant",
  "/sapphire-fue-hair-transplant",
  "/male-hair-transplant",
  "/female-hair-transplant",
  "/hair-restoration-journey",
  "/hair-transplant-results",
  "/hair-transplant-in-delhi",
  "/hair-transplant-in-mumbai",
  "/hair-transplant-in-hyderabad",
  "/hair-transplant-in-gurgaon",
  "/hair-transplant-in-noida",
]);

const ALLOWED_TAGS = [
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "br",
  "hr",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "blockquote",
  "ul",
  "ol",
  "li",
  "a",
  "img",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "figure",
  "figcaption",
  "code",
  "pre",
];

function normalizePathOnly(rawPath) {
  const cleaned = String(rawPath || "").replace(/\/+$/, "");
  return cleaned || "/";
}

function extractBlogSlugFromPath(normalizedPath) {
  if (!normalizedPath.startsWith("/blog/")) return null;
  const rest = normalizedPath.slice("/blog/".length);
  if (!rest || rest.includes("/") || rest.includes("..")) return null;
  return rest.toLowerCase();
}

/**
 * Validates blog image URLs strictly for independent operation:
 * - Allows local `/images/...` static assets (no `..` or `\`).
 * - Allows HTTPS URLs on `res.cloudinary.com`, `www.ryanclinic.com`, `ryanclinic.com`.
 * - Rejects `clinicryan.com`, `data:`, `javascript:`, protocol-relative `//`,
 *   embedded credentials, and Base64 strings.
 */
export function normalizeBlogImageUrl(rawUrl) {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith("//")) return null;

  if (trimmed.startsWith("/images/")) {
    if (trimmed.includes("..") || trimmed.includes("\\")) return null;
    return trimmed;
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:") return null;
  if (parsed.username || parsed.password) return null;

  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_IMAGE_HOSTS.has(host)) return null;

  return parsed.href;
}

export function validateBlogLink(
  rawHref,
  unmappedCollector = null,
  { publishedBlogSlugs = new Set() } = {}
) {
  if (typeof rawHref !== "string") return null;
  const trimmed = rawHref.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("#")) {
    return { href: trimmed, isExternal: false };
  }
  if (trimmed.startsWith("mailto:") || trimmed.startsWith("tel:")) {
    return { href: trimmed, isExternal: false };
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    const [pathPart, hashPart] = trimmed.split("#");
    const [pathname] = pathPart.split("?");
    const normalized = normalizePathOnly(pathname);

    if (VERIFIED_SITE_ROUTES.has(normalized)) {
      return {
        href: hashPart ? `${normalized}#${hashPart}` : normalized,
        isExternal: false,
      };
    }

    const blogSlug = extractBlogSlugFromPath(normalized);
    if (blogSlug && publishedBlogSlugs.has(blogSlug)) {
      return {
        href: hashPart ? `/blog/${blogSlug}#${hashPart}` : `/blog/${blogSlug}`,
        isExternal: false,
      };
    }

    // Unsupported internal route: flag for review and strip link (never link to clinicryan.com)
    if (unmappedCollector) unmappedCollector.add(normalized);
    return null;
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  if (parsed.username || parsed.password) return null;

  const host = parsed.hostname.toLowerCase();
  if (host === "clinicryan.com" || host === "www.clinicryan.com") {
    if (unmappedCollector) unmappedCollector.add(parsed.href);
    return null;
  }

  const normalizedPath = normalizePathOnly(parsed.pathname);
  if (NEW_SITE_HOSTS.has(host)) {
    const blogSlug = extractBlogSlugFromPath(normalizedPath);
    if (blogSlug && !publishedBlogSlugs.has(blogSlug)) {
      if (unmappedCollector) unmappedCollector.add(normalizedPath);
      return null;
    }
    if (!blogSlug && !VERIFIED_SITE_ROUTES.has(normalizedPath)) {
      if (unmappedCollector) unmappedCollector.add(normalizedPath);
      return null;
    }
    return {
      href: `${normalizedPath}${parsed.hash || ""}`,
      isExternal: false,
    };
  }

  return { href: parsed.href, isExternal: true };
}

export function sanitizeBlogHtml(
  rawHtml,
  { publishedBlogSlugs = new Set() } = {}
) {
  if (typeof rawHtml !== "string" || !rawHtml.trim()) {
    return { html: "", unmappedLinks: [] };
  }

  const unmapped = new Set();

  const html = sanitizeHtml(rawHtml, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "loading"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesAppliedToAttributes: ["href", "src"],
    allowProtocolRelative: false,
    disallowedTagsMode: "discard",
    transformTags: {
      h1: () => ({ tagName: "h2", attribs: {} }),
      a: (tagName, attribs) => {
        const validated = validateBlogLink(attribs.href, unmapped, {
          publishedBlogSlugs,
        });
        if (!validated) {
          return { tagName: "span", attribs: {} };
        }
        const nextAttribs = { href: validated.href };
        if (validated.isExternal) {
          nextAttribs.target = "_blank";
          nextAttribs.rel = "noopener noreferrer";
        }
        return { tagName, attribs: nextAttribs };
      },
      img: (tagName, attribs) => {
        const safeSrc = normalizeBlogImageUrl(attribs.src);
        if (!safeSrc) {
          return { tagName: "span", attribs: {} };
        }
        return {
          tagName,
          attribs: {
            src: safeSrc,
            alt: String(attribs.alt || "").trim().slice(0, 200),
            loading: "lazy",
          },
        };
      },
    },
    exclusiveFilter: (frame) => frame.tag === "span" && !frame.text.trim(),
  }).trim();

  return {
    html,
    unmappedLinks: Array.from(unmapped),
  };
}
