import { connection } from "next/server";
import { SITE_BASE_URL } from "@/data/siteConfig";
import {
  PRIVACY_POLICY_LEGAL_DETAILS,
  getPhaseBApprovalFlags,
} from "@/data/phaseBApprovalConfig";
import { getApprovedDoctors } from "@/data/doctorsData";
import { getPublishedArticles } from "@/lib/content/blogs/service";
import {
  CONFIGURED_REDIRECT_SOURCES,
  DISCOVERED_STATIC_PUBLIC_ROUTES,
} from "@/generated/staticPublicRoutes";
import { buildSitemapEntries } from "@/lib/seo/sitemapBuilder";

/**
 * Automatic, Vercel-safe sitemap generator for https://www.ryanclinic.com/sitemap.xml.
 *
 * - Static public pages (treatments, cities, core info pages) are discovered
 *   automatically at build time via `scripts/generate-static-routes-manifest.mjs`
 *   with zero runtime filesystem scanning.
 * - Published dynamic blog articles are resolved from `getPublishedArticles()`
 *   (5-minute in-memory TTL cache; local fallback while MongoDB is paused).
 * - Approved dynamic doctor profiles are resolved from `getApprovedDoctors()`.
 * - `/privacy-policy` is included ONLY when all 6 mandatory legal fields are
 *   complete AND `RYAN_ENABLE_PRIVACY_POLICY=1` (`privacyPolicyEnabled === true`).
 */
export default async function sitemap() {
  await connection();

  const { articles } = await getPublishedArticles();
  const approvedDoctors = getApprovedDoctors();
  const { privacyPolicyEnabled } = getPhaseBApprovalFlags();

  return buildSitemapEntries({
    baseUrl: SITE_BASE_URL,
    staticRoutes: DISCOVERED_STATIC_PUBLIC_ROUTES,
    articles,
    doctors: approvedDoctors,
    privacyPolicyEnabled,
    privacyPolicyEffectiveDate: privacyPolicyEnabled
      ? PRIVACY_POLICY_LEGAL_DETAILS.effectiveDate
      : null,
    redirectSources: CONFIGURED_REDIRECT_SOURCES,
  });
}
