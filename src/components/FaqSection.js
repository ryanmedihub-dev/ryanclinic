"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ChevronDown, ArrowUpRight } from "lucide-react";
import { FAQS_DATA } from "@/data/homeData";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="scroll-mt-24 bg-[#FFF8F5] py-20 md:py-28 border-b border-[#EAEAEA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Image 3 Reference: Left Bold Editorial Heading + Dual Pill CTAs | Right Stacked Rounded Accordion */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E30A17]">
              {FAQS_DATA.eyebrow}
            </span>

            <h2
              id="faqs-heading"
              className="mt-3 font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-tight text-[#171717] sm:text-4xl lg:text-5xl"
            >
              {FAQS_DATA.headingPrefix}{" "}
              <span className="text-[#E30A17]">{FAQS_DATA.headingAccent}</span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-[#686868] sm:text-base">
              {FAQS_DATA.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={FAQS_DATA.askDoctorHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#171717] p-1 pl-6 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17]"
              >
                <span>Free Consultation</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E30A17] text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <a
                href={FAQS_DATA.chatDoctorHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#171717]/25 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
              >
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#171717]/15 overflow-hidden rounded-3xl border border-[#171717]/20 bg-white">
              {FAQS_DATA.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                const btnId = `faq-btn-${item.number}`;
                const panelId = `faq-panel-${item.number}`;

                return (
                  <div key={item.number}>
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

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: { duration: 0.3, ease: EASE },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: { duration: 0.2 },
                          }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 text-sm leading-relaxed text-[#686868]">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
