/**
 * Centralized Publication Approval Gates & Approved Local-Preview Content.
 *
 * Fail-closed production defaults: ALL pending finance, clinical, and legal
 * gates default to `false` so unapproved drafts NEVER leak into production.
 *
 * Enable individually after organizational sign-off:
 *   RYAN_ENABLE_B03_PRICING_EXAMPLE=1       (after Finance approval)
 *   RYAN_ENABLE_B07_RESULTS_WORDING=1       (after Clinical review)
 *   RYAN_ENABLE_B08_EXTRA_FAQS=1            (after Clinical review)
 *   RYAN_ENABLE_FUE_CLINICAL_DRAFTS=1       (after Clinical review of FUE page)
 *   RYAN_ENABLE_SAPPHIRE_CLINICAL_DRAFTS=1  (after Clinical review of Sapphire FUE page)
 *   RYAN_ENABLE_MALE_CLINICAL_DRAFTS=1      (after Clinical review of Male page)
 *   RYAN_ENABLE_FEMALE_CLINICAL_DRAFTS=1    (after Clinical review of Female page)
 *   RYAN_ENABLE_PRIVACY_POLICY=1            (after Legal fields below are completed & approved)
 *   RYAN_PREVIEW_B06_DOCTORS=1              (development-only; hard-blocked in production)
 *   RYAN_PREVIEW_PRIVACY_POLICY=1           (development-only; hard-blocked in production)
 */

/**
 * Mandatory legal details required before /privacy-policy can be published.
 * Leave `null` until supplied and approved by Legal & Management.
 * While ANY field is null or contains a placeholder token, `privacyPolicyEnabled`
 * remains FALSE even if RYAN_ENABLE_PRIVACY_POLICY=1 is set.
 */
export const PRIVACY_POLICY_LEGAL_DETAILS = {
  legalEntityName: null,
  registeredOffice: null,
  retentionSchedule: null,
  userRightsProcedure: null,
  grievanceOfficer: null,
  effectiveDate: null,
};

