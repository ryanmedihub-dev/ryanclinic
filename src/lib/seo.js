/**
 * Shared SEO metadata and JSON-LD builders for ryanclinic.com.
 * Follows the repository's non-trailing-slash canonical convention
 * (https://www.ryanclinic.com/<slug>) and Next.js App Router metadata API.
 */

import { SITE_BASE_URL, SITE_META } from "@/data/siteConfig";

/**
 * Normalize a relative path or absolute URL to the repository's canonical format.
 */
export function buildCanonicalUrl(canonicalPath = "/") {
  if (!canonicalPath || canonicalPath === "/") {
    return SITE_BASE_URL;
  }
  if (canonicalPath.startsWith("http://") || canonicalPath.startsWith("https://")) {
    return canonicalPath.replace(/\/+$/, "");
  }
  const normalized = canonicalPath.startsWith("/")
    ? canonicalPath
    : `/${canonicalPath}`;
  return `${SITE_BASE_URL}${normalized.replace(/\/+$/, "")}`;
}

/**
 * Build consistent Next.js App Router page metadata with OpenGraph, Twitter,
 * canonical, and robots defaults. Page-specific overrides are preserved.
 */
export function buildPageMetadata({
  title,
  description,
  canonicalPath = "/",
  ogImagePath = SITE_META.defaultOgImage.url,
  ogImageAlt = SITE_META.defaultOgImage.alt,
  robots = {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
}) {
  const canonicalUrl = buildCanonicalUrl(canonicalPath);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots,
    openGraph: {
      locale: SITE_META.locale,
      type: "website",
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_META.brandName,
      images: [
        {
          url: ogImagePath,
          width: SITE_META.defaultOgImage.width,
          height: SITE_META.defaultOgImage.height,
          type: SITE_META.defaultOgImage.type,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: ogImagePath,
          alt: ogImageAlt,
        },
      ],
    },
  };
}

/**
 * Build a Schema.org BreadcrumbList node from [{ name, path }].
 */
export function buildBreadcrumbJsonLd(items = [], id = null) {
  const node = {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
  if (id) node["@id"] = id;
  return node;
}
