/**
 * Isolated Automatic Sitemap & Route Discovery Regression Suite.
 *
 * Uses temporary fixture directories (cleaned up automatically) and pure
 * dependency-injected inputs — never modifies the production source tree.
 *
 * Usage:
 *   node tests/sitemap.regression.mjs
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  discoverStaticPublicRoutes,
  loadConfiguredRedirectSources,
} from "../scripts/generate-static-routes-manifest.mjs";
import {
  CANONICAL_SITEMAP_ORIGIN,
  buildSitemapEntries,
} from "../src/lib/seo/sitemapBuilder.js";
import {
  PRIVACY_POLICY_LEGAL_DETAILS,
  hasCompletePrivacyPolicyLegalDetails,
} from "../src/data/phaseBApprovalConfig.js";

function writeFixtureFile(root, relPath, content) {
  const full = path.join(root, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

async function run() {
  const tmpAppDir = fs.mkdtempSync(path.join(os.tmpdir(), "rc-sitemap-fixture-"));

  try {
    // Build an isolated Next.js App Router fixture tree
    writeFixtureFile(tmpAppDir, "page.js", "export default function Home() {}");
    writeFixtureFile(
      tmpAppDir,
      "hair-restoration-journey/page.js",
      "export default function Journey() {}"
    );
    // Newly introduced eligible static page
    writeFixtureFile(
      tmpAppDir,
      "beard-hair-transplant/page.js",
      "export const metadata = { title: 'Beard Transplant' }; export default function Beard() {}"
    );
    // Route-grouped eligible static page
    writeFixtureFile(
      tmpAppDir,
      "(treatments)/eyebrow-hair-transplant/page.js",
      "export default function Eyebrow() {}"
    );
    // Static noindex page (must be excluded automatically)
    writeFixtureFile(
      tmpAppDir,
      "internal-landing/page.js",
      `export const metadata = {\n  title: "Internal",\n  robots: { index: false, follow: false },\n};\nexport default function Internal() {}`
    );
    // Admin, API, preview, dynamic, privacy-policy, and redirect source routes (all excluded from static discovery)
    writeFixtureFile(tmpAppDir, "admin/page.js", "export default function Admin() {}");
    writeFixtureFile(tmpAppDir, "admin/login/page.js", "export default function AdminLogin() {}");
    writeFixtureFile(tmpAppDir, "api/leads/route.js", "export async function POST() {}");
    writeFixtureFile(
      tmpAppDir,
      "doctors/profile-preview/page.js",
      `export const metadata = {\n  robots: { index: false, follow: false },\n};\nexport default function Preview() {}`
    );
    writeFixtureFile(tmpAppDir, "blog/[slug]/page.js", "export default function BlogSlug() {}");
    writeFixtureFile(tmpAppDir, "doctors/[slug]/page.js", "export default function DocSlug() {}");
    writeFixtureFile(tmpAppDir, "privacy-policy/page.js", "export default function Privacy() {}");
    writeFixtureFile(tmpAppDir, "services/page.js", "export default function Services() {}");

    // 1. Verify build-time static route discovery against isolated fixture
    const discoveredFixtureRoutes = discoverStaticPublicRoutes({
      appDir: tmpAppDir,
      redirectSources: ["/services"],
    });

    assert.deepEqual(discoveredFixtureRoutes, [
      "/",
      "/beard-hair-transplant",
      "/eyebrow-hair-transplant",
      "/hair-restoration-journey",
    ]);

    // 2. Verify production redirect sources are loaded from next.config.mjs
    const prodRedirects = await loadConfiguredRedirectSources(process.cwd());
    assert.ok(
      prodRedirects.includes("/services"),
      "Expected /services redirect source to be discovered from next.config.mjs"
    );

    // 3. Verify sitemapBuilder rules: newly published / unpublished / withdrawn blogs,
    //    dynamic placeholders, duplicates, private/admin/api routes, fragments, tracking params,
    //    old domain URLs, and unapproved vs approved privacy policy.
    const entriesUnapprovedPrivacy = buildSitemapEntries({
      staticRoutes: [
        ...discoveredFixtureRoutes,
        "/beard-hair-transplant/", // duplicate with trailing slash
        "/hair-restoration-journey#section", // fragment
        "/hair-restoration-journey?utm_source=google", // tracking param
        "/blog/[slug]", // dynamic placeholder
        "/doctors/[slug]", // dynamic placeholder
        "/admin",
        "/admin/login",
        "/api/leads",
        "/doctors/profile-preview",
        "/services", // redirect source
        "/privacy-policy", // must stay excluded when privacyPolicyEnabled is false
        "/images/hero.jpg", // static asset
        "https://www.clinicryan.com/old-page", // old domain
      ],
      articles: [
        {
          slug: "new-published-guide",
          status: "published",
          updatedAtIso: "2026-12-20T10:00:00.000Z",
        },
        {
          slug: "local-guide-without-date",
          // no status (local editorial fallback), no date -> must NOT fabricate lastModified
        },
        {
          slug: "draft-unpublished-guide",
          status: "draft",
        },
        {
          slug: "withdrawn-archived-guide",
          status: "archived",
        },
        {
          slug: "deleted-guide",
          status: "published",
          isDeleted: true,
        },
        {
          slug: "explicit-withdrawn-guide",
          status: "published",
          withdrawn: true,
        },
        {
          slug: "[slug]",
          status: "published",
        },
      ],
      doctors: [
        {
          slug: "dr-approved-example",
          status: "approved",
          fullName: "Dr. Approved Example",
          role: "Hair Transplant Surgeon",
          qualifications: "MBBS, MD",
          registrationAuthority: "NMC",
          registrationNumber: "NMC-00001",
          cities: ["Delhi"],
        },
        {
          slug: "dr-draft-example",
          status: "draft",
          fullName: "Dr. Draft Example",
          role: "Hair Transplant Surgeon",
          qualifications: "MBBS",
          registrationAuthority: "NMC",
          registrationNumber: "NMC-00002",
          cities: ["Delhi"],
        },
      ],
      privacyPolicyEnabled: false,
      redirectSources: ["/services"],
    });

    const urlsUnapproved = entriesUnapprovedPrivacy.map((e) => e.url);

    // No duplicates
    assert.equal(new Set(urlsUnapproved).size, urlsUnapproved.length);

    // Included expected canonical entries
    assert.ok(urlsUnapproved.includes(CANONICAL_SITEMAP_ORIGIN));
    assert.ok(urlsUnapproved.includes(`${CANONICAL_SITEMAP_ORIGIN}/hair-restoration-journey`));
    assert.ok(urlsUnapproved.includes(`${CANONICAL_SITEMAP_ORIGIN}/beard-hair-transplant`));
    assert.ok(urlsUnapproved.includes(`${CANONICAL_SITEMAP_ORIGIN}/eyebrow-hair-transplant`));
    assert.ok(urlsUnapproved.includes(`${CANONICAL_SITEMAP_ORIGIN}/blog/new-published-guide`));
    assert.ok(urlsUnapproved.includes(`${CANONICAL_SITEMAP_ORIGIN}/blog/local-guide-without-date`));
    assert.ok(urlsUnapproved.includes(`${CANONICAL_SITEMAP_ORIGIN}/doctors/dr-approved-example`));

    // Excluded invalid/private/unpublished/withdrawn/placeholder entries
    for (const forbidden of [
      "/blog/draft-unpublished-guide",
      "/blog/withdrawn-archived-guide",
      "/blog/deleted-guide",
      "/blog/explicit-withdrawn-guide",
      "/blog/[slug]",
      "/doctors/[slug]",
      "/doctors/dr-draft-example",
      "/doctors/profile-preview",
      "/admin",
      "/admin/login",
      "/api/leads",
      "/services",
      "/privacy-policy",
      "/images/hero.jpg",
      "clinicryan.com",
      "#section",
      "?utm_source",
    ]) {
      assert.ok(
        !urlsUnapproved.some((u) => u.includes(forbidden)),
        `Forbidden URL leaked into sitemap: ${forbidden}`
      );
    }

    // Genuine lastModified preserved only when real source date exists; zero fabricated metadata
    const datedEntry = entriesUnapprovedPrivacy.find((e) =>
      e.url.endsWith("/blog/new-published-guide")
    );
    const undatedEntry = entriesUnapprovedPrivacy.find((e) =>
      e.url.endsWith("/blog/local-guide-without-date")
    );
    assert.ok(datedEntry?.lastModified instanceof Date);
    assert.equal(datedEntry.lastModified.toISOString(), "2026-12-20T10:00:00.000Z");
    assert.equal(undatedEntry?.lastModified, undefined);

    for (const entry of entriesUnapprovedPrivacy) {
      assert.equal(entry.changeFrequency, undefined, "Must not fabricate changeFrequency");
      assert.equal(entry.priority, undefined, "Must not fabricate priority");
      assert.ok(entry.url.startsWith(CANONICAL_SITEMAP_ORIGIN));
      assert.ok(!entry.url.endsWith("/"), `Unexpected trailing slash: ${entry.url}`);
    }

    // 4. Verify fail-closed privacy policy legal completeness guard
    assert.equal(
      hasCompletePrivacyPolicyLegalDetails(PRIVACY_POLICY_LEGAL_DETAILS),
      false,
      "Current production privacy policy legal details must fail closed while incomplete"
    );
    assert.equal(
      hasCompletePrivacyPolicyLegalDetails({
        legalEntityName: "Ryan Clinic Pvt Ltd",
        registeredOffice: "[Pending address]",
        retentionSchedule: "3 years",
        userRightsProcedure: "Email privacy desk",
        grievanceOfficer: "Compliance Officer",
        effectiveDate: "2026-12-24",
      }),
      false,
      "Placeholder legal details must fail closed"
    );
    const completeLegalDetails = {
      legalEntityName: "Ryan Clinic Medical Services Pvt. Ltd.",
      registeredOffice: "CD 163, Dakshini Pitampura, New Delhi 110034",
      retentionSchedule: "Retained for consultation coordination and legal obligations.",
      userRightsProcedure: "Submit access or deletion requests via written notice.",
      grievanceOfficer: "Designated Grievance Officer, Ryan Clinic",
      effectiveDate: "2026-12-24",
    };
    assert.equal(hasCompletePrivacyPolicyLegalDetails(completeLegalDetails), true);

    // 5. Verify approved privacy policy IS included under valid approval state
    const entriesApprovedPrivacy = buildSitemapEntries({
      staticRoutes: discoveredFixtureRoutes,
      privacyPolicyEnabled:
        hasCompletePrivacyPolicyLegalDetails(completeLegalDetails) && true,
      privacyPolicyEffectiveDate: completeLegalDetails.effectiveDate,
      redirectSources: ["/services"],
    });
    const privacyEntry = entriesApprovedPrivacy.find(
      (e) => e.url === `${CANONICAL_SITEMAP_ORIGIN}/privacy-policy`
    );
    assert.ok(privacyEntry, "Approved privacy policy must be included in sitemap");
    assert.ok(privacyEntry.lastModified instanceof Date);

    console.log(
      JSON.stringify(
        {
          ok: true,
          checksPassed: 11,
          fixtureStaticRoutesDiscovered: discoveredFixtureRoutes.length,
          prodRedirectExclusions: prodRedirects,
        },
        null,
        2
      )
    );
  } finally {
    fs.rmSync(tmpAppDir, { recursive: true, force: true });
  }
}

run().catch((err) => {
  console.error("SITEMAP REGRESSION FAILED:", err);
  process.exit(1);
});
