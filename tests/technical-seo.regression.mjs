/**
 * Reusable Technical SEO Regression Suite for ryanclinic.com (Phase A).
 *
 * Verifies actual server-rendered HTML (JavaScript disabled) across `/`,
 * `/robots.txt`, `/sitemap.xml`, and every discovered public sitemap route.
 *
 * Usage:
 *   npm run build
 *   node tests/technical-seo.regression.mjs
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";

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
  const nextProc = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
    stdio: "pipe",
    env: { ...process.env, NODE_ENV: "production" },
  });

  try {
    await waitForServer(`${baseUrl}/`);

    // 1. Verify /robots.txt
    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    const robotsText = await robotsRes.text();
    assert.ok(robotsText.includes("User-Agent: *") || robotsText.includes("User-agent: *"));
    assert.ok(robotsText.includes("OAI-SearchBot"), "robots.txt must include OAI-SearchBot");
    assert.ok(robotsText.includes(`Sitemap: ${EXPECTED_ORIGIN}/sitemap.xml`));
    assert.ok(robotsText.includes("Disallow: /admin"));
    assert.ok(robotsText.includes("Disallow: /api/"));
    assert.ok(!/^Host:/im.test(robotsText), "robots.txt must NOT contain obsolete Host directive");

    // 2. Verify /sitemap.xml
    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
    const sitemapXml = await sitemapRes.text();
    const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert.ok(locs.length >= 18, `Expected >= 18 sitemap entries, got ${locs.length}`);
    assert.equal(new Set(locs).size, locs.length, "Sitemap must not contain duplicate URLs");

    for (const loc of locs) {
      assert.ok(loc.startsWith(EXPECTED_ORIGIN), `Non-canonical sitemap URL: ${loc}`);
      assert.ok(!loc.includes("/admin"), `Private admin URL in sitemap: ${loc}`);
      assert.ok(!loc.includes("/api/"), `API URL in sitemap: ${loc}`);
      assert.ok(!loc.includes("/doctors/profile-preview"), `Preview URL in sitemap: ${loc}`);
    }

    // 3. Verify Homepage SSR HTML (JS disabled)
    const homeHtml = await (await fetch(`${baseUrl}/`)).text();
    assert.ok(homeHtml.includes('lang="en-IN"'), "HTML lang must be en-IN");
    assert.ok(homeHtml.includes(`<title>${EXPECTED_HOME_TITLE}</title>`));
    assert.ok(homeHtml.includes(EXPECTED_HOME_DESC), "Missing exact approved homepage meta description");
    assert.ok(homeHtml.includes(EXPECTED_HOME_OG_DESC), "Missing exact approved homepage OG description");
    assert.ok(
      new RegExp(`rel="canonical"[^>]*href="${EXPECTED_ORIGIN}/?"`).test(homeHtml),
      "Homepage canonical must point to https://www.ryanclinic.com or https://www.ryanclinic.com/"
    );

    // Parse all JSON-LD scripts on homepage
    const jsonLdMatches = [
      ...homeHtml.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
    ];
    assert.ok(jsonLdMatches.length >= 2, "Expected connected graph + FAQPage JSON-LD");
    const parsedSchemas = jsonLdMatches.map((m) => JSON.parse(m[1]));
    const graph = parsedSchemas.find((s) => Array.isArray(s["@graph"]))?.["@graph"] || [];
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

    // 4. Verify every sitemap route: HTTP 200, unique title, 1 canonical on www.ryanclinic.com
    const seenTitles = new Set();
    for (const loc of locs) {
      const routePath = new URL(loc).pathname || "/";
      const res = await fetch(`${baseUrl}${routePath}`);
      assert.equal(res.status, 200, `Route ${routePath} returned HTTP ${res.status}`);
      const html = await res.text();
      const canonicals = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/gi)].map(
        (m) => m[1]
      );
      assert.equal(canonicals.length, 1, `${routePath} must have exactly 1 canonical`);
      assert.ok(
        canonicals[0].startsWith(EXPECTED_ORIGIN),
        `${routePath} canonical must use ${EXPECTED_ORIGIN}: got ${canonicals[0]}`
      );
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      assert.ok(titleMatch && titleMatch[1].trim(), `${routePath} missing <title>`);
      seenTitles.add(titleMatch[1].trim());
    }
    assert.equal(seenTitles.size, locs.length, "Every indexable route must have a unique <title>");

    console.log(
      JSON.stringify(
        {
          ok: true,
          sitemapCount: locs.length,
          uniqueTitles: seenTitles.size,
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
