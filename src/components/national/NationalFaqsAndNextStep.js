"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, ChevronDown } from "lucide-react";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import { Reveal, Eyebrow, RedLine } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

export default function NationalFaqsAndNextStep() {
  const { faqs } = NATIONAL_SECTIONS;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faqs"
      aria-labelledby="national-faqs-heading"
      className="scroll-mt-24 bg-[#FFF8F5] py-16 md:py-24 border-b border-[#EAEAEA]"
    >
        <div className="rc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
              <Eyebrow>Patient Questions</Eyebrow>
              <h2
                id="national-faqs-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl"
              >
                {faqs.h2}
              </h2>
              <RedLine delay={0.15} className="mt-5 w-16" />
              <p className="mt-4 text-sm leading-relaxed text-[#686868]">
                Clear, transparent answers covering cost, suitability, pain
                management, scarring, recovery timelines, and booking.
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#171717]/15 overflow-hidden rounded-3xl border border-[#171717]/20 bg-white">
                {faqs.items.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const btnId = `national-faq-btn-${idx + 1}`;
                  const panelId = `national-faq-panel-${idx + 1}`;

                  return (
                    <div key={item.q}>
                      <h3>
                        <button
                          id={btnId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FFF8F5]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E30A17]"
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
                        <p className="px-6 pb-6 text-sm leading-relaxed text-[#686868]">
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
  );
}
