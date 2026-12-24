import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { isServiceClinicalDraftEnabled } from "@/data/phaseBApprovalConfig";

const ORG_ID = "https://www.ryanclinic.com/#organization";
const WEBSITE_ID = "https://www.ryanclinic.com/#website";

export function buildTreatmentMetadata(t) {
  return buildPageMetadata({
    title: t.seo.title,
    description: t.seo.description,
    canonicalPath: t.seo.canonicalUrl,
    ogImageAlt: t.seo.ogImageAlt,
  });
}

export function buildTreatmentJsonLd(t) {
  const pageUrl = t.seo.canonicalUrl;
  const hasCondition = Boolean(t.schema?.condition?.name);

  const procedureNode = {
    "@type": "MedicalProcedure",
    "@id": `${pageUrl}#procedure`,
    name: t.schema.procedureName,
    ...(t.schema.alternateName ? { alternateName: t.schema.alternateName } : {}),
    procedureType: "https://schema.org/SurgicalProcedure",
    description: t.schema.procedureDescription,
  };

  const graph = [
    {
      "@type": "MedicalOrganization",
      "@id": ORG_ID,
      name: "Ryan Clinic",
      url: "https://www.ryanclinic.com/",
      telephone: "+91-9911111247",
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: "https://www.ryanclinic.com/",
      name: "Ryan Clinic",
      inLanguage: "en-IN",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "MedicalWebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: t.seo.title,
      description: t.seo.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORG_ID },
      mainEntity: { "@id": `${pageUrl}#service` },
      about: hasCondition
        ? [{ "@id": `${pageUrl}#procedure` }, { "@id": `${pageUrl}#condition` }]
        : { "@id": `${pageUrl}#procedure` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: t.seo.primaryKeyword,
      serviceType: t.schema.serviceType,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "India" },
      url: pageUrl,
    },
    procedureNode,
    ...(hasCondition
      ? [
          {
            "@type": "MedicalCondition",
            "@id": `${pageUrl}#condition`,
            name: t.schema.condition.name,
            ...(t.schema.condition.alternateName
              ? { alternateName: t.schema.condition.alternateName }
              : {}),
          },
        ]
      : []),
    buildBreadcrumbJsonLd(
      [
        { name: "Home", path: "/" },
        { name: t.breadcrumbLabel, path: pageUrl },
      ],
      `${pageUrl}#breadcrumb`
    ),
  ];

  const mainGraph = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  const serviceDraftsEnabled = isServiceClinicalDraftEnabled(t.slug);
  const resolvedFaqs =
    serviceDraftsEnabled && t.clinicalDrafts?.extraFaqs?.length
      ? [...t.faqs.items, ...t.clinicalDrafts.extraFaqs]
      : t.faqs.items;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: { "@id": `${pageUrl}#webpage` },
    mainEntity: resolvedFaqs.map((item) => ({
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
