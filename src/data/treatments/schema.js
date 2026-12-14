export function buildTreatmentMetadata(t) {
  return {
    title: t.seo.title,
    description: t.seo.description,
    alternates: {
      canonical: t.seo.canonicalUrl,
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
      title: t.seo.title,
      description: t.seo.description,
      url: t.seo.canonicalUrl,
      siteName: "Ryan Clinic",
      images: [
        {
          url: "/images/clinic/og-hair-transplant.jpg",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: t.seo.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.title,
      description: t.seo.description,
      images: [
        {
          url: "/images/clinic/og-hair-transplant.jpg",
          alt: t.seo.ogImageAlt,
        },
      ],
    },
  };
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
        isPartOf: { "@id": "https://ryanclinic.com/#website" },
        publisher: { "@id": "https://ryanclinic.com/#organization" },
        mainEntity: { "@id": `${pageUrl}#service` },
        about: { "@id": `${pageUrl}#procedure` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: t.seo.primaryKeyword,
        serviceType: t.schema.serviceType,
        provider: { "@id": "https://ryanclinic.com/#organization" },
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
            name: "Services",
            item: "https://ryanclinic.com/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: t.breadcrumbLabel,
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
