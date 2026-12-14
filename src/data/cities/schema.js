/**
 * Shared metadata & JSON-LD builders for Ryan Clinic city landing pages.
 * Follows the repository's non-trailing-slash canonical convention and reuses
 * the global #organization and #website entity IDs without duplicating or
 * emitting unverified NAP, ratings, prices, hours, or clinician entities.
 */

export function buildCityMetadata(city) {
  return {
    title: city.seo.title,
    description: city.seo.description,
    alternates: {
      canonical: city.seo.canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      locale: "en_IN",
      type: "website",
      title: city.seo.title,
      description: city.seo.description,
      url: city.seo.canonicalUrl,
      siteName: "Ryan Clinic",
      images: [
        {
          url: "/images/clinic/og-hair-transplant.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: `Ryan Clinic ${city.cityName} hair restoration clinic`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: city.seo.title,
      description: city.seo.description,
      images: [
        {
          url: "/images/clinic/og-hair-transplant.jpg",
          alt: `Ryan Clinic ${city.cityName} hair restoration clinic`,
        },
      ],
    },
  };
}

export function buildCityJsonLd(city) {
  const pageUrl = city.seo.canonicalUrl;

  const mainGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalOrganization",
        "@id": "https://ryanclinic.com/#organization",
        name: "Ryan Clinic",
        url: "https://ryanclinic.com",
      },
      {
        "@type": "WebSite",
        "@id": "https://ryanclinic.com/#website",
        url: "https://ryanclinic.com",
        name: "Ryan Clinic",
        publisher: {
          "@id": "https://ryanclinic.com/#organization",
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "MedicalClinic",
        "@id": `${pageUrl}#clinic`,
        name: "Ryan Clinic",
        url: pageUrl,
        parentOrganization: {
          "@id": "https://ryanclinic.com/#organization",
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
          "@id": "https://ryanclinic.com/#website",
        },
        publisher: {
          "@id": "https://ryanclinic.com/#organization",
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
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://ryanclinic.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: city.seo.primaryKeyword,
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
