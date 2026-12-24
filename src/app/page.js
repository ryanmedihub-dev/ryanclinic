import { Suspense } from "react";
import { connection } from "next/server";
import Header from "@/components/Header";
import OriginalHeroBanner from "@/components/OriginalHeroBanner";
import Hero from "@/components/Hero";
import NationalApproachAndWhy from "@/components/national/NationalApproachAndWhy";
import NationalServicesAndEducation from "@/components/national/NationalServicesAndEducation";
import NationalCostAndDoctors from "@/components/national/NationalCostAndDoctors";
import NationalProcedureAndSuitability from "@/components/national/NationalProcedureAndSuitability";
import NationalResultsAndRecovery from "@/components/national/NationalResultsAndRecovery";
import PatientReviewsSection from "@/components/national/PatientReviewsSection";
import NationalSafetyAndTravel from "@/components/national/NationalSafetyAndTravel";
import HairRestorationJourneyTeaser from "@/components/journey/HairRestorationJourneyTeaser";
import DelhiClinicMap from "@/components/DelhiClinicMap";
import LatestArticles from "@/components/LatestArticles";
import NationalFaqsAndNextStep from "@/components/national/NationalFaqsAndNextStep";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import NationalFooter from "@/components/national/NationalFooter";
import { MotionProvider } from "@/components/motion/Reveal";
import {
  NATIONAL_JSON_LD_SCHEMAS,
  NATIONAL_SECTIONS,
} from "@/data/nationalHomeData";
import {
  PHASE_B_APPROVED_CONTENT,
  getPhaseBApprovalFlags,
} from "@/data/phaseBApprovalConfig";
import { DOCTOR_PLACEHOLDER_PREVIEW_PROFILES } from "@/data/doctorProfiles";
import { getPublishedArticles } from "@/lib/content/blogs/service";

async function HomepageArticlesSection() {
  await connection();
  const { articles } = await getPublishedArticles();
  const minimalArticles = articles.map((a) => ({
    title: a.title,
    date: a.date,
    href: a.href,
    image: a.image,
    imageAlt: a.imageAlt,
  }));
  return <LatestArticles articles={minimalArticles} />;
}

export default function Home() {
  const { nextStep, faqs } = NATIONAL_SECTIONS;
  const flags = getPhaseBApprovalFlags();

  const activeExtraFaqs = flags.b08Enabled
    ? PHASE_B_APPROVED_CONTENT.b08AdditionalFaqs
    : [];
  const activeFaqs = [...faqs.items, ...activeExtraFaqs];

  const jsonLdSchemas = NATIONAL_JSON_LD_SCHEMAS.map((schema) => {
    if (schema["@type"] !== "FAQPage") return schema;
    return {
      ...schema,
      mainEntity: activeFaqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };
  });

  return (
    <MotionProvider>
      {jsonLdSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />
        <main id="main-content" className="flex-1 overflow-x-clip">
          <OriginalHeroBanner />
          <Hero />
          <NationalApproachAndWhy />
          <NationalServicesAndEducation />
          <NationalCostAndDoctors
            b03IllustrativeHeading={
              flags.b03Enabled
                ? PHASE_B_APPROVED_CONTENT.b03IllustrativeHeading
                : null
            }
            b03IllustrativeNote={
              flags.b03Enabled
                ? PHASE_B_APPROVED_CONTENT.b03IllustrativePricingNote
                : null
            }
            b06PreviewProfiles={
              flags.b06DevPreviewEnabled
                ? DOCTOR_PLACEHOLDER_PREVIEW_PROFILES
                : null
            }
          />
          <NationalProcedureAndSuitability />
          <NationalResultsAndRecovery
            b07Heading={
              flags.b07Enabled
                ? PHASE_B_APPROVED_CONTENT.b07ResultsHeading
                : null
            }
            b07Disclaimer={
              flags.b07Enabled
                ? PHASE_B_APPROVED_CONTENT.b07ResultsDisclaimer
                : null
            }
          />
          <PatientReviewsSection />
          <NationalSafetyAndTravel />
          <HairRestorationJourneyTeaser />
          <DelhiClinicMap />
          <Suspense
            fallback={
              <section
                aria-label="Latest articles loading"
                className="border-b border-[#EAEAEA] bg-white py-12 md:py-16"
              >
                <div className="rc-container">
                  <div className="h-72 rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4]/60" />
                </div>
              </section>
            }
          >
            <HomepageArticlesSection />
          </Suspense>
          <NationalFaqsAndNextStep extraFaqs={activeExtraFaqs} />
          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Personal Consultation"
            heading={nextStep.h2}
            body={nextStep.body}
            ctaLabel={nextStep.primaryCta.label}
            ctaHref="/contact-us"
            secondaryLabel={nextStep.secondaryCta.label}
            secondaryHref="/contact-us"
            disclaimer={nextStep.disclaimer}
            headingId="next-step-heading"
          />
        </main>
        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
