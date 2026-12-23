/**
 * Hair Transplant Results page data from Ryan_Clinic_Results.docx.
 * Evidence gate: only consented, clinician-verified before/after case pairs
 * with documented baseline, follow-up interval, and approved photography
 * may be added to APPROVED_RESULTS_CASES.
 */

export const APPROVED_RESULTS_CASES = [];

export const RESULTS_SEO = {
  title: "Ryan Clinic: Hair Transplant Before and After Results",
  description:
    "Explore hair transplant before and after results at Ryan Clinic. Understand graft counts, hairline design, recovery stages and realistic growth expectations.",
  canonicalUrl: "https://www.ryanclinic.com/hair-transplant-results",
  ogImageAlt: "Ryan Clinic patient results guide",
};

export const RESULTS_FAQ_GROUPS = [
  {
    h2: "Frequently Asked Questions",
    items: [
      {
        question: "When can I see hair transplant before and after changes?",
        answer:
          "Early new growth may become visible after several months. Maturation can continue for 10–18 months, and individual timelines differ.",
      },
      {
        question: "Are hair transplant before and after results permanent?",
        answer:
          "Surviving transplanted follicles may provide lasting growth, but graft survival varies and existing hair may continue thinning.",
      },
      {
        question:
          "Why do hair transplant before and after photographs look different at three and twelve months?",
        answer:
          "Early growth can be limited. Over time, surviving follicles may produce longer, thicker-looking hair, changing the appearance of coverage.",
      },
      {
        question:
          "Does hair transplant before and after show how many grafts I need?",
        answer:
          "No. A recorded graft count describes that particular case. Your own assessment must consider donor capacity and the area needing coverage.",
      },
      {
        question:
          "Can hair transplant before and after results differ between men and women?",
        answer:
          "Yes. Hair-loss causes, distribution and donor stability differ. A diagnosis and individual treatment plan are essential.",
      },
    ],
  },
  {
    h2: "Frequently Asked Questions (continued)",
    items: [
      {
        question: "Are FUE hair transplant before and after results scar-free?",
        answer:
          "No. FUE can leave small extraction scars. Their visibility depends on healing, harvesting and hair length.",
      },
      {
        question: "Can hair transplant before and after results be guaranteed?",
        answer:
          "No. Surgery involves uncertainty, including poor growth and continued loss of native hair. Discuss realistic expectations with your clinician.",
      },
      {
        question:
          "Can I compare hair transplant before and after results by graft count?",
        answer:
          "Yes, if recorded, but also compare baseline hair loss, donor quality, hair thickness, technique and follow-up interval.",
      },
      {
        question:
          "What makes hair transplant before and after images reliable?",
        answer:
          "Comparable views, consistent lighting, accurate dates and recorded treatment details help. Images must not be digitally altered to exaggerate density.",
      },
      {
        question:
          "Can hair transplant before and after photos predict my cost?",
        answer:
          "No. Costs depend on your own treatment plan, technique, graft requirements and included care.",
      },
      {
        question:
          "How do I discuss hair transplant before and after results at Ryan Clinic?",
        answer:
          "Arrange a consultation to discuss your own hair-loss pattern and ask to review relevant approved cases, treatment options, risks and costs.",
      },
    ],
  },
];

export function buildResultsJsonLd() {
  const pageUrl = RESULTS_SEO.canonicalUrl;

  const mainGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["CollectionPage", "MedicalWebPage"],
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: RESULTS_SEO.title,
        description: RESULTS_SEO.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://www.ryanclinic.com/#website" },
        publisher: { "@id": "https://www.ryanclinic.com/#organization" },
        about: {
          "@type": "MedicalProcedure",
          name: "Hair transplantation",
          procedureType: "https://schema.org/SurgicalProcedure",
        },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.ryanclinic.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Results",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: { "@id": `${pageUrl}#webpage` },
    mainEntity: RESULTS_FAQ_GROUPS.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }))
    ),
  };

  return [mainGraph, faqSchema];
}
