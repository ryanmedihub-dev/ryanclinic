/**
 * Independent Phase B Blog, Media, Sanitization & Shutdown-Simulation Regression Suite.
 *
 * Self-verifies `server-only` guards, then re-execs with `--conditions=react-server`.
 * Installs a global `fetch` interceptor that HARD-FAILS any network request to
 * `clinicryan.com` or any of its subdomains to prove zero runtime dependency.
 *
 * NOTE: Mocked repository/Cloudinary tests validate application logic and contracts;
 * they do NOT substitute for live MongoDB or live Cloudinary integration verification.
 */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const IS_REACT_SERVER = process.env.__RYAN_PHASE_B_CHILD === "1";

if (!IS_REACT_SERVER) {
  let threwServerOnly = false;
  try {
    await import("../src/lib/media/cloudinary.js");
  } catch (err) {
    threwServerOnly = String(err?.message || "").includes("Server Component");
  }
  assert.equal(
    threwServerOnly,
    true,
    "src/lib/media/cloudinary.js must enforce `server-only`"
  );

  const res = spawnSync(
    process.execPath,
    ["--conditions=react-server", process.argv[1]],
    {
      stdio: "inherit",
      env: { ...process.env, __RYAN_PHASE_B_CHILD: "1", RYAN_TEST_MODE: "1" },
    }
  );
  process.exit(res.status ?? 1);
}

// --- Complete clinicryan.com shutdown guard ---
delete process.env.RYAN_LEGACY_API_ORIGIN;
delete process.env.RYAN_ALLOW_LOOPBACK_LEGACY_ORIGIN;

const originalFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input?.url || "";
  if (/clinicryan\.com/i.test(url)) {
    throw new Error(`SHUTDOWN VIOLATION: Attempted request to retired domain: ${url}`);
  }
  return originalFetch(input, init);
};

const {
  normalizeBlogImageUrl,
  sanitizeBlogHtml,
} = await import("../src/lib/content/blogs/sanitize.js");
const { validateBlogDocument } = await import("../src/lib/content/blogs/validation.js");
const { setBlogRepositoryAdapterForTests } = await import(
  "../src/lib/content/blogs/repository.js"
);
const {
  getPublishedArticleBySlug,
  getPublishedArticleSlugs,
  getPublishedArticles,
  resetBlogCacheForTests,
} = await import("../src/lib/content/blogs/service.js");
const {
  MAX_IMAGE_BYTES,
  validateImageUpload,
} = await import("../src/lib/media/validation.js");
const {
  getCloudinaryConfigStatus,
  setCloudinaryAdapterForTests,
} = await import("../src/lib/media/cloudinary.js");
const { uploadValidatedMedia } = await import("../src/lib/media/service.js");

