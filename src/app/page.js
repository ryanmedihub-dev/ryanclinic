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
  const { nextStep } = NATIONAL_SECTIONS;

  return (
    <MotionProvider>
      {NATIONAL_JSON_LD_SCHEMAS.map((schema, index) => (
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
          <NationalCostAndDoctors />
          <NationalProcedureAndSuitability />
          <NationalResultsAndRecovery />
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
          <NationalFaqsAndNextStep />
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
