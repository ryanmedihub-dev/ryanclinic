/**
 * Phase B Approved Content & Publication Gate Regression Suite (B03, B06, B07, B08).
 */

import assert from "node:assert/strict";
import { NATIONAL_SECTIONS } from "../src/data/nationalHomeData.js";
import {
  DOCTOR_PLACEHOLDER_PREVIEW_PROFILES,
  DOCTOR_PROFILES,
} from "../src/data/doctorProfiles.js";
import {
  PHASE_B_APPROVED_CONTENT,
  getPhaseBApprovalFlags,
  hasCompletePrivacyPolicyLegalDetails,
  isServiceClinicalDraftEnabled,
} from "../src/data/phaseBApprovalConfig.js";

// 1. B03 exact copy & explicit illustrative disclaimer (Homepage Re-audit 24 Dec 2026)
assert.equal(
  PHASE_B_APPROVED_CONTENT.b03IllustrativeHeading,
  "How is the cost of a hair transplant in India calculated?"
);
assert.ok(
  PHASE_B_APPROVED_CONTENT.b03IllustrativePricingNote.includes(
    "2,000 grafts at ₹50 per graft would equal ₹1,00,000 before additional charges and applicable taxes"
  )
);

// 2. B06 three doctor placeholder preview records preserving each card's own image
assert.equal(DOCTOR_PROFILES.length, 3);
assert.equal(DOCTOR_PLACEHOLDER_PREVIEW_PROFILES.length, 3);
for (let i = 0; i < 3; i += 1) {
  const pub = DOCTOR_PROFILES[i];
  const ph = DOCTOR_PLACEHOLDER_PREVIEW_PROFILES[i];
  assert.equal(ph.portrait, pub.portrait, `Card ${i + 1} must retain its own existing image`);
  assert.equal(ph.isPlaceholder, true);
  assert.equal(ph.isVerified, false);
  assert.equal(ph.publicationStatus, "draft");
  assert.ok(ph.name.includes("Pending Verification"));
  assert.equal(ph.qualifications, "Pending verification");
  assert.equal(ph.registration, "Pending verification");
}

// 3. B07 superseded by truthful HP-2 gallery heading & disclaimer
assert.equal(
  PHASE_B_APPROVED_CONTENT.b07ResultsHeading,
  "Patient Gallery and Hair Restoration Journey"
);
assert.ok(
  PHASE_B_APPROVED_CONTENT.b07ResultsDisclaimer.includes(
    "should not be interpreted as verified clinical photographs or paired before-and-after evidence."
  )
);

// 4. B08: 12 original FAQs preserved + 9 reconciled AEO FAQs = 21 total when enabled
assert.equal(NATIONAL_SECTIONS.faqs.items.length, 12);
assert.equal(PHASE_B_APPROVED_CONTENT.b08AdditionalFaqs.length, 9);
assert.equal(
  NATIONAL_SECTIONS.faqs.items.length +
    PHASE_B_APPROVED_CONTENT.b08AdditionalFaqs.length,
  21
);
const newQuestions = PHASE_B_APPROVED_CONTENT.b08AdditionalFaqs.map((f) => f.q);
assert.ok(newQuestions.includes("What is a hair transplant?"));
assert.ok(newQuestions.includes("What happens 20 years after a hair transplant?"));
assert.ok(newQuestions.includes("What is included in a treatment quote?"));

// 5. Publication gates default to FALSE in production; B06 NEVER enabled in production
const prevEnv = {
  NODE_ENV: process.env.NODE_ENV,
  B03: process.env.RYAN_ENABLE_B03_PRICING_EXAMPLE,
  B06: process.env.RYAN_PREVIEW_B06_DOCTORS,
  B07: process.env.RYAN_ENABLE_B07_RESULTS_WORDING,
  B08: process.env.RYAN_ENABLE_B08_EXTRA_FAQS,
};

