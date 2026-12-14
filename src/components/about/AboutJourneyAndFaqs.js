"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Eye } from "lucide-react";
import { ABOUT_US_CONTENT } from "@/data/aboutUsData";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";
import { EASE, VIEWPORT } from "@/lib/motion";

export default function AboutJourneyAndFaqs() {
  const { faqs, finalCta } = ABOUT_US_CONTENT;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      {/* Frequently Asked Questions (All 11 Verbatim Q&As Always Mounted in SSR HTML) */}
      <section
        id="about-faqs"
        aria-labelledby="about-faqs-heading"
        className="scroll-mt-24 border-b border-[#EAEAEA] bg-white py-16 md:py-24"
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
              <p className="mt-4 text-sm leading-relaxed text-[#686868]">
                Direct answers covering our vision, clinical credibility,
                treatments, written cost estimates, realistic expectations, and
                consultation steps.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#171717]/15 overflow-hidden rounded-3xl border border-[#171717]/15 bg-white">
                {faqs.items.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const btnId = `about-faq-btn-${idx + 1}`;
                  const panelId = `about-faq-panel-${idx + 1}`;

                  return (
                    <div key={item.q}>
                      <h3>
                        <button
                          id={btnId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#FFF8F5]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E30A17] sm:px-6"
                        >
                          <span className="text-base font-semibold text-[#171717] sm:text-lg">
                            {item.q}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                              isOpen
                                ? "bg-[#E30A17] text-white"
                                : "bg-[#171717] text-white"
                            }`}
                          >
                            {isOpen ? (
                              <Eye className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </span>
                        </button>
                      </h3>

                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        aria-hidden={!isOpen}
                        initial={false}
                        animate={{
                          height: isOpen ? "auto" : 0,
                          opacity: isOpen ? 1 : 0,
                        }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 text-sm leading-relaxed text-[#686868] sm:px-6 sm:text-base">
                          {item.a}
                        </p>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 16 & 17. Final High-Contrast CTA + Verbatim Medical Disclaimer */}
      <section
        aria-labelledby="about-final-cta-heading"
        className="relative overflow-hidden bg-[#E30A17] py-20 text-white md:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-white/10"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <h2
              id="about-final-cta-heading"
              className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {finalCta.h2}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {finalCta.body}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={finalCta.primaryCta.href}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#E30A17] shadow-sm transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17] sm:w-auto"
              >
                {finalCta.primaryCta.label}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href={finalCta.secondaryCta.href}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/50 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17] sm:w-auto"
              >
                {finalCta.secondaryCta.label}
              </Link>
            </div>

            <p className="mx-auto mt-10 max-w-2xl border-t border-white/25 pt-6 text-xs leading-relaxed text-white/85">
              {finalCta.disclaimer}
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
