"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";

/**
 * SSR-complete accessible FAQ accordion for city landing pages.
 * Renders all 13 FAQ questions and answers in the initial server HTML
 * (matching FAQPage JSON-LD 13/13) while providing smooth expand/collapse
 * that respects prefers-reduced-motion.
 */
export default function CityFaqAccordion({ eyebrow, groups, citySlug }) {
  const [openKey, setOpenKey] = useState("0-0");

  return (
    <section
      id="faqs"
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
                  const panelId = `${citySlug}-faq-panel-${key}`;
                  const buttonId = `${citySlug}-faq-btn-${key}`;

                  return (
                    <div key={item.question} className="py-1">
                      <h3 className="m-0">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenKey(isOpen ? null : key)}
                          className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-bold text-[#171717] transition-colors hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] sm:text-lg"
                        >
                          <span>{item.question}</span>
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
                            {item.answer}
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