try {
  process.env.NODE_ENV = "production";
  delete process.env.RYAN_ENABLE_B03_PRICING_EXAMPLE;
  delete process.env.RYAN_ENABLE_B07_RESULTS_WORDING;
  delete process.env.RYAN_ENABLE_B08_EXTRA_FAQS;
  process.env.RYAN_PREVIEW_B06_DOCTORS = "1";

  const prodDefaults = getPhaseBApprovalFlags();
  assert.equal(prodDefaults.b03Enabled, false);
  assert.equal(prodDefaults.b06DevPreviewEnabled, false, "B06 must NEVER enable in production");
  assert.equal(prodDefaults.b07Enabled, false);
  assert.equal(prodDefaults.b08Enabled, false);
  assert.equal(prodDefaults.fueClinicalDraftsEnabled, false);
  assert.equal(prodDefaults.sapphireClinicalDraftsEnabled, false);
  assert.equal(prodDefaults.maleClinicalDraftsEnabled, false);
  assert.equal(prodDefaults.femaleClinicalDraftsEnabled, false);
  assert.equal(prodDefaults.privacyPolicyEnabled, false);
  assert.equal(prodDefaults.privacyPolicyDevPreviewEnabled, false);

  // Per-page clinical flag isolation: enabling FUE must NOT enable Sapphire/Male/Female
  process.env.RYAN_ENABLE_FUE_CLINICAL_DRAFTS = "1";
  assert.equal(isServiceClinicalDraftEnabled("fue-hair-transplant"), true);
  assert.equal(isServiceClinicalDraftEnabled("sapphire-fue-hair-transplant"), false);
  assert.equal(isServiceClinicalDraftEnabled("male-hair-transplant"), false);
  assert.equal(isServiceClinicalDraftEnabled("female-hair-transplant"), false);
  delete process.env.RYAN_ENABLE_FUE_CLINICAL_DRAFTS;

  // Privacy policy fail-closed guard: flag alone MUST NOT publish while legal fields are null
  process.env.RYAN_ENABLE_PRIVACY_POLICY = "1";
  assert.equal(hasCompletePrivacyPolicyLegalDetails(), false);
  assert.equal(
    getPhaseBApprovalFlags().privacyPolicyEnabled,
    false,
    "Privacy policy must fail closed when mandatory legal fields are incomplete"
  );
  delete process.env.RYAN_ENABLE_PRIVACY_POLICY;

  process.env.RYAN_ENABLE_B03_PRICING_EXAMPLE = "1";
  process.env.RYAN_ENABLE_B07_RESULTS_WORDING = "1";
  process.env.RYAN_ENABLE_B08_EXTRA_FAQS = "1";
  const enabledFlags = getPhaseBApprovalFlags();
  assert.equal(enabledFlags.b03Enabled, true);
  assert.equal(enabledFlags.b07Enabled, true);
  assert.equal(enabledFlags.b08Enabled, true);
} finally {
  process.env.NODE_ENV = prevEnv.NODE_ENV;
  if (prevEnv.B03 === undefined) delete process.env.RYAN_ENABLE_B03_PRICING_EXAMPLE;
  else process.env.RYAN_ENABLE_B03_PRICING_EXAMPLE = prevEnv.B03;
  if (prevEnv.B06 === undefined) delete process.env.RYAN_PREVIEW_B06_DOCTORS;
  else process.env.RYAN_PREVIEW_B06_DOCTORS = prevEnv.B06;
  if (prevEnv.B07 === undefined) delete process.env.RYAN_ENABLE_B07_RESULTS_WORDING;
  else process.env.RYAN_ENABLE_B07_RESULTS_WORDING = prevEnv.B07;
  if (prevEnv.B08 === undefined) delete process.env.RYAN_ENABLE_B08_EXTRA_FAQS;
  else process.env.RYAN_ENABLE_B08_EXTRA_FAQS = prevEnv.B08;
}

console.log("PASS: Phase B approved content (B03, B06, B07, B08) and publication gates verified");
