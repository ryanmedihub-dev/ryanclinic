/**
 * Centralized patient gallery records shared by the homepage
 * (NationalResultsAndRecovery.js) and the dedicated Gallery page (GalleryClient.js).
 *
 * Clinical integrity & publication safeguards:
 * - Current 17 items are standalone patient portraits (beforeSrc: null,
 *   afterSrc: null, pairVerified: false, consentConfirmed: false,
 *   publicationStatus: "draft").
 * - A case activates as a public Before & After comparison ONLY when:
 *   1. beforeSrc and afterSrc are both present
 *   2. pairVerified === true (confirmed same patient)
 *   3. consentConfirmed === true (written patient consent obtained)
 *   4. publicationStatus === "approved"
 * - Note: Code-level flags are application safeguards and do not substitute for
 *   real documented patient consent.
 */

export const PATIENT_GALLERY_ITEMS = Array.from({ length: 17 }, (_, i) => ({
  id: i + 1,
  caseId: `RC-PORTRAIT-${String(i + 1).padStart(2, "0")}`,
  src: `/images/results/result-${i + 1}.jpg`,
  alt: `Illustrative hair restoration gallery portrait ${i + 1}`,
  label: `Portrait ${String(i + 1).padStart(2, "0")}`,
  caption:
    "Illustrative gallery portrait · Not a verified clinical before-and-after record",
  beforeSrc: null,
  beforeAlt: null,
  afterSrc: null,
  afterAlt: null,
  pairVerified: false,
  consentConfirmed: false,
  publicationStatus: "draft", // "draft" | "approved"
  technique: null,
  graftCount: null,
  treatedArea: null,
  branch: null,
  elapsedTime: null,
  clinicalContext: null,
  relatedServiceHref: null,
}));

export function isApprovedBeforeAfterCase(item) {
  return Boolean(
    item &&
      item.beforeSrc &&
      item.afterSrc &&
      item.pairVerified === true &&
      item.consentConfirmed === true &&
      item.publicationStatus === "approved"
  );
}

/**
 * Public data-layer selector returning only fully verified, consented,
 * and approved before-and-after cases.
 */
export function getApprovedBeforeAfterCases() {
  return PATIENT_GALLERY_ITEMS.filter(isApprovedBeforeAfterCase);
}
