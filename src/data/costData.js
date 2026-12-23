/**
 * National Hair Transplant Cost page data from Ryan_Clinic_Cost.docx.
 * Preserves exact approved metadata, headings, tables, caveats, 11 FAQs,
 * and JSON-LD (MedicalWebPage + BreadcrumbList + FAQPage) without emitting
 * Offer, Product, or priceRange schema for hypothetical prices.
 */

export const COST_SEO = {
  title: "Ryan Clinic: Hair Transplant Cost in India | Price per Graft",
  description:
    "Explore hair transplant cost in India, per-graft pricing, 1,000 to 4,000 graft estimates, FUE and Sapphire FUE costs. Request a personalised quote.",
  canonicalUrl: "https://www.ryanclinic.com/hair-transplant-cost",
  ogImageAlt: "Ryan Clinic hair transplant pricing guide",
};

export const GRAFT_COUNT_ROWS = [
  ["1,000", "Rs 40,000", "Rs 70,000", "Rs 100,000"],
  ["1,500", "Rs 60,000", "Rs 105,000", "Rs 150,000"],
  ["2,000", "Rs 80,000", "Rs 140,000", "Rs 200,000"],
  ["2,500", "Rs 100,000", "Rs 175,000", "Rs 250,000"],
  ["3,000", "Rs 120,000", "Rs 210,000", "Rs 300,000"],
  ["3,500", "Rs 140,000", "Rs 245,000", "Rs 350,000"],
  ["4,000", "Rs 160,000", "Rs 280,000", "Rs 400,000"],
];

export const TECHNIQUE_COST_ROWS = [
  [
    "FUE",
    "Individual follicular units harvested",
    "Time, graft count and surgical team",
  ],
  [
    "Sapphire FUE",
    "FUE with sapphire recipient blades",
    "Instruments and clinic pricing policy",
  ],
  ["FUT", "Strip harvesting", "Donor closure and surgical plan"],
  [
    "Implanter-based placement",
    "Grafts placed using an implanter",
    "Workflow and clinician involvement",
  ],
];

export const QUOTE_INCLUSIONS_ROWS = [
  ["Consultation and tests", "Included or charged separately?"],
  ["Procedure and anaesthesia", "Who performs each stage?"],
  ["Medicines and care kit", "What is included after surgery?"],
  ["Follow-up and complications", "Duration, access and extra fees?"],
  ["Taxes and financing", "Final payable sum and terms?"],
];

export const COST_FAQ_GROUPS = [
  {
    h2: "Frequently Asked Questions",
    items: [
      {
        question: "What is the average hair transplant cost in India?",
        answer:
          "Published prices vary considerably. A 2026 directory estimates standard FUE at Rs 30–60 per graft, while some clinics publish much higher rates. There is no single reliable national average or universal price.",
      },
      {
        question:
          "What is the hair transplant cost in India for 1,000 grafts?",
        answer:
          "At illustrative rates of Rs 40, Rs 70 and Rs 100 per graft, the base amounts are Rs 40,000, Rs 70,000 and Rs 1,00,000 respectively. These are examples, not clinic quotations.",
      },
      {
        question:
          "What is the hair transplant cost in India for 2,000 grafts?",
        answer:
          "At the same illustrative rates, 2,000 grafts cost Rs 80,000, Rs 1,40,000 or Rs 2,00,000 before other applicable charges. Your clinician determines whether that graft count is suitable.",
      },
      {
        question:
          "What is the hair transplant cost in India for 3,000 grafts?",
        answer:
          "The base calculation at Rs 40–100 per graft is Rs 1,20,000–3,00,000. This is arithmetic using sample rates, not a confirmed treatment price.",
      },
      {
        question:
          "What is the hair transplant cost in India for 4,000 grafts?",
        answer:
          "At the sample rates, 4,000 grafts would cost Rs 1,60,000–4,00,000 before extras. Larger counts require careful evaluation of donor capacity and may not be safe or feasible for everyone.",
      },
      {
        question: "Does hair transplant cost in India include GST?",
        answer:
          "Ask for a written tax-inclusive quotation. Tax treatment depends on the nature of the service and applicable rules. Do not assume the advertised rate includes all taxes.",
      },
    ],
  },
  {
    h2: "More Questions About Hair Transplant Pricing",
    items: [
      {
        question: "Is hair transplant cost in India different for women?",
        answer:
          "The amount depends on diagnosis, donor quality, graft count, surgical approach and complexity. A woman with diffuse shedding may need medical evaluation rather than surgery.",
      },
      {
        question:
          "Is Sapphire FUE hair transplant cost in India higher than FUE?",
        answer:
          "It can be, depending on the clinic and its pricing structure. Sapphire blades are used for recipient-site preparation; a higher price does not prove better results.",
      },
      {
        question: "Can I pay the hair transplant cost in India in EMIs?",
        answer:
          "Ask whether instalment financing is available, and compare the interest, fees, eligibility criteria and total repayment before accepting a plan.",
      },
      {
        question: "Does insurance cover hair transplant cost in India?",
        answer:
          "Elective cosmetic hair transplantation is often excluded. Check the exact policy and obtain written confirmation for any medically indicated or reconstructive procedure.",
      },
      {
        question:
          "How do I get an exact hair transplant cost in India from Ryan Clinic?",
        answer:
          "Request a consultation to discuss the diagnosis, available donor hair, proposed coverage, graft count, technique and included care. Confirm the final written quotation before booking.",
      },
    ],
  },
];

export function buildCostJsonLd() {
  const pageUrl = COST_SEO.canonicalUrl;

  const mainGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: COST_SEO.title,
        description: COST_SEO.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://www.ryanclinic.com/#website" },
        publisher: { "@id": "https://www.ryanclinic.com/#organization" },
        about: { "@id": "https://www.ryanclinic.com/#hair-restoration" },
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
            name: "Hair Transplant Cost",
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
    mainEntity: COST_FAQ_GROUPS.flatMap((group) =>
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
