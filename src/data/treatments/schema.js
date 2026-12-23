import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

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

  const mainGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.seo.title,
        description: t.seo.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://www.ryanclinic.com/#website" },
        publisher: { "@id": "https://www.ryanclinic.com/#organization" },
        mainEntity: { "@id": `${pageUrl}#service` },
        about: { "@id": `${pageUrl}#procedure` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: t.seo.primaryKeyword,
        serviceType: t.schema.serviceType,
        provider: { "@id": "https://www.ryanclinic.com/#organization" },
        areaServed: { "@type": "Country", name: "India" },
        url: pageUrl,
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${pageUrl}#procedure`,
        name: t.schema.procedureName,
        procedureType: "https://schema.org/SurgicalProcedure",
        description: t.schema.procedureDescription,
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: t.breadcrumbLabel, path: pageUrl },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: { "@id": `${pageUrl}#webpage` },
    mainEntity: t.faqs.items.map((item) => ({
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
