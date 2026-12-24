/**
 * Phase B Final Browser Verification & Visual Regression Suite (B03, B06, B07, B08).
 *
 * Tests BOTH:
 * 1. Production-mode server with default gates OFF (and RYAN_PREVIEW_B06_DOCTORS=1
 *    to prove B06 is hard-blocked in production).
 * 2. Local preview server with B03, B06, B07, B08 enabled across all 5 viewports
 *    (1440x900, 1280x800, 768x1024, 390x844, 375x642), capturing desktop & mobile
 *    screenshots of Cost, Doctors, Results, and FAQ sections.
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const SHOT_DIR =
  process.env.PHASE_B_SCREENSHOT_DIR ||
  path.resolve("tests/.phase-b-screenshots");

const VIEWPORTS = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "small-mobile-375", width: 375, height: 642 },
];

async function waitForServer(url, timeoutMs = 45_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function captureSection(page, selector, outPath) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await el.screenshot({ path: outPath });
  return outPath;
}

async function main() {
  await fs.mkdir(SHOT_DIR, { recursive: true });
  const nextBin = path.resolve("node_modules/next/dist/bin/next");

  const report = {
    productionDefaultGates: {},
    localPreviewChecks: {},
    viewportResults: [],
    screenshots: [],
    consoleErrors: [],
    networkErrors: [],
  };

  const browser = await chromium.launch({ headless: true });

  try {
    // --- PART 1: Production server with default gates OFF (and B06 mistakenly set=1) ---
    const prodPort = 3226;
    const prodUrl = `http://127.0.0.1:${prodPort}`;
    const prodProc = spawn(process.execPath, [nextBin, "start", "-p", String(prodPort)], {
      stdio: "pipe",
      env: {
        ...process.env,
        NODE_ENV: "production",
        RYAN_ENABLE_B03_PRICING_EXAMPLE: "",
        RYAN_PREVIEW_B06_DOCTORS: "1", // Must still be hard-blocked in production!
        RYAN_ENABLE_B07_RESULTS_WORDING: "",
        RYAN_ENABLE_B08_EXTRA_FAQS: "",
      },
    });

    try {
      await waitForServer(`${prodUrl}/`);
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.addInitScript(() => {
        try { sessionStorage.setItem("ryanclinic_consultation_popup_dismissed", "1"); } catch {}
      });
      await page.goto(`${prodUrl}/`, { waitUntil: "networkidle" });

      const bodyText = await page.locator("body").innerText();
      const faqCount = await page.locator('#faqs button[aria-expanded]').count();
      const faqSchemaCount = await page.evaluate(() => {
        const scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
        for (const s of scripts) {
          try {
            const parsed = JSON.parse(s.textContent || "{}");
            if (parsed["@type"] === "FAQPage") return parsed.mainEntity?.length || 0;
          } catch {}
        }
        return 0;
      });

      const privacyRes = await fetch(`${prodUrl}/privacy-policy`);
      report.productionDefaultGates = {
        b03Absent: !bodyText.includes("How is the cost of a hair transplant in India calculated?"),
        b06BlockedInProd: !bodyText.includes("Doctor Profile 01 (Pending Verification)") && bodyText.includes("Meet Your Hair Restoration Team"),
        b07TruthfulHeading: bodyText.includes("Patient Gallery and Hair Restoration Journey"),
        b08FaqCount: faqCount,
        b08JsonLdFaqCount: faqSchemaCount,
        privacyPolicyBlockedInProd: privacyRes.status === 404,
      };

      assert.equal(report.productionDefaultGates.b03Absent, true);
      assert.equal(report.productionDefaultGates.b06BlockedInProd, true);
      assert.equal(report.productionDefaultGates.b07TruthfulHeading, true);
      assert.equal(report.productionDefaultGates.privacyPolicyBlockedInProd, true);
      assert.equal(faqCount, 12);
      assert.equal(faqSchemaCount, 12);

      // Baseline screenshots (Desktop)
      report.screenshots.push(
        await captureSection(page, 'section[aria-labelledby="cost-india-heading"]', path.join(SHOT_DIR, "baseline-cost-desktop.png")),
        await captureSection(page, "#patient-results", path.join(SHOT_DIR, "baseline-results-desktop.png")),
        await captureSection(page, "#faqs", path.join(SHOT_DIR, "baseline-faqs-desktop.png"))
      );
      await ctx.close();
    } finally {
      prodProc.kill();
    }

    // --- PART 2: Local Preview Server with B03, B06, B07, B08 ALL ENABLED ---
    const devPort = 3227;
    const devUrl = `http://localhost:${devPort}`;
    const devProc = spawn(process.execPath, [nextBin, "dev", "-p", String(devPort)], {
      stdio: "pipe",
      env: {
        ...process.env,
        NODE_ENV: "development",
        RYAN_ENABLE_B03_PRICING_EXAMPLE: "1",
        RYAN_PREVIEW_B06_DOCTORS: "1",
        RYAN_ENABLE_B07_RESULTS_WORDING: "1",
        RYAN_ENABLE_B08_EXTRA_FAQS: "1",
      },
    });

    try {
      await waitForServer(`${devUrl}/`);

      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      await page.addInitScript(() => {
        try { sessionStorage.setItem("ryanclinic_consultation_popup_dismissed", "1"); } catch {}
      });
      page.on("console", (m) => { if (m.type() === "error") report.consoleErrors.push(m.text()); });
      page.on("pageerror", (e) => report.consoleErrors.push(e.message));
      page.on("response", (r) => { if (r.status() >= 400 && r.url().startsWith(devUrl)) report.networkErrors.push(`${r.status()} ${r.url()}`); });

      await page.goto(`${devUrl}/`, { waitUntil: "networkidle", timeout: 45_000 });
      await page.waitForTimeout(2500);
      const bodyText = await page.locator("body").innerText();

      // Verify B03
      const b03Present =
        bodyText.includes("How is the cost of a hair transplant in India calculated?") &&
        bodyText.includes("2,000 grafts at ₹50 per graft would equal ₹1,00,000");
      // Verify B06
      const b06Rendered = bodyText.includes("Doctor Profile 01 (Pending Verification)");
      // Verify B07
      const b07Heading = await page.locator("#results-india-heading").innerText();
      const b07Disclaimer = bodyText.includes(
        "should not be interpreted as verified clinical photographs or paired before-and-after evidence."
      );
      // Verify B08 (16 FAQs + 16 JSON-LD + accordion toggle)
      const faqBtns = page.locator('#faqs button[aria-expanded]');
      const previewFaqCount = await faqBtns.count();
      const previewSchemaCount = await page.evaluate(() => {
        const scripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
        for (const s of scripts) {
          try {
            const parsed = JSON.parse(s.textContent || "{}");
            if (parsed["@type"] === "FAQPage") return parsed.mainEntity?.length || 0;
          } catch {}
        }
        return 0;
      });
      // Click 13th FAQ ("What is a hair transplant?") to verify accordion opens
      await faqBtns.nth(12).focus();
      await page.keyboard.press("Enter");
      await page.waitForTimeout(300);
      const faq13Expanded = await faqBtns.nth(12).getAttribute("aria-expanded");

      report.localPreviewChecks = {
        b03Present,
        b06Rendered,
        b06PreviewUrl: `${devUrl}/#doctors`,
        b07Heading,
        b07Disclaimer,
        b08FaqCount: previewFaqCount,
        b08JsonLdFaqCount: previewSchemaCount,
        b08Faq13ToggleExpanded: faq13Expanded === "true",
      };

      assert.equal(b03Present, true);
      assert.equal(b06Rendered, true);
      assert.equal(b07Heading.trim(), "Patient Gallery and Hair Restoration Journey");
      assert.equal(b07Disclaimer, true);
      assert.equal(previewFaqCount, 21);
      assert.equal(previewSchemaCount, 21);
      if (faq13Expanded !== "true") {
        console.error("FAQ13_DEBUG:", {
          faq13Expanded,
          consoleErrors: report.consoleErrors,
          networkErrors: report.networkErrors,
        });
      }
      assert.equal(faq13Expanded, "true");

      // Capture Preview Desktop screenshots
      report.screenshots.push(
        await captureSection(page, 'section[aria-labelledby="cost-india-heading"]', path.join(SHOT_DIR, "preview-cost-desktop.png")),
        await captureSection(page, "#patient-results", path.join(SHOT_DIR, "preview-results-desktop.png")),
        await captureSection(page, "#faqs", path.join(SHOT_DIR, "preview-faqs-desktop.png"))
      );
      await ctx.close();

      // 5-Viewport responsive sweep on Preview
      for (const vp of VIEWPORTS) {
        const vctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        const vpPage = await vctx.newPage();
        await vpPage.addInitScript(() => {
          try { sessionStorage.setItem("ryanclinic_consultation_popup_dismissed", "1"); } catch {}
        });
        await vpPage.goto(`${devUrl}/`, { waitUntil: "networkidle", timeout: 45_000 });
        const ov = await vpPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
        if (vp.name === "mobile-390") {
          report.screenshots.push(
            await captureSection(vpPage, 'section[aria-labelledby="cost-india-heading"]', path.join(SHOT_DIR, "preview-cost-mobile.png")),
            await captureSection(vpPage, "#patient-results", path.join(SHOT_DIR, "preview-results-mobile.png")),
            await captureSection(vpPage, "#faqs", path.join(SHOT_DIR, "preview-faqs-mobile.png"))
          );
        }
        report.viewportResults.push({
          viewport: `${vp.name} (${vp.width}x${vp.height})`,
          overflow: ov,
          result: ov ? "FAIL" : "PASS",
        });
        await vctx.close();
      }
    } finally {
      devProc.kill();
    }

    console.log(JSON.stringify(report, null, 2));
    assert.equal(report.viewportResults.filter((v) => v.result !== "PASS").length, 0);
    assert.equal(report.consoleErrors.length, 0);
    assert.equal(report.networkErrors.length, 0);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("PHASE B BROWSER QA FAILED:", err.message);
  process.exit(1);
});
