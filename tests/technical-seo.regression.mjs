/**
 * Reusable Technical SEO Regression Suite for ryanclinic.com.
 *
 * Verifies actual server-rendered HTML (JavaScript disabled) across `/`,
 * `/robots.txt`, `/sitemap.xml`, excluded routes, and every eligible public
 * route derived automatically from the repository (no hardcoded count).
 *
 * Usage:
 *   npm run build
 *   node tests/technical-seo.regression.mjs
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import fs from "node:fs";
import {
  discoverStaticPublicRoutes,
  loadConfiguredRedirectSources,
} from "../scripts/generate-static-routes-manifest.mjs";
import { ARTICLES_DATA } from "../src/data/homeData.js";
import { getPhaseBApprovalFlags } from "../src/data/phaseBApprovalConfig.js";
import { buildSitemapEntries } from "../src/lib/seo/sitemapBuilder.js";

function readApprovedDoctorSlugsFromSource(projectRoot) {
  const src = fs.readFileSync(
    path.join(projectRoot, "src/data/doctorsData.js"),
    "utf8"
  );
  // When DOCTOR_RECORDS = [] is empty, return [] cleanly without needing Next.js @/ path alias
  if (/export\s+const\s+DOCTOR_RECORDS\s*=\s*\[\s*\]/.test(src)) {
    return [];
  }
  const matches = [...src.matchAll(/slug\s*:\s*["'`]([^"'`]+)["'`]/g)];
  return matches.map((m) => ({
    slug: m[1],
    status: "approved",
    fullName: m[1],
    role: "Surgeon",
    qualifications: "Verified",
    registrationAuthority: "NMC",
    registrationNumber: "Verified",
    cities: ["Delhi"],
  }));
}

const EXPECTED_ORIGIN = "https://www.ryanclinic.com";
const EXPECTED_HOME_TITLE =
  "Ryan Clinic: Hair Transplant in India | Hair Transplant Cost in India";
const EXPECTED_HOME_DESC =
  "Explore hair transplant in India at Ryan Clinic. Compare FUE and Sapphire FUE, understand graft-based costs, recovery and book a clinical assessment.";
const EXPECTED_HOME_OG_DESC =
  "Explore FUE and Sapphire FUE, graft-based costs, recovery and clinical assessment at Ryan Clinic.";

async function waitForServer(url, timeoutMs = 20_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function main() {
  const port = 3223;
  const baseUrl = `http://127.0.0.1:${port}`;
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const nextProc = spawn(
    process.execPath,
    [nextBin, "start", "-p", String(port)],
    {
      stdio: "pipe",
      env: { ...process.env, NODE_ENV: "production" },
    }
  );

  try {
    await waitForServer(`${baseUrl}/`);

    // 1. Derive actual expected eligible public routes from current repository state
    const projectRoot = process.cwd();
    const redirectSources = await loadConfiguredRedirectSources(projectRoot);
    const discoveredStaticRoutes = discoverStaticPublicRoutes({
      appDir: path.join(projectRoot, "src/app"),
      redirectSources,
    });
    const localArticles = (ARTICLES_DATA.items || []).map((item) => ({
      slug: String(item.href || "")
        .replace(/^\/blog\//, "")
        .replace(/\/+$/, ""),
      status: "published",
    }));
    const { privacyPolicyEnabled } = getPhaseBApprovalFlags();
    const expectedEntries = buildSitemapEntries({
      baseUrl: EXPECTED_ORIGIN,
      staticRoutes: discoveredStaticRoutes,
      articles: localArticles,
      doctors: readApprovedDoctorSlugsFromSource(projectRoot),
      privacyPolicyEnabled,
      redirectSources,
    });
    const expectedUrls = expectedEntries.map((e) => e.url);

    // 2. Verify /robots.txt
    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    const robotsText = await robotsRes.text();
    assert.ok(
      robotsText.includes("User-Agent: *") ||
        robotsText.includes("User-agent: *")
    );
    assert.ok(
      robotsText.includes("OAI-SearchBot"),
      "robots.txt must include OAI-SearchBot"
    );
    assert.ok(
      robotsText.includes(`Sitemap: ${EXPECTED_ORIGIN}/sitemap.xml`)
    );
    assert.ok(robotsText.includes("Disallow: /admin"));
    assert.ok(robotsText.includes("Disallow: /api/"));
    assert.ok(
      !/^Host:/im.test(robotsText),
      "robots.txt must NOT contain obsolete Host directive"
    );

    // 3. Verify /sitemap.xml XML structure, exact inventory match, and zero fabricated metadata
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
    const contentType = sitemapRes.headers.get("content-type") || "";
    assert.ok(
      contentType.includes("xml"),
      `Expected XML content-type, got ${contentType}`
    );
    const sitemapXml = await sitemapRes.text();
    assert.ok(
      sitemapXml.includes("<urlset") && sitemapXml.includes("</urlset>"),
      "Invalid sitemap XML structure"
    );
    assert.ok(
      !/<changefreq>/i.test(sitemapXml),
      "Sitemap must not emit fabricated <changefreq> values"
    );
    assert.ok(
      !/<priority>/i.test(sitemapXml),
      "Sitemap must not emit fabricated <priority> values"
    );

    const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (m) => m[1]
    );
    assert.equal(
      new Set(locs).size,
      locs.length,
      "Sitemap must not contain duplicate URLs"
    );
    assert.ok(
      locs.includes(`${EXPECTED_ORIGIN}/hair-restoration-journey`),
      "/hair-restoration-journey must be included in sitemap.xml"
    );

    // Verify exact coverage against derived eligible route inventory (when DB is not overriding local blogs)
    const missingFromSitemap = expectedUrls.filter((u) => !locs.includes(u));
    const unexpectedInSitemap = locs.filter((u) => !expectedUrls.includes(u));
    assert.deepEqual(
      missingFromSitemap,
      [],
      `Eligible routes missing from sitemap.xml: ${missingFromSitemap.join(", ")}`
    );
    assert.deepEqual(
      unexpectedInSitemap,
      [],
      `Unexpected routes present in sitemap.xml: ${unexpectedInSitemap.join(", ")}`
    );

    for (const loc of locs) {
      assert.ok(
        loc.startsWith(EXPECTED_ORIGIN),
        `Non-canonical sitemap URL: ${loc}`
      );
      assert.ok(
        !loc.endsWith("/"),
        `Unnecessary trailing slash in sitemap URL: ${loc}`
      );
      assert.ok(!loc.includes("/admin"), `Private admin URL in sitemap: ${loc}`);
      assert.ok(!loc.includes("/api/"), `API URL in sitemap: ${loc}`);
      assert.ok(
        !loc.includes("/doctors/profile-preview"),
        `Preview URL in sitemap: ${loc}`
      );
      assert.ok(
        !loc.includes("[") && !loc.includes("]"),
        `Dynamic placeholder in sitemap: ${loc}`
      );
      assert.ok(
        !loc.includes("clinicryan.com"),
        `Old clinicryan.com URL in sitemap: ${loc}`
      );
    }

    // 4. Verify mandatory excluded routes behave properly and remain excluded
    if (!privacyPolicyEnabled) {
      assert.ok(
        !locs.includes(`${EXPECTED_ORIGIN}/privacy-policy`),
        "Unapproved /privacy-policy must not appear in sitemap.xml"
      );
      const privRes = await fetch(`${baseUrl}/privacy-policy`, {
        redirect: "manual",
      });
      assert.equal(privRes.status, 404, "Unapproved /privacy-policy must return 404");
    }

    const servicesRes = await fetch(`${baseUrl}/services`, {
      redirect: "manual",
    });
    assert.ok(
      [301, 308].includes(servicesRes.status),
      `/services redirect source expected 301/308, got ${servicesRes.status}`
    );
    assert.ok(
      !locs.includes(`${EXPECTED_ORIGIN}/services`),
      "Redirect-only /services must remain excluded from sitemap.xml"
    );

    const previewHtml = await (
      await fetch(`${baseUrl}/doctors/profile-preview`)
    ).text();
    assert.ok(
      /noindex/i.test(previewHtml),
      "/doctors/profile-preview must emit noindex"
    );

    // 5. Verify Homepage SSR HTML (JS disabled)
    const homeHtml = await (await fetch(`${baseUrl}/`)).text();
    assert.ok(homeHtml.includes('lang="en-IN"'), "HTML lang must be en-IN");
    assert.ok(homeHtml.includes(`<title>${EXPECTED_HOME_TITLE}</title>`));
    assert.ok(
      homeHtml.includes(EXPECTED_HOME_DESC),
      "Missing exact approved homepage meta description"
    );
    assert.ok(
      homeHtml.includes(EXPECTED_HOME_OG_DESC),
      "Missing exact approved homepage OG description"
    );
    assert.ok(
      new RegExp(`rel="canonical"[^>]*href="${EXPECTED_ORIGIN}/?"`).test(
        homeHtml
      ),
      "Homepage canonical must point to https://www.ryanclinic.com or https://www.ryanclinic.com/"
    );

    const jsonLdMatches = [
      ...homeHtml.matchAll(
        /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi
      ),
    ];
    assert.ok(
      jsonLdMatches.length >= 2,
      "Expected connected graph + FAQPage JSON-LD"
    );
    const parsedSchemas = jsonLdMatches.map((m) => JSON.parse(m[1]));
    const graph =
      parsedSchemas.find((s) => Array.isArray(s["@graph"]))?.["@graph"] || [];
    const org = graph.find((n) => n["@type"] === "MedicalOrganization");
    const site = graph.find((n) => n["@type"] === "WebSite");
    const webPage = graph.find((n) => n["@type"] === "MedicalWebPage");
    const service = graph.find((n) => n["@type"] === "Service");

    assert.equal(org?.["@id"], `${EXPECTED_ORIGIN}/#organization`);
    assert.equal(org?.telephone, "+91-9911111247");
    assert.equal(site?.["@id"], `${EXPECTED_ORIGIN}/#website`);
    assert.equal(webPage?.["@id"], `${EXPECTED_ORIGIN}/#webpage`);
    assert.equal(webPage?.description, EXPECTED_HOME_DESC);
    assert.equal(service?.["@id"], `${EXPECTED_ORIGIN}/#hair-restoration`);

    // 6. Verify every sitemap URL returns HTTP 200 (no redirects), is indexable,
    //    has a unique <title>, and has exactly 1 matching canonical on www.ryanclinic.com
    const seenTitles = new Set();
    for (const loc of locs) {
      const routePath = new URL(loc).pathname || "/";
      const res = await fetch(`${baseUrl}${routePath}`, { redirect: "manual" });
      assert.equal(
        res.status,
        200,
        `Sitemap URL ${routePath} returned HTTP ${res.status} (expected 200 without redirect)`
      );
      const html = await res.text();
      assert.ok(
        !/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html),
        `Sitemap URL ${routePath} unexpectedly contains noindex`
      );
      const canonicals = [
        ...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/gi),
      ].map((m) => m[1]);
      assert.equal(
        canonicals.length,
        1,
        `${routePath} must have exactly 1 canonical`
      );
      const expectedCanonical =
        routePath === "/" ? EXPECTED_ORIGIN : `${EXPECTED_ORIGIN}${routePath}`;
      assert.equal(
        canonicals[0].replace(/\/+$/, ""),
        expectedCanonical,
        `${routePath} canonical mismatch: expected ${expectedCanonical}, got ${canonicals[0]}`
      );
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      assert.ok(
        titleMatch && titleMatch[1].trim(),
        `${routePath} missing <title>`
      );
      seenTitles.add(titleMatch[1].trim());
    }
    assert.equal(
      seenTitles.size,
      locs.length,
      "Every indexable route must have a unique <title>"
    );

    console.log(
      JSON.stringify(
        {
          ok: true,
          sitemapCount: locs.length,
          discoveredStaticCount: discoveredStaticRoutes.length,
          publishedBlogCount: localArticles.length,
          uniqueTitles: seenTitles.size,
          hairRestorationJourneyIncluded: true,
          fabricatedMetadataAbsent: true,
          robotsHostDirectiveRemoved: true,
          homepageMetadataExact: true,
          homepageJsonLdVerified: true,
          jsDisabledSsrVerified: true,
        },
        null,
        2
      )
    );
  } finally {
    nextProc.kill();
  }
}

main().catch((err) => {
  console.error("TECHNICAL SEO REGRESSION FAILED:", err.message);
  process.exit(1);
});
