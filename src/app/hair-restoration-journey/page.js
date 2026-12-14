import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import HairRestorationJourneyClient from "@/components/journey/HairRestorationJourneyClient";
import { MotionProvider, Eyebrow } from "@/components/motion/Reveal";
import {
  JOURNEY_SEO,
  JOURNEY_CONTENT,
  JOURNEY_JSON_LD,
} from "@/data/journeyData";

export const metadata = {
  title: JOURNEY_SEO.title,
  description: JOURNEY_SEO.description,
  alternates: {
    canonical: JOURNEY_SEO.canonicalUrl,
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
    locale: JOURNEY_SEO.locale,
    type: "website",
    title: JOURNEY_SEO.title,
    description: JOURNEY_SEO.description,
    url: JOURNEY_SEO.canonicalUrl,
    siteName: JOURNEY_SEO.siteName,
    images: [
      {
        url: JOURNEY_SEO.ogImagePath,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: JOURNEY_SEO.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: JOURNEY_SEO.title,
    description: JOURNEY_SEO.description,
    images: [
      {
        url: JOURNEY_SEO.ogImagePath,
        alt: JOURNEY_SEO.ogImageAlt,
      },
    ],
  },
};

export default function HairRestorationJourneyPage() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JOURNEY_JSON_LD) }}
      />

      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          {/* Shared Editorial InnerPageHero + Breadcrumb */}
          <InnerPageHero
            breadcrumbLabel="Hair Restoration Journey"
            eyebrow={JOURNEY_CONTENT.eyebrow}
            h1={JOURNEY_CONTENT.h1}
            body={JOURNEY_CONTENT.intro}
            note={JOURNEY_CONTENT.clinicalNote}
            imageSrc="/images/clinic/turkey-1.jpeg"
            imageAlt="Clinical team member in sterile attire preparing a patient for hair restoration"
            headingId="journey-hero-heading"
          />

          {/* Six-Stage GSAP ScrollTrigger Pinned Storytelling (Desktop) / Stacked Editorial (Mobile & Reduced Motion) */}
          <HairRestorationJourneyClient />

          {/* Secondary Verified Exploration Links + Disclaimer */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-14 md:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <Eyebrow>Continue Exploring</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                    Review Treatment Options &amp; Cost Factors
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    Explore Services
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/hair-transplant-cost"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    Hair Transplant Cost Guide
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <p className="mt-8 border-t border-[#EAEAEA] pt-6 text-xs leading-relaxed text-[#686868]">
                {JOURNEY_CONTENT.disclaimer}
              </p>
            </div>
          </section>

          {/* Closing Consultation CTA (reused component -> /contact-us) */}
          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Next Step"
            lineOne="Ready to discuss"
            lineTwo="your individual plan?"
            ctaLabel="Discuss Your Consultation"
            ctaHref="/contact-us"
            secondaryLabel="Contact Our Team"
            secondaryHref="/contact-us"
            headingId="journey-closing-cta-heading"
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