try {
  // 1. HTML Sanitization: strips scripts, event handlers, iframes, clinicryan.com links/images
  const { html, unmappedLinks } = sanitizeBlogHtml(
    `<h1>Heading</h1><p>Safe text</p><script>alert(1)</script><a href="/fue-hair-transplant">FUE</a><a href="/unknown-old-route">Old</a><a href="https://www.clinicryan.com/old">Legacy</a><img src="https://www.clinicryan.com/a.jpg" alt="x" /><img src="https://res.cloudinary.com/demo/image/upload/v1/sample.jpg" alt="Good" />`,
    { publishedBlogSlugs: new Set(["my-article"]) }
  );
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes("clinicryan.com"));
  assert.ok(html.includes('href="/fue-hair-transplant"'));
  assert.ok(html.includes("res.cloudinary.com"));
  assert.ok(unmappedLinks.includes("/unknown-old-route"));

  // 2. Blog image URL validation rejects clinicryan.com & data: Base64
  assert.equal(normalizeBlogImageUrl("https://www.clinicryan.com/img.jpg"), null);
  assert.equal(normalizeBlogImageUrl("data:image/png;base64,AAAA"), null);
  assert.equal(
    normalizeBlogImageUrl("https://res.cloudinary.com/ryan/image/upload/v1/a.jpg"),
    "https://res.cloudinary.com/ryan/image/upload/v1/a.jpg"
  );
  assert.equal(normalizeBlogImageUrl("/images/blog/a.jpg"), "/images/blog/a.jpg");

  // 3. Blog document validation defaults to draft & enforces valid slug/image
  const draftCheck = validateBlogDocument({
    slug: "My-New-Article",
    title: "My New Article",
    featuredImage: { url: "https://res.cloudinary.com/ryan/image/upload/v1/a.jpg", alt: "Alt" },
  });
  assert.equal(draftCheck.ok, true);
  assert.equal(draftCheck.document.status, "draft");
  assert.equal(draftCheck.document.slug, "my-new-article");

  const badDoc = validateBlogDocument({
    slug: "bad slug!",
    title: "A",
    featuredImage: { url: "data:image/png;base64,123" },
  });
  assert.equal(badDoc.ok, false);
  assert.ok(badDoc.errors.length >= 2);

  // 4. Independent blog service: draft/archived excluded, no local resurrection after archive
  const store = [
    {
      slug: "how-many-hair-grafts-do-you-need",
      title: "DB Updated Graft Guide",
      detailTitle: "DB Updated Graft Guide",
      excerpt: "Updated excerpt",
      contentHtml: "<p>Updated content</p>",
      featuredImage: { url: "https://res.cloudinary.com/ryan/image/upload/v1/a.jpg", alt: "A" },
      status: "published",
      publishedAt: new Date("2026-12-20T00:00:00Z"),
      updatedAt: new Date("2026-12-21T00:00:00Z"),
    },
    {
      slug: "draft-only-article",
      title: "Draft Article",
      featuredImage: { url: "https://res.cloudinary.com/ryan/image/upload/v1/b.jpg", alt: "B" },
      status: "draft",
      publishedAt: null,
      updatedAt: new Date(),
    },
    {
      slug: "how-many-grafts-needed-for-hairline-restoration",
      title: "Archived Local Article",
      featuredImage: { url: "https://res.cloudinary.com/ryan/image/upload/v1/c.jpg", alt: "C" },
      status: "archived",
      publishedAt: new Date("2026-01-01T00:00:00Z"),
      updatedAt: new Date(),
    },
  ];

  let failDb = false;
  setBlogRepositoryAdapterForTests({
    async listPublishedBlogs() {
      if (failDb) throw new Error("Simulated DB outage");
      return store.filter((b) => b.status === "published");
    },
    async listAllKnownSlugs() {
      if (failDb) throw new Error("Simulated DB outage");
      return store.map((b) => ({ slug: b.slug, status: b.status }));
    },
  });

  resetBlogCacheForTests();
  const { articles, source } = await getPublishedArticles();
  assert.equal(source, "database");
  assert.equal(articles.length, 1);
  assert.equal(articles[0].title, "DB Updated Graft Guide");

  const slugs = await getPublishedArticleSlugs();
  assert.deepEqual(slugs, ["how-many-hair-grafts-do-you-need"]);

  // Draft & archived return not_found (no local resurrection!)
  assert.equal((await getPublishedArticleBySlug("draft-only-article")).status, "not_found");
  assert.equal(
    (await getPublishedArticleBySlug("how-many-grafts-needed-for-hairline-restoration")).status,
    "not_found"
  );

  // Runtime update without rebuild: mutate DB, reset cache, verify new title appears
  store[0].title = "Runtime Updated Title";
  resetBlogCacheForTests();
  const updatedRes = await getPublishedArticleBySlug("how-many-hair-grafts-do-you-need");
  assert.equal(updatedRes.status, "found");
  assert.equal(updatedRes.article.title, "Runtime Updated Title");

  // Database outage with cold cache -> unavailable (never serves unpublished records)
  failDb = true;
  resetBlogCacheForTests();
  const outageRes = await getPublishedArticleBySlug("how-many-hair-grafts-do-you-need");
  assert.equal(outageRes.status, "unavailable");
  failDb = false;

  // 5. Image upload validation: rejects SVG/script, oversized buffers, accepts valid PNG
  const svgBuf = Buffer.from("<svg><script>alert(1)</script></svg>");
  assert.equal(validateImageUpload({ buffer: svgBuf, filename: "x.svg", category: "blogs" }).ok, false);

  const validPngHeader = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
  ]);
  const bigBuf = Buffer.concat([validPngHeader, Buffer.alloc(MAX_IMAGE_BYTES + 10)]);
  assert.equal(validateImageUpload({ buffer: bigBuf, filename: "big.png", category: "blogs" }).ok, false);

  const goodCheck = validateImageUpload({
    buffer: validPngHeader,
    filename: "Hairline Guide.png",
    category: "blogs",
    alt: "Hairline restoration diagram",
  });
  assert.equal(goodCheck.ok, true);
  assert.equal(goodCheck.folder, "ryanclinic/blogs");
  assert.equal(goodCheck.format, "png");

  // 6. Cloudinary secret isolation & mock upload DTO mapping
  delete process.env.CLOUDINARY_API_SECRET;
  assert.equal(getCloudinaryConfigStatus().configured, false);

  setCloudinaryAdapterForTests({
    async uploadBuffer(_buf, { folder }) {
      return {
        secure_url: `https://res.cloudinary.com/ryanclinic/image/upload/v1/${folder}/sample.png`,
        public_id: `${folder}/sample`,
        asset_id: "asset_abc123",
        width: 1200,
        height: 675,
        format: "png",
        bytes: 12345,
      };
    },
  });

  const uploadRes = await uploadValidatedMedia({
    buffer: validPngHeader,
    filename: "sample.png",
    category: "blogs",
    alt: "Sample blog image",
    dryRun: false,
  });
  assert.equal(uploadRes.ok, true);
  assert.equal(uploadRes.asset.publicId, "ryanclinic/blogs/sample");
  assert.ok(uploadRes.asset.url.startsWith("https://res.cloudinary.com/"));

  console.log("PASS: Phase B independent blog, Cloudinary media, sanitization, and shutdown-simulation suite");
} finally {
  setBlogRepositoryAdapterForTests(null);
  setCloudinaryAdapterForTests(null);
  globalThis.fetch = originalFetch;
}
