import Header from "@/components/Header";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import HairRestorationJourneyClient from "@/components/journey/HairRestorationJourneyClient";
import { MotionProvider } from "@/components/motion/Reveal";
import { buildPageMetadata } from "@/lib/seo";
import { JOURNEY_SEO, JOURNEY_JSON_LD } from "@/data/journeyData";

export const metadata = buildPageMetadata({
  title: JOURNEY_SEO.title,
  description: JOURNEY_SEO.description,
  canonicalPath: JOURNEY_SEO.canonicalUrl,
  ogImagePath: JOURNEY_SEO.ogImagePath,
  ogImageAlt: JOURNEY_SEO.ogImageAlt,
});

export default function HairRestorationJourneyPage() {
  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JOURNEY_JSON_LD) }}
      />
      <noscript>
        <style>{`.journey-3d-track{height:auto!important}.journey-3d-track>div{position:relative!important;height:auto!important}`}</style>
      </noscript>

      <div className="flex min-h-screen flex-col bg-[#F6F3EF] text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          {/* Persistent 3D 9-Chapter Scroll-Driven Patient Journey -> Clinical Reference -> Continue Exploring */}
          <HairRestorationJourneyClient />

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
