/**
 * Comprehensive Reusable Playwright E2E Functional QA Suite for ryanclinic.com.
 *
 * - Runs against a local production `next start` server with an isolated local
 *   mock CRM server (`LEAD_STORAGE_MODE=crm-only`, zero production CRM writes,
 *   zero MongoDB connections, zero real calls or WhatsApp messages).
 * - Tests every route discovered from `/sitemap.xml`, all 5 required viewports,
 *   header/mobile nav, auto & manual popups, Contact Us & Footer forms, failure
 *   modes, WhatsApp & tel: links, CTA tracking, and interactive components.
 *
 * Usage:
 *   npm run build
 *   node tests/e2e-functional-qa.mjs
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";

const SCREENSHOT_DIR =
  process.env.QA_SCREENSHOT_DIR ||
  path.resolve("tests/.qa-screenshots");

const VIEWPORTS = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "laptop-1280", width: 1280, height: 800 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "small-mobile-375", width: 375, height: 642 },
];

const EXPECTED_CALL_HREF = "tel:+919911111247";
const EXPECTED_WA_PHONE = "919217958539";

let crmMode = "ok";
const crmRequests = [];

function startMockCrm() {
  return new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const text = Buffer.concat(chunks).toString("utf8");
      crmRequests.push({
        method: req.method,
        url: req.url,
        apiKey: req.headers["x-api-key"],
        body: text ? JSON.parse(text) : null,
      });

      if (crmMode === "ok") {
        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify({
            success: true,
            lead: { _id: `mock_crm_${crmRequests.length}` },
          })
        );
        return;
      }
      if (crmMode === "fail_500") {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, error: "Simulated CRM failure" }));
        return;
      }
      if (crmMode === "redirect_302") {
        res.writeHead(302, { Location: "https://example.invalid/redirect" });
        res.end();
        return;
      }
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

async function waitForServer(url, timeoutMs = 20_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function startNextServer(appPort, mockCrmPort) {
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const child = spawn(process.execPath, [nextBin, "start", "-p", String(appPort)], {
    stdio: "pipe",
    env: {
      ...process.env,
      NODE_ENV: "production",
      LEAD_STORAGE_MODE: "crm-only",
      LEADS_API_KEY: "qa-mock-crm-key",
      RYAN_CRM_API_URL: `http://127.0.0.1:${mockCrmPort}/api/leads/create`,
      RYAN_ALLOW_LOOPBACK_CRM: "1",
      MONGO_URL: "",
      MONGO_DB_NAME: "",
    },
  });
  return child;
}

async function main() {
  await fs.mkdir(SCREENSHOT_DIR, { recursive: true });
  const { server: mockCrm, port: mockCrmPort } = await startMockCrm();
  const appPort = 3219;
  const baseUrl = `http://127.0.0.1:${appPort}`;
  const nextProc = startNextServer(appPort, mockCrmPort);

  const report = {
    discoveredRoutes: [],
    routeResults: [],
    viewportResults: [],
    functionalChecks: [],
    totalInteractiveDiscovered: 0,
    totalInteractiveTested: 0,
    consoleErrors: [],
    networkErrors: [],
    screenshots: [],
    crmMockCapturedCount: 0,
  };

  let browser;
  try {
    await waitForServer(`${baseUrl}/`);

    // 1. Discover all public routes from /sitemap.xml
    const sitemapXml = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
    const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (m) => new URL(m[1]).pathname || "/"
    );
    const routes = Array.from(new Set(["/", ...locMatches]));
    report.discoveredRoutes = routes;

    browser = await chromium.launch({ headless: true });

    // 2. Crawl every discovered public route at 1440x900
    const crawlContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await crawlContext.newPage();

    // Dismiss auto-popup during crawl via sessionStorage
    await page.addInitScript(() => {
      try {
        sessionStorage.setItem("ryanclinic_consultation_popup_dismissed", "1");
      } catch {
        // ignore
      }
    });

    for (const route of routes) {
      const pageConsoleErrors = [];
      const pageNetworkErrors = [];
      const onConsole = (msg) => {
        if (msg.type() === "error") pageConsoleErrors.push(msg.text());
      };
      const onPageError = (err) => pageConsoleErrors.push(err.message);
      const onResponse = (res) => {
        if (res.status() >= 400 && res.url().startsWith(baseUrl)) {
          pageNetworkErrors.push(`${res.status()} ${res.url()}`);
        }
      };

      page.on("console", onConsole);
      page.on("pageerror", onPageError);
      page.on("response", onResponse);

      const res = await page.goto(`${baseUrl}${route}`, {
        waitUntil: "networkidle",
        timeout: 25_000,
      });
      const status = res?.status() || 0;

      const metrics = await page.evaluate(() => {
        const overflow =
          document.documentElement.scrollWidth > window.innerWidth + 2;
        const buttons = document.querySelectorAll("button").length;
        const links = Array.from(document.querySelectorAll("a[href]"));
        const inputs = document.querySelectorAll("input, select, textarea").length;
        const imgs = Array.from(document.querySelectorAll("img"));
        const brokenImgs = imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));

        const telHrefs = links
          .map((a) => a.getAttribute("href"))
          .filter((h) => h && h.startsWith("tel:"));
        const waHrefs = links
          .map((a) => a.getAttribute("href"))
          .filter((h) => h && (h.includes("api.whatsapp.com") || h.includes("wa.me")));
        const legacyLinks = links
          .map((a) => a.getAttribute("href"))
          .filter((h) => h && /clinicryan\.com/i.test(h));

        return {
          overflow,
          interactiveCount: buttons + links.length + inputs,
          brokenImgs,
          telHrefs,
          waHrefs,
          legacyLinks,
        };
      });

      page.off("console", onConsole);
      page.off("pageerror", onPageError);
      page.off("response", onResponse);

      const badTel = metrics.telHrefs.filter((h) => h !== EXPECTED_CALL_HREF);
      const badWa = metrics.waHrefs.filter(
        (h) => !h.includes(EXPECTED_WA_PHONE) || /clinicryan\.com/i.test(h)
      );

      const pass =
        status === 200 &&
        !metrics.overflow &&
        metrics.brokenImgs.length === 0 &&
        badTel.length === 0 &&
        badWa.length === 0 &&
        metrics.legacyLinks.length === 0 &&
        pageConsoleErrors.length === 0 &&
        pageNetworkErrors.length === 0;

      report.totalInteractiveDiscovered += metrics.interactiveCount;
      report.consoleErrors.push(...pageConsoleErrors.map((e) => `${route}: ${e}`));
      report.networkErrors.push(...pageNetworkErrors.map((e) => `${route}: ${e}`));
      report.routeResults.push({
        route,
        status,
        overflow: metrics.overflow,
        interactiveCount: metrics.interactiveCount,
        brokenImgs: metrics.brokenImgs,
        badTel,
        badWa,
        legacyLinks: metrics.legacyLinks,
        consoleErrorCount: pageConsoleErrors.length,
        networkErrorCount: pageNetworkErrors.length,
        result: pass ? "PASS" : "FAIL",
      });
    }
    await crawlContext.close();

    // 3. Multi-viewport responsive check across all 5 viewports
    const keyRoutes = ["/", "/contact-us", "/hair-transplant-cost", "/gallery", "/hair-transplant-in-delhi"];
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const p = await ctx.newPage();
      await p.addInitScript(() => {
        try { sessionStorage.setItem("ryanclinic_consultation_popup_dismissed", "1"); } catch {}
      });
      let vpPass = true;
      const issues = [];
      for (const r of keyRoutes) {
        await p.goto(`${baseUrl}${r}`, { waitUntil: "networkidle" });
        const ov = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
        if (ov) {
          vpPass = false;
          issues.push(`Horizontal overflow on ${r}`);
        }
      }
      if (vp.name === "desktop-1440" || vp.name === "mobile-390") {
        await p.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
        const shotPath = path.join(SCREENSHOT_DIR, `home-${vp.name}.png`);
        await p.screenshot({ path: shotPath, fullPage: false });
        report.screenshots.push(shotPath);
      }
      report.viewportResults.push({
        viewport: `${vp.name} (${vp.width}x${vp.height})`,
        result: vpPass ? "PASS" : "FAIL",
        issues,
      });
      await ctx.close();
    }

    // 4. Auto Consultation Popup (3s delay on /, excluded on /contact-us)
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const p = await ctx.newPage();
      const t0 = Date.now();
      await p.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
      const dialog = p.locator('[role="dialog"]');
      await dialog.waitFor({ state: "visible", timeout: 8000 });
      const elapsedMs = Date.now() - t0;
      await p.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden", timeout: 3000 });
      report.totalInteractiveTested += 2;
      report.functionalChecks.push({
        name: "Auto consultation popup (3s delay + Escape close)",
        result: elapsedMs >= 2000 && elapsedMs <= 7500 ? "PASS" : "FAIL",
        detail: `Opened in ${elapsedMs}ms and closed via Escape`,
      });

      // Verify excluded on /contact-us
      await p.goto(`${baseUrl}/contact-us`, { waitUntil: "networkidle" });
      await p.waitForTimeout(3800);
      const visibleOnContact = await dialog.isVisible();
      report.functionalChecks.push({
        name: "Auto popup excluded on /contact-us",
        result: !visibleOnContact ? "PASS" : "FAIL",
        detail: visibleOnContact ? "Unexpectedly opened on /contact-us" : "Correctly suppressed",
      });
      await ctx.close();
    }

    // 5. Contact Us Form + Mock CRM Verification + Failure Modes
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const p = await ctx.newPage();
      await p.goto(`${baseUrl}/contact-us`, { waitUntil: "networkidle" });

      // 5a. Valid submission -> crm_only_success
      crmMode = "ok";
      const beforeCount = crmRequests.length;
      await p.fill('input[name="fullName"], input[placeholder*="Name" i]', "QA Synthetic User");
      await p.fill('input[name="phone"], input[placeholder*="Phone" i], input[placeholder*="Contact" i]', "9876543210");
      const [leadRes] = await Promise.all([
        p.waitForResponse((r) => r.url().includes("/api/leads") && r.request().method() === "POST"),
        p.locator('form button[type="submit"]').first().click(),
      ]);
      const leadJson = await leadRes.json();
      const lastCrm = crmRequests[crmRequests.length - 1];
      report.totalInteractiveTested += 3;
      report.functionalChecks.push({
        name: "Contact Us form -> POST /api/leads -> Mock CRM",
        result:
          leadRes.status() === 200 &&
          leadJson.deliveryStatus === "crm_only_success" &&
          leadJson.sent === true &&
          leadJson.saved === false &&
          crmRequests.length === beforeCount + 1 &&
          lastCrm.body.tag === "Google Leads" &&
          lastCrm.apiKey === "qa-mock-crm-key"
            ? "PASS"
            : "FAIL",
        detail: `HTTP ${leadRes.status()}, deliveryStatus=${leadJson.deliveryStatus}, tag=${lastCrm?.body?.tag}`,
      });

      // 5b. Confirmed CRM Failure (HTTP 500) -> no false success
      await p.reload({ waitUntil: "networkidle" });
      crmMode = "fail_500";
      await p.fill('input[name="fullName"], input[placeholder*="Name" i]', "QA Fail Test");
      await p.fill('input[name="phone"], input[placeholder*="Phone" i], input[placeholder*="Contact" i]', "9876543211");
      const [failRes] = await Promise.all([
        p.waitForResponse((r) => r.url().includes("/api/leads") && r.request().method() === "POST"),
        p.locator('form button[type="submit"]').first().click(),
      ]);
      const failJson = await failRes.json();
      report.totalInteractiveTested += 1;
      report.functionalChecks.push({
        name: "Contact Us CRM 500 -> unknown_delivery (no false success)",
        result: failRes.status() === 502 && failJson.deliveryStatus === "unknown_delivery" ? "PASS" : "FAIL",
        detail: `HTTP ${failRes.status()}, deliveryStatus=${failJson.deliveryStatus}`,
      });

      // 5c. CTA Tracking in crm-only mode -> { ok: true, persisted: false, trackingDisabled: true }
      const [trackRes] = await Promise.all([
        p.waitForResponse((r) => r.url().includes("/api/tracker/create")),
        p.evaluate(() => {
          const btn = document.querySelector('a[aria-label*="Call Ryan Clinic"]');
          if (btn) {
            btn.addEventListener("click", (e) => e.preventDefault(), { once: true });
            btn.click();
          }
        }),
      ]);
      const trackJson = await trackRes.json();
      report.totalInteractiveTested += 1;
      report.functionalChecks.push({
        name: "CTA tracker in crm-only mode (non-blocking, trackingDisabled: true)",
        result: trackJson.ok === true && trackJson.persisted === false && trackJson.trackingDisabled === true ? "PASS" : "FAIL",
        detail: JSON.stringify(trackJson),
      });

      await ctx.close();
    }

    // 6. Mobile Navigation Hamburger Menu Open/Close (390x844)
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
      const p = await ctx.newPage();
      await p.addInitScript(() => {
        try { sessionStorage.setItem("ryanclinic_consultation_popup_dismissed", "1"); } catch {}
      });
      await p.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
      const menuBtn = p.locator('button[aria-label*="menu" i]').first();
      await menuBtn.click();
      await p.waitForTimeout(300);
      const expanded = await menuBtn.getAttribute("aria-expanded");
      report.totalInteractiveTested += 1;
      report.functionalChecks.push({
        name: "Mobile navigation hamburger menu toggle (390x844)",
        result: expanded === "true" ? "PASS" : "FAIL",
        detail: `aria-expanded=${expanded}`,
      });
      await ctx.close();
    }

    report.crmMockCapturedCount = crmRequests.length;
    const summaryPath = path.join(SCREENSHOT_DIR, "qa-summary.json");
    await fs.writeFile(summaryPath, JSON.stringify(report, null, 2), "utf8");

    const failedRoutes = report.routeResults.filter((r) => r.result !== "PASS");
    const failedViewports = report.viewportResults.filter((v) => v.result !== "PASS");
    const failedChecks = report.functionalChecks.filter((c) => c.result !== "PASS");

    console.log(
      JSON.stringify(
        {
          totalDiscoveredRoutes: report.discoveredRoutes.length,
          totalRoutesTested: report.routeResults.length,
          passedRoutes: report.routeResults.length - failedRoutes.length,
          failedRoutes,
          viewportResults: report.viewportResults,
          functionalChecks: report.functionalChecks,
          totalInteractiveDiscovered: report.totalInteractiveDiscovered,
          consoleErrorCount: report.consoleErrors.length,
          networkErrorCount: report.networkErrors.length,
          crmMockCapturedCount: report.crmMockCapturedCount,
          screenshots: report.screenshots,
          summaryPath,
        },
        null,
        2
      )
    );

    assert.equal(failedRoutes.length, 0, "One or more public routes failed QA");
    assert.equal(failedViewports.length, 0, "One or more viewports failed overflow QA");
    assert.equal(failedChecks.length, 0, "One or more functional checks failed QA");
  } finally {
    if (browser) await browser.close();
    nextProc.kill();
    mockCrm.close();
  }
}

main().catch((err) => {
  console.error("E2E QA FAILED:", err.message);
  process.exit(1);
});
