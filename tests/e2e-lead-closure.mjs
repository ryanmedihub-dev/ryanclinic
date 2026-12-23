/**
 * Focused Playwright Lead-Form Closure Suite for ryanclinic.com.
 *
 * Individually opens, fills, and submits every lead-generation workflow in a
 * real Chromium browser against a local mock CRM returning the exact verified
 * envelope (`HTTP 201`, `{ success: true, lead: { _id } }`).
 *
 * Zero production CRM writes, zero MongoDB connections, zero real calls/WhatsApp.
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";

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
      if (crmMode === "fail_400") {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, error: "Bad payload" }));
        return;
      }
      if (crmMode === "fail_500") {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ success: false, error: "Server error" }));
        return;
      }
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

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

function decodeWaText(urlStr) {
  try {
    return new URL(urlStr).searchParams.get("text") || "";
  } catch {
    return "";
  }
}

async function submitPopupForm(page, { name, phone, email = "qa@example.com" }) {
  const dialog = page.locator('[role="dialog"]');
  await dialog.waitFor({ state: "visible", timeout: 8000 });
  await dialog.locator('input[name="fullName"], input[placeholder*="Name" i]').first().fill(name);
  await dialog.locator('input[name="phone"], input[placeholder*="Phone" i], input[placeholder*="Mobile" i]').first().fill(phone);
  const emailInput = dialog.locator('input[name="email"], input[type="email"]').first();
  if (await emailInput.isVisible()) {
    await emailInput.fill(email);
  }
  const [res] = await Promise.all([
    page.waitForResponse((r) => r.url().includes("/api/leads") && r.request().method() === "POST"),
    dialog.locator('button[type="submit"]').first().click(),
  ]);
  const json = await res.json();
  return { status: res.status(), json };
}

async function main() {
  const { server: mockCrm, port: mockCrmPort } = await startMockCrm();
  const appPort = 3221;
  const baseUrl = `http://127.0.0.1:${appPort}`;
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const nextProc = spawn(process.execPath, [nextBin, "start", "-p", String(appPort)], {
    stdio: "pipe",
    env: {
      ...process.env,
      NODE_ENV: "production",
      LEAD_STORAGE_MODE: "crm-only",
      LEADS_API_KEY: "closure-mock-key",
      RYAN_CRM_API_URL: `http://127.0.0.1:${mockCrmPort}/api/leads/create`,
      RYAN_ALLOW_LOOPBACK_CRM: "1",
      MONGO_URL: "",
      MONGO_DB_NAME: "",
    },
  });

  const results = [];
  let browser;
  let elementsOperated = 0;
  let formsSubmitted = 0;

  try {
    await waitForServer(`${baseUrl}/`);
    browser = await chromium.launch({ headless: true });

    let testIpCounter = 1;
    // Helper for fresh context (popup dismissed by default unless autoPopup=true)
    async function withFreshPage(autoPopup, fn) {
      const ip = `10.99.0.${testIpCounter++}`;
      const ctx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        extraHTTPHeaders: { "x-forwarded-for": ip },
      });
      const page = await ctx.newPage();
      if (!autoPopup) {
        await page.addInitScript(() => {
          try { sessionStorage.setItem("ryanclinic_consultation_popup_dismissed", "1"); } catch {}
        });
      }
      try {
        return await fn(page);
      } catch (err) {
    console.error("COMPLETED_BEFORE_ERROR:", results.map((r) => r.workflow));
    throw err;
  } finally {
        await ctx.close();
      }
    }

    // 1. Automatic Consultation Popup (/)
    await withFreshPage(true, async (page) => {
      await page.goto(`${baseUrl}/`, { waitUntil: "domcontentloaded" });
      const { status, json } = await submitPopupForm(page, { name: "Auto Popup QA", phone: "9876543201" });
      const crm = crmRequests[crmRequests.length - 1];
      elementsOperated += 4;
      formsSubmitted += 1;
      results.push({
        workflow: "Automatic Consultation Popup",
        page: "/",
        endpoint: "/api/leads",
        tag: crm.body.tag,
        deliveryStatus: json.deliveryStatus,
        waDecoded: decodeWaText(json.whatsappUrl),
        result: status === 200 && json.deliveryStatus === "crm_only_success" ? "PASS" : "FAIL",
      });
    });

    // 2. Manual Header Book Appointment Popup (/)
    await withFreshPage(false, async (page) => {
      await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
      await page.locator("header button", { hasText: /book/i }).first().click();
      elementsOperated += 1;
      const { status, json } = await submitPopupForm(page, { name: "Header Book QA", phone: "9876543202" });
      const crm = crmRequests[crmRequests.length - 1];
      elementsOperated += 4;
      formsSubmitted += 1;
      results.push({
        workflow: "Manual Header Book Popup",
        page: "/",
        endpoint: "/api/leads",
        tag: crm.body.tag,
        deliveryStatus: json.deliveryStatus,
        waDecoded: decodeWaText(json.whatsappUrl),
        result: status === 200 && json.deliveryStatus === "crm_only_success" ? "PASS" : "FAIL",
      });
    });

    // 3. Contact Us Page Form (/contact-us)
    await withFreshPage(false, async (page) => {
      await page.goto(`${baseUrl}/contact-us`, { waitUntil: "networkidle" });
      await page.fill('input[name="fullName"], input[placeholder*="Name" i]', "Contact Form QA");
      await page.fill('input[name="phone"], input[placeholder*="Phone" i], input[placeholder*="Contact" i]', "9876543203");
      const [res] = await Promise.all([
        page.waitForResponse((r) => r.url().includes("/api/leads") && r.request().method() === "POST"),
        page.locator('form button[type="submit"]').first().click(),
      ]);
      const json = await res.json();
      const crm = crmRequests[crmRequests.length - 1];
      elementsOperated += 3;
      formsSubmitted += 1;
      results.push({
        workflow: "Contact Us Form",
        page: "/contact-us",
        endpoint: "/api/leads",
        tag: crm.body.tag,
        deliveryStatus: json.deliveryStatus,
        waDecoded: decodeWaText(json.whatsappUrl),
        result: res.status() === 200 && json.deliveryStatus === "crm_only_success" ? "PASS" : "FAIL",
      });
    });

    // 4. NationalFooter Callback Form (/)
    await withFreshPage(false, async (page) => {
      await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
      const footer = page.locator("footer");
      await footer.scrollIntoViewIfNeeded();
      await footer.locator('input[placeholder*="Name" i]').first().fill("Footer Callback QA");
      await footer.locator('input[type="tel"], input[name="phone"], input[placeholder*="Phone" i], input[placeholder*="Number" i]').first().fill("9876543204");
      const [res] = await Promise.all([
        page.waitForResponse((r) => r.url().includes("/api/leads") && r.request().method() === "POST"),
        footer.locator('button[type="submit"]').first().click(),
      ]);
      const json = await res.json();
      const crm = crmRequests[crmRequests.length - 1];
      elementsOperated += 3;
      formsSubmitted += 1;
      results.push({
        workflow: "NationalFooter Callback Form",
        page: "/",
        endpoint: "/api/leads",
        tag: crm.body.tag,
        deliveryStatus: json.deliveryStatus,
        waDecoded: decodeWaText(json.whatsappUrl),
        result: res.status() === 200 && json.deliveryStatus === "crm_only_success" ? "PASS" : "FAIL",
      });
    });

    // 5. Gallery Consultation Form (/gallery) -> Scalp analysis WhatsApp message
    await withFreshPage(false, async (page) => {
      await page.goto(`${baseUrl}/gallery`, { waitUntil: "networkidle" });
      await page.locator("main button", { hasText: /free scalp|consult|book/i }).first().click();
      elementsOperated += 1;
      const { status, json } = await submitPopupForm(page, { name: "Gallery QA", phone: "9876543205" });
      const waDecoded = decodeWaText(json.whatsappUrl);
      elementsOperated += 4;
      formsSubmitted += 1;
      results.push({
        workflow: "Gallery Consultation Popup",
        page: "/gallery",
        endpoint: "/api/leads",
        tag: crmRequests[crmRequests.length - 1].body.tag,
        deliveryStatus: json.deliveryStatus,
        waDecoded,
        result:
          status === 200 &&
          json.deliveryStatus === "crm_only_success" &&
          waDecoded === "Hi, I want a free hair transplant scalp analysis"
            ? "PASS"
            : "FAIL",
      });
    });

    // 6. Doctor, Branch, Treatment, Pricing Popup Context Checks
    const contextPages = [
      { workflow: "Doctor Consultation", page: "/doctors", phone: "9876543206" },
      { workflow: "Branch Consultation (Delhi)", page: "/hair-transplant-in-delhi", phone: "9876543207" },
      { workflow: "Treatment Consultation (FUE)", page: "/fue-hair-transplant", phone: "9876543208" },
      { workflow: "Pricing Consultation", page: "/hair-transplant-cost", phone: "9876543209" },
    ];
    for (const cp of contextPages) {
      await withFreshPage(false, async (page) => {
        await page.goto(`${baseUrl}${cp.page}`, { waitUntil: "networkidle" });
        const cta = page.locator("main button", { hasText: /book|consult|assessment/i }).first();
        if (await cta.isVisible()) {
          await cta.click();
        } else {
          await page.locator("header button", { hasText: /book/i }).first().click();
        }
        elementsOperated += 1;
        const { status, json } = await submitPopupForm(page, { name: `${cp.workflow} QA`, phone: cp.phone });
        const crm = crmRequests[crmRequests.length - 1];
        elementsOperated += 4;
        formsSubmitted += 1;
        results.push({
          workflow: cp.workflow,
          page: cp.page,
          endpoint: "/api/leads",
          tag: crm.body.tag,
          remarks: crm.body.remarks,
          deliveryStatus: json.deliveryStatus,
          waDecoded: decodeWaText(json.whatsappUrl),
          result: status === 200 && json.deliveryStatus === "crm_only_success" ? "PASS" : "FAIL",
        });
      });
    }

    // 7. Form Leads Endpoints (/api/book-consult & /api/send-to-sheet)
    for (const ep of [
      { path: "/api/book-consult", body: { name: "Book Consult QA", phone: "9876543210", city: "Delhi", visit: "In-Clinic", date: "2026-12-30", notes: "Morning" } },
      { path: "/api/send-to-sheet", body: { name: "Send Sheet QA", phone: "9876543211", location: "Noida", visit: "Video", visitDate: "2026-12-31", remarks: "Crown" } },
    ]) {
      const r = await fetch(`${baseUrl}${ep.path}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": `10.99.0.${testIpCounter++}`,
        },
        body: JSON.stringify(ep.body),
      });
      const json = await r.json();
      const crm = crmRequests[crmRequests.length - 1];
      formsSubmitted += 1;
      results.push({
        workflow: `Endpoint ${ep.path}`,
        page: "API",
        endpoint: ep.path,
        tag: crm.body.tag,
        deliveryStatus: json.deliveryStatus,
        result: r.status === 200 && json.deliveryStatus === "crm_only_success" && crm.body.tag === "Form Leads" ? "PASS" : "FAIL",
      });
    }

    // 8. Browser Failure Checks: CRM 500 -> unknown_delivery & CRM 400 -> confirmed_failure
    await withFreshPage(false, async (page) => {
      await page.goto(`${baseUrl}/contact-us`, { waitUntil: "networkidle" });
      crmMode = "fail_500";
      await page.fill('input[name="fullName"], input[placeholder*="Name" i]', "HTTP 500 QA");
      await page.fill('input[name="phone"], input[placeholder*="Phone" i], input[placeholder*="Contact" i]', "9876543212");
      const [res500] = await Promise.all([
        page.waitForResponse((r) => r.url().includes("/api/leads") && r.request().method() === "POST"),
        page.locator('form button[type="submit"]').first().click(),
      ]);
      const json500 = await res500.json();
      const namePreserved500 = await page.locator('input[name="fullName"], input[placeholder*="Name" i]').first().inputValue();
      elementsOperated += 3;
      formsSubmitted += 1;
      results.push({
        workflow: "Browser CRM HTTP 500 -> unknown_delivery + input preserved",
        page: "/contact-us",
        endpoint: "/api/leads",
        deliveryStatus: json500.deliveryStatus,
        result: json500.deliveryStatus === "unknown_delivery" && namePreserved500 === "HTTP 500 QA" ? "PASS" : "FAIL",
      });

      crmMode = "fail_400";
      await page.reload({ waitUntil: "networkidle" });
      await page.fill('input[name="fullName"], input[placeholder*="Name" i]', "HTTP 400 QA");
      await page.fill('input[name="phone"], input[placeholder*="Phone" i], input[placeholder*="Contact" i]', "9876543213");
      const [res400] = await Promise.all([
        page.waitForResponse((r) => r.url().includes("/api/leads") && r.request().method() === "POST"),
        page.locator('form button[type="submit"]').first().click(),
      ]);
      const json400 = await res400.json();
      elementsOperated += 3;
      formsSubmitted += 1;
      results.push({
        workflow: "Browser CRM HTTP 400 -> confirmed_failure",
        page: "/contact-us",
        endpoint: "/api/leads",
        deliveryStatus: json400.deliveryStatus,
        result: json400.deliveryStatus === "confirmed_failure" ? "PASS" : "FAIL",
      });
    });

    const failed = results.filter((r) => r.result !== "PASS");
    console.log(
      JSON.stringify(
        {
          totalWorkflowsTested: results.length,
          passed: results.length - failed.length,
          failed: failed.length,
          elementsOperated,
          formsSubmitted,
          results,
        },
        null,
        2
      )
    );
    assert.equal(failed.length, 0, "One or more lead-form closure workflows failed");
  } catch (err) {
    console.error("COMPLETED_BEFORE_ERROR:", results.map((r) => r.workflow));
    throw err;
  } finally {
    if (browser) await browser.close();
    nextProc.kill();
    mockCrm.close();
  }
}

main().catch((err) => {
  console.error("LEAD CLOSURE QA FAILED:", err.message);
  process.exit(1);
});
