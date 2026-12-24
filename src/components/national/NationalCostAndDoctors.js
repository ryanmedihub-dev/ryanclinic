"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calculator, FileCheck2 } from "lucide-react";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import { QUOTE_INCLUSIONS_ROWS } from "@/data/costData";
import { openConsultationPopup } from "@/lib/whatsappConsultation";
import { Reveal, RedLine, Eyebrow } from "@/components/motion/Reveal";
import DoctorShowcase from "@/components/national/DoctorShowcase";
import { EASE, VIEWPORT } from "@/lib/motion";

export default function NationalCostAndDoctors({
  b03IllustrativeHeading = null,
  b03IllustrativeNote = null,
  b06PreviewProfiles = null,
}) {
  const { cost, doctors } = NATIONAL_SECTIONS;
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* SECTION 1 — Hair Transplant Cost in India: Editorial Consultation Estimate Sheet */}
      <section
        aria-labelledby="cost-india-heading"
        className="border-b border-[#EAEAEA] bg-[#FAF6F4] py-14 md:py-20 lg:py-24"
      >
        <div className="rc-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Content Column */}
            <Reveal className="lg:col-span-5">
              <Eyebrow>Cost &amp; Treatment Planning</Eyebrow>
              <h2
                id="cost-india-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[44px]"
              >
                {cost.h2}
              </h2>
              <RedLine delay={0.12} className="mt-5 w-14" />
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#525252] sm:text-[17px]">
                {cost.intro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={cost.cta.href}
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#E30A17] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(227,10,23,0.65)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F4]"
                >
                  <Calculator aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span>{cost.cta.label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => openConsultationPopup()}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#171717]/15 bg-white px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  Book Consultation
                </button>
              </div>
            </Reveal>

            {/* Right Lightweight Consultation Estimate Sheet */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_20px_50px_-36px_rgba(23,23,23,0.18)]">
                {/* Restrained brand red top accent */}
                <div
                  aria-hidden="true"
                  className="h-1 w-full bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17]"
                />

                {/* Sheet header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEA] bg-[#FFF8F5]/70 px-6 py-4 sm:px-8">
                  <div className="flex items-center gap-2">
                    <FileCheck2
                      aria-hidden="true"
                      className="h-4 w-4 text-[#E30A17]"
                    />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#171717]">
                      Written Consultation Estimate
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#686868]">
                    Confirmed prior to booking
                  </span>
                </div>

                {/* Structured cost-factor rows */}
                <div className="divide-y divide-[#EAEAEA]">
                  {cost.items.map((item, idx) => (
                    <motion.article
                      key={item.h3}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 12 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT}
                      transition={{
                        duration: 0.45,
                        delay: prefersReducedMotion ? 0 : idx * 0.08,
                        ease: EASE,
                      }}
                      className="grid grid-cols-[auto_1fr] items-start gap-x-4 px-6 py-6 sm:gap-x-6 sm:px-8 sm:py-7"
                    >
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E30A17]/20 bg-[#FFF8F5] font-display text-xs font-extrabold tracking-wider text-[#E30A17]">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold leading-snug text-[#171717] sm:text-xl">
                          {item.h3}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                          {item.body}
                        </p>
                        {idx === 1 && b03IllustrativeNote && (
                          <div className="mt-4 border-t border-[#EAEAEA] pt-3.5">
                            {b03IllustrativeHeading && (
                              <h3 className="font-display text-base font-bold leading-snug text-[#171717] sm:text-lg">
                                {b03IllustrativeHeading}
                              </h3>
                            )}
                            <p className="mt-1.5 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                              {b03IllustrativeNote}
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.article>
                  ))}
                </div>

                {/* Shared verified quote-inclusions checklist from costData.js */}
                <div className="border-t border-[#EAEAEA] bg-[#FAF6F4]/70 px-6 py-4 sm:px-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#686868]">
                    Clarify in Your Written Quote
                  </p>
                  <ul className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#525252]">
                    {QUOTE_INCLUSIONS_ROWS.map(([topic]) => (
                      <li key={topic} className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                        />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Meet Your Hair Restoration Doctors: Scroll-Driven Profile Showcase */}
      <DoctorShowcase
        heading={doctors.h2}
        body={doctors.body}
        ctaLabel={doctors.cta.label}
        ctaHref="/doctors"
        {...(b06PreviewProfiles ? { profiles: b06PreviewProfiles } : {})}
        sectionBg="bg-white"
      />
    </>
  );
}
