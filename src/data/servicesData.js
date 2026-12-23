/**
 * National Services hub data from Ryan_Clinic_Services.docx.
 * Preserves exact approved headings, paragraphs, 6-row comparison table,
 * 4-step journey, 11 FAQs, and JSON-LD (CollectionPage/MedicalWebPage,
 * Service, ItemList, BreadcrumbList, FAQPage).
 */

export const SERVICES_SEO = {
  title: "Ryan Clinic: Hair Transplant Services in India",
  description:
    "Explore hair transplant services in India at Ryan Clinic, including FUE, Sapphire FUE, hairline and crown restoration. Find the right treatment option.",
  canonicalUrl: "https://www.ryanclinic.com/services",
  ogImageAlt: "Ryan Clinic hair restoration services",
};

export const SERVICES_TREATMENT_CARDS = [
  {
    id: "fue-hair-transplant",
    h3: "FUE Hair Transplant",
    body: "Follicular unit extraction removes individual follicular units from a suitable donor area. The harvested grafts are placed in thinning or bald areas. FUE avoids a single long strip incision, but small extraction scars can remain.",
    ctaLabel: "Explore FUE Hair Transplant",
    href: "/fue-hair-transplant",
  },
  {
    id: "sapphire-fue-hair-transplant",
    h3: "Sapphire FUE Hair Transplant",
    body: "Sapphire FUE uses sapphire blades for recipient-site preparation within an FUE procedure. Hair direction, angle and graft distribution are planned individually. The instrument material alone does not guarantee better growth or density.",
    ctaLabel: "Explore Sapphire FUE Hair Transplant",
    href: "/sapphire-fue-hair-transplant",
  },
  {
    id: "male-hair-transplant",
    h3: "Male Hair Transplant",
    body: "Men with permanent pattern hair loss may benefit from restoration of the frontal scalp, mid-scalp or crown. Planning should account for future thinning and the limited donor supply.",
    ctaLabel: "Explore Male Hair Transplant",
    href: "/male-hair-transplant",
  },
  {
    id: "female-hair-transplant",
    h3: "Female Hair Transplant",
    body: "Women with selected forms of stable, permanent hair loss may be suitable for surgical restoration. Diffuse thinning can have medical causes, so an appropriate diagnosis is essential before surgery.",
    ctaLabel: "Explore Female Hair Transplant",
    href: "/female-hair-transplant",
  },
  {
    id: "hairline-transplant",
    h3: "Hairline Reconstruction",
    body: "A receding frontal hairline can be assessed for reconstruction using individual graft placement. The design should consider facial proportions, age, natural hair direction and long-term density.",
    ctaLabel: "Discuss Hairline Reconstruction",
    href: "/contact-us",
  },
  {
    id: "crown-hair-transplant",
    h3: "Crown Hair Restoration",
    body: "Crown restoration addresses thinning around the vertex. The natural hair whorl, size of the affected area and donor capacity influence graft distribution and the amount of coverage achievable.",
    ctaLabel: "Discuss Crown Hair Restoration",
    href: "/contact-us",
  },
];

export const SERVICES_COMPARISON_ROWS = [
  ["FUE", "Individual graft extraction", "Donor density and extraction scarring"],
  [
    "Sapphire FUE",
    "Recipient-site preparation with sapphire blades",
    "Graft handling and surgical design",
  ],
  [
    "Male restoration",
    "Permanent pattern hair loss",
    "Future thinning and donor reserves",
  ],
  [
    "Female restoration",
    "Selected permanent hair loss patterns",
    "Diagnosis and donor stability",
  ],
  ["Hairline reconstruction", "Frontal recession", "Age-appropriate design"],
  ["Crown restoration", "Vertex thinning", "Whorl direction and coverage"],
];

export const SERVICES_FAQ_ITEMS = [
  {
    question: "What are the main hair transplant services in India?",
    answer:
      "Options include FUE-based surgery and restoration planned for the hairline, crown or selected male and female hair-loss patterns. The right option depends on diagnosis and donor capacity.",
  },
  {
    question: "How do I choose hair transplant services in India?",
    answer:
      "Compare the clinician’s qualifications, diagnosis, donor assessment, proposed treatment, documented outcomes, costs and follow-up arrangements.",
  },
  {
    question:
      "Are FUE and Sapphire FUE different hair transplant services in India?",
    answer:
      "Both use follicular unit extraction. Sapphire FUE describes the material used for recipient-site blades; it does not establish superior outcomes by itself.",
  },
  {
    question: "Are hair transplant services in India suitable for women?",
    answer:
      "Some women with stable permanent hair loss and suitable donor hair may benefit. Other causes of hair loss require appropriate medical evaluation first.",
  },
  {
    question:
      "Can hair transplant services in India restore both the hairline and crown?",
    answer:
      "Sometimes. The clinician may recommend combined or staged restoration depending on safe harvesting limits, treatment priorities and available donor hair.",
  },
  {
    question: "How are hair transplant services in India priced?",
    answer:
      "Costs depend on graft requirements, technique, treatment areas, clinical fees and included care. Request a written personalised estimate.",
  },
  {
    question: "Do hair transplant services in India leave scars?",
    answer:
      "Yes, transplantation can leave scars. FUE may cause small extraction scars, and FUT generally leaves a linear donor scar.",
  },
  {
    question: "Are hair transplant services in India permanent?",
    answer:
      "Surviving transplanted follicles may grow for many years, but graft survival varies and untreated hair can continue thinning.",
  },
  {
    question: "How long is recovery after hair transplant services in India?",
    answer:
      "Healing and regrowth differ by individual. Initial healing usually takes days to weeks, while noticeable growth often takes several months.",
  },
  {
    question:
      "Can hair transplant services in India correct an earlier transplant?",
    answer:
      "Some patients may be eligible for corrective surgery after specialist assessment. Prior scarring, donor availability and existing graft placement can limit options.",
  },
  {
    question:
      "How can I book hair transplant services in India with Ryan Clinic?",
    answer:
      "Contact the team to confirm available treatments and appointment locations, and arrange a consultation to discuss suitability and costs.",
  },
];

export function buildServicesJsonLd() {
  const pageUrl = SERVICES_SEO.canonicalUrl;

  const mainGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["CollectionPage", "MedicalWebPage"],
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: SERVICES_SEO.title,
        description: SERVICES_SEO.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://www.ryanclinic.com/#website" },
        publisher: { "@id": "https://www.ryanclinic.com/#organization" },
        mainEntity: { "@id": `${pageUrl}#treatment-list` },
        about: { "@id": `${pageUrl}#services` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#services`,
        name: "Hair Transplant Services in India",
        serviceType: "Hair transplant and restoration services",
        url: pageUrl,
        provider: { "@id": "https://www.ryanclinic.com/#organization" },
        areaServed: { "@type": "Country", name: "India" },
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
            name: "Services",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#treatment-list`,
        name: "Hair restoration treatment options",
        itemListElement: SERVICES_TREATMENT_CARDS.map((card, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: { "@id": `${pageUrl}#${card.id}` },
        })),
      },
      ...SERVICES_TREATMENT_CARDS.map((card) => ({
        "@type": "Service",
        "@id": `${pageUrl}#${card.id}`,
        name: card.h3,
        serviceType: card.h3,
        provider: { "@id": "https://www.ryanclinic.com/#organization" },
        url: `${pageUrl}#${card.id}`,
      })),
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: { "@id": `${pageUrl}#webpage` },
    mainEntity: SERVICES_FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return [mainGraph, faqSchema];
}
