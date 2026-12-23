/**
 * Shared metadata & JSON-LD builders for Ryan Clinic city landing pages.
 * Follows the repository's non-trailing-slash canonical convention and reuses
 * the global #organization and #website entity IDs without duplicating or
 * emitting unverified NAP, ratings, prices, hours, or clinician entities.
 */

import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export function buildCityMetadata(city) {
  return buildPageMetadata({
    title: city.seo.title,
    description: city.seo.description,
    canonicalPath: city.seo.canonicalUrl,
    ogImageAlt: `Ryan Clinic ${city.cityName} hair restoration clinic`,
  });
}

export function buildCityJsonLd(city) {
  const pageUrl = city.seo.canonicalUrl;

  const mainGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalOrganization",
        "@id": "https://www.ryanclinic.com/#organization",
        name: "Ryan Clinic",
        url: "https://www.ryanclinic.com",
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ryanclinic.com/#website",
        url: "https://www.ryanclinic.com",
        name: "Ryan Clinic",
        publisher: {
          "@id": "https://www.ryanclinic.com/#organization",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "MedicalClinic",
        "@id": `${pageUrl}#clinic`,
        name: "Ryan Clinic",
        url: pageUrl,
        parentOrganization: {
          "@id": "https://www.ryanclinic.com/#organization",
        },
        areaServed: {
          "@type": "City",
          name: city.cityName,
        },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: city.seo.primaryKeyword,
        serviceType: "Hair transplantation",
        provider: {
          "@id": `${pageUrl}#clinic`,
        },
        areaServed: {
          "@type": "City",
          name: city.cityName,
        },
        url: pageUrl,
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${pageUrl}#webpage`,
        name: city.seo.title,
        url: pageUrl,
        description: city.seo.description,
        inLanguage: "en-IN",
        isPartOf: {
          "@id": "https://www.ryanclinic.com/#website",
        },
        publisher: {
          "@id": "https://www.ryanclinic.com/#organization",
        },
        mainEntity: {
          "@id": `${pageUrl}#service`,
        },
        about: {
          "@id": `${pageUrl}#clinic`,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", path: "/" },
          { name: city.seo.primaryKeyword, path: pageUrl },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: {
      "@id": `${pageUrl}#webpage`,
    },
    mainEntity: city.faqs.groups.flatMap((group) =>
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
