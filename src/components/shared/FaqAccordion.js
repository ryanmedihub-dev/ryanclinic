"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Eye, Minus, Plus } from "lucide-react";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

function getQuestion(item) {
  return item.question ?? item.q ?? "";
}

function getAnswer(item) {
  return item.answer ?? item.a ?? "";
}

/**
 * Shared, accessible, SSR-complete FAQ accordion component.
 *
 * Variants:
 * - "grouped": Full section with eyebrow, RedLine, and one or more titled H2
 *   groups using Plus/Minus controls and CSS grid-row transitions (used by city,
 *   treatment, services, cost, doctors, and results pages).
 * - "editorial": Rounded card list using Eye/ChevronDown controls and Framer
 *   Motion height/opacity transitions (used by the homepage and About Us page).
 *
 * All FAQ questions and answers are always mounted in initial SSR HTML to
 * maintain 100% parity with FAQPage JSON-LD.
 */
export default function FaqAccordion({
  variant = "editorial",
  // "editorial" props
  items = [],
  idPrefix = "faq",
  defaultOpenIndex = 0,
  containerClassName = "border-[#171717]/20",
  buttonClassName = "px-6 py-5",
  answerClassName = "px-6 pb-6 text-sm leading-relaxed text-[#686868]",
  // "grouped" props
  eyebrow,
  groups = [],
  sectionId = "faqs",
  defaultOpenKey = "0-0",
}) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  const [openKey, setOpenKey] = useState(defaultOpenKey);

  if (variant === "grouped") {
    return (
      <section
        id={sectionId}
        className="border-b border-[#EAEAEA] bg-white py-16 md:py-24"
      >
        <div className="rc-container">
          <div className="max-w-3xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <RedLine delay={0.1} className="mt-4 w-16" />
          </div>

          <div className="mt-10 space-y-14">
            {groups.map((group, groupIndex) => (
              <div key={group.h2}>
                <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                  {group.h2}
                </h2>

                <div className="mt-6 divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
                  {group.items.map((item, itemIndex) => {
                    const key = `${groupIndex}-${itemIndex}`;
                    const isOpen = openKey === key;
                    const question = getQuestion(item);
                    const answer = getAnswer(item);
                    const panelId = `${idPrefix}-faq-panel-${key}`;
                    const buttonId = `${idPrefix}-faq-btn-${key}`;

                    return (
                      <div key={question} className="py-1">
                        <h3 className="m-0">
                          <button
                            id={buttonId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => setOpenKey(isOpen ? null : key)}
                            className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-bold text-[#171717] transition-colors hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] sm:text-lg"
                          >
                            <span>{question}</span>
                            <span
                              aria-hidden="true"
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                isOpen
                                  ? "border-[#E30A17] bg-[#E30A17] text-white"
                                  : "border-[#EAEAEA] bg-[#FFF8F5] text-[#171717]"
                              }`}
                            >
                              {isOpen ? (
                                <Minus className="h-4 w-4" />
                              ) : (
                                <Plus className="h-4 w-4" />
                              )}
                            </span>
                          </button>
                        </h3>

                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="pb-5 pr-8 text-base leading-relaxed text-[#525252]">
                              {answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      className={`divide-y divide-[#171717]/15 overflow-hidden rounded-3xl border bg-white ${containerClassName}`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const question = getQuestion(item);
        const answer = getAnswer(item);
        const btnId = `${idPrefix}-faq-btn-${idx + 1}`;
        const panelId = `${idPrefix}-faq-panel-${idx + 1}`;

        return (
          <div key={question}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={`flex w-full items-center justify-between gap-4 text-left transition-colors hover:bg-[#FFF8F5]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E30A17] ${buttonClassName}`}
              >
                <span className="text-base font-semibold text-[#171717] sm:text-lg">
                  {question}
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
              <p className={answerClassName}>{answer}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
