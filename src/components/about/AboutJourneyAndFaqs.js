"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ABOUT_US_CONTENT } from "@/data/aboutUsData";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";
import FaqAccordion from "@/components/shared/FaqAccordion";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";

export default function AboutJourneyAndFaqs() {
  const { faqs, finalCta } = ABOUT_US_CONTENT;

  return (
    <>
      {/* Frequently Asked Questions (All 11 Verbatim Q&As Always Mounted in SSR HTML) */}
      <section
        id="about-faqs"
        aria-labelledby="about-faqs-heading"
        className="scroll-mt-24 border-b border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24"
      >
        <div className="rc-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <Eyebrow>Patient Questions</Eyebrow>
              <h2
                id="about-faqs-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl"
              >
                {faqs.h2}
              </h2>
              <RedLine delay={0.12} className="mt-5 w-16" />
              <p className="mt-4 text-sm leading-relaxed text-[#525252]">
                Direct answers covering our vision, clinical credibility,
                treatments, written cost estimates, realistic expectations, and
                consultation steps.
              </p>

              <div className="mt-7 rounded-2xl border border-[#EAEAEA] bg-white p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                  Need Personal Guidance?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
                  Speak with our team to discuss your scalp assessment and
                  written treatment plan.
                </p>
                <Link
                  href={finalCta.primaryCta.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#171717] transition-colors hover:text-[#E30A17]"
                >
                  <span>{finalCta.primaryCta.label}</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white p-2 sm:p-4">
                <FaqAccordion
                  variant="editorial"
                  items={faqs.items}
                  idPrefix="about"
                  defaultOpenIndex={0}
                  containerClassName="border-none"
                  buttonClassName="px-4 py-5 sm:px-5"
                  answerClassName="px-4 pb-6 text-sm leading-relaxed text-[#525252] sm:px-5 sm:text-base"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Circular Dark Consultation CTA + Verbatim Medical Disclaimer */}
      <PremiumConsultationCta
        eyebrow="Ryan Clinic · Personal Consultation"
        heading={finalCta.h2}
        body={finalCta.body}
        ctaLabel={finalCta.primaryCta.label}
        ctaHref={finalCta.primaryCta.href}
        secondaryLabel={finalCta.secondaryCta.label}
        secondaryHref={finalCta.secondaryCta.href}
        disclaimer={finalCta.disclaimer}
      />
    </>
  );
}
