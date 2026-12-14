import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider } from "@/components/motion/Reveal";
import GalleryClient from "@/components/gallery/GalleryClient";
import { SITE_CONTACT } from "@/data/homeData";

const GALLERY_URL = "https://ryanclinic.com/gallery";

export const metadata = {
  title: "Ryan Clinic: Hair Transplant Results & Patient Gallery",
  description:
    "Explore Ryan Clinic patient portraits, clinical photography, documentation standards, and hair transplant growth timelines across India.",
  alternates: {
    canonical: GALLERY_URL,
  },
  openGraph: {
    locale: "en_IN",
    type: "website",
    title: "Ryan Clinic: Hair Transplant Results & Patient Gallery",
    description:
      "Explore Ryan Clinic patient portraits, clinical photography, documentation standards, and hair transplant growth timelines across India.",
    url: GALLERY_URL,
    siteName: "Ryan Clinic",
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Ryan Clinic hair transplant results gallery",
      },
    ],
  },
};

const GALLERY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["CollectionPage", "MedicalWebPage"],
      "@id": `${GALLERY_URL}#webpage`,
      url: GALLERY_URL,
      name: "Ryan Clinic: Hair Transplant Results & Patient Gallery",
      description:
        "Explore Ryan Clinic patient portraits, clinical photography, documentation standards, and hair transplant growth timelines across India.",
      inLanguage: "en-IN",
      isPartOf: { "@id": "https://ryanclinic.com/#website" },
      publisher: { "@id": "https://ryanclinic.com/#organization" },
      breadcrumb: { "@id": `${GALLERY_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${GALLERY_URL}#breadcrumb`,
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
          name: "Gallery",
          item: GALLERY_URL,
        },
      ],
    },
  ],
};

export default function GalleryPage() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(GALLERY_JSON_LD) }}
      />

      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />
        <main id="main-content" className="flex-1">
          <InnerPageHero
            breadcrumbLabel="Gallery"
            eyebrow="Ryan Clinic · Patient Results"
            h1="Hair Transplant Before & After Gallery"
            subhead="Real patient images, before-and-after comparisons, and phase-wise growth timelines."
            body="Explore Ryan Clinic’s patient gallery and understand each phase of hair growth from initial healing through final mature density."
            primaryCta={{
              label: "Book a Consultation",
              href: "/contact-us",
            }}
            secondaryCta={{
              label: "Call Now",
              href: SITE_CONTACT.phoneHref,
            }}
            imageSrc="/images/results/result-1.jpg"
            imageAlt="Ryan Clinic hair transplant patient portrait"
            headingId="gallery-hero-heading"
            compact
          />

          <GalleryClient />

          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Personal Consultation"
            heading="Plan Your Hair Restoration Assessment"
            body="Bring your questions about hairline design, donor density, and realistic coverage to a personal consultation with a treating clinician."
            ctaLabel="Book a Consultation"
            ctaHref="/contact-us"
            secondaryLabel="View Cost Guide"
            secondaryHref="/hair-transplant-cost"
            disclaimer="Medical disclaimer: Individual photographs do not guarantee outcomes. Suitability, graft requirements, recovery, and final density vary by patient."
          />
        </main>
        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