const PLACEHOLDER_RE = /\[pending|tbd|\bdraft\b/i;

export function hasCompletePrivacyPolicyLegalDetails(
  details = PRIVACY_POLICY_LEGAL_DETAILS
) {
  const requiredKeys = [
    "legalEntityName",
    "registeredOffice",
    "retentionSchedule",
    "userRightsProcedure",
    "grievanceOfficer",
    "effectiveDate",
  ];
  return requiredKeys.every((key) => {
    const val = details?.[key];
    return (
      typeof val === "string" &&
      val.trim().length > 0 &&
      !PLACEHOLDER_RE.test(val)
    );
  });
}

export const PHASE_B_APPROVED_CONTENT = {
  b03IllustrativeHeading:
    "How is the cost of a hair transplant in India calculated?",
  b03IllustrativePricingNote:
    "If a clinic uses per-graft pricing, multiply the number of grafts planned by the rate per graft. For illustration, 2,000 grafts at ₹50 per graft would equal ₹1,00,000 before additional charges and applicable taxes. This is a sample calculation, not Ryan Clinic’s price or a recommendation for the number of grafts you need. After assessing your donor area and treatment goals, ask for a written estimate that lists the procedure, tests, medicines and follow-up included.",

  b07ResultsHeading: "Patient Gallery and Hair Restoration Journey",
  b07ResultsDisclaimer:
    "Explore illustrative gallery portraits. These standalone images are for visual presentation only and should not be interpreted as verified clinical photographs or paired before-and-after evidence. Clinician-verified case records will include comparable photographs, the treatment approach, the graft count where recorded and the follow-up interval. Individual outcomes vary.",

  b08AdditionalFaqs: [
    {
      q: "What is a hair transplant?",
      a: "A hair transplant is a surgical procedure that moves suitable hair-bearing follicles from a donor area to thinning or bald areas. It redistributes existing hair rather than creating new hair follicles.",
    },
    {
      q: "Is a hair transplant 100% successful?",
      a: "No. Hair transplant outcomes vary depending on donor characteristics, graft survival, healing and continuing hair loss. A clinical assessment helps establish realistic expectations and understand potential complications.",
    },
    {
      q: "How do I choose a hair transplant clinic in India?",
      a: "Check the treating clinician’s medical registration, qualifications and relevant surgical training. Review facility practices, documented patient outcomes, written pricing and available follow-up arrangements before making a decision.",
    },
    {
      q: "What are the risks of a hair transplant?",
      a: "Potential risks include bleeding, infection, scarring, temporary shedding, poor graft growth and unsatisfactory cosmetic outcomes. Discuss the procedure, risks and aftercare requirements with your treating clinician.",
    },
    {
      q: "What happens 20 years after a hair transplant?",
      a: "Surviving transplanted follicles can continue growing for many years, while natural ageing and ongoing loss of untreated native hair may change overall coverage. Long-term outcomes vary; discuss ongoing care with your clinician.",
    },
    {
      q: "What is the difference between a graft and a hair?",
      a: "A follicular unit graft can contain one or more hairs. Always confirm whether a quotation is priced per graft, per hair, or as a package before comparing estimates.",
    },
    {
      q: "How do I know who will perform my surgery?",
      a: "Ask for the treating clinician’s full name, current medical registration, relevant training, and specific responsibilities for each surgical stage, along with the confirmed clinic location and follow-up plan.",
    },
    {
      q: "Is a high graft count always better?",
      a: "No. Safe graft planning depends on donor capacity, hair calibre, and realistic long-term coverage. A higher graft number is not automatically safe or appropriate for every patient.",
    },
    {
      q: "What is included in a treatment quote?",
      a: "Request a written breakdown covering the procedure, consultation, tests, medicines, follow-up visits, applicable taxes, and any exclusions before booking.",
    },
  ],
};

export function getPhaseBApprovalFlags() {
  const isProd = process.env.NODE_ENV === "production";
  const legalComplete = hasCompletePrivacyPolicyLegalDetails();
  return {
    b03Enabled: process.env.RYAN_ENABLE_B03_PRICING_EXAMPLE === "1",
    b06DevPreviewEnabled: !isProd && process.env.RYAN_PREVIEW_B06_DOCTORS === "1",
    b07Enabled: process.env.RYAN_ENABLE_B07_RESULTS_WORDING === "1",
    b08Enabled: process.env.RYAN_ENABLE_B08_EXTRA_FAQS === "1",
    fueClinicalDraftsEnabled:
      process.env.RYAN_ENABLE_FUE_CLINICAL_DRAFTS === "1",
    sapphireClinicalDraftsEnabled:
      process.env.RYAN_ENABLE_SAPPHIRE_CLINICAL_DRAFTS === "1",
    maleClinicalDraftsEnabled:
      process.env.RYAN_ENABLE_MALE_CLINICAL_DRAFTS === "1",
    femaleClinicalDraftsEnabled:
      process.env.RYAN_ENABLE_FEMALE_CLINICAL_DRAFTS === "1",
    privacyPolicyEnabled:
      legalComplete && process.env.RYAN_ENABLE_PRIVACY_POLICY === "1",
    privacyPolicyDevPreviewEnabled:
      !isProd && process.env.RYAN_PREVIEW_PRIVACY_POLICY === "1",
  };
}

const SERVICE_FLAG_BY_SLUG = {
  "fue-hair-transplant": "fueClinicalDraftsEnabled",
  "sapphire-fue-hair-transplant": "sapphireClinicalDraftsEnabled",
  "male-hair-transplant": "maleClinicalDraftsEnabled",
  "female-hair-transplant": "femaleClinicalDraftsEnabled",
};

export function isServiceClinicalDraftEnabled(slug) {
  const key = SERVICE_FLAG_BY_SLUG[slug];
  if (!key) return false;
  const flags = getPhaseBApprovalFlags();
  return Boolean(flags[key]);
}
