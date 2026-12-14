"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, ArrowRight } from "lucide-react";
import { WHY_PATIENTS_CHOOSE, SITE_CONTACT } from "@/data/homeData";
import { Reveal, MaskReveal, Eyebrow } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

export default function WhyPatientsChoose() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      aria-labelledby="why-patients-choose-heading"
      className="bg-[#171717] py-20 text-white md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Sticky Dark Showcase */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <Eyebrow light>{WHY_PATIENTS_CHOOSE.eyebrow}</Eyebrow>

            <h2
              id="why-patients-choose-heading"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
            >
              {WHY_PATIENTS_CHOOSE.headingPrefix}{" "}
              <span className="text-[#E30A17]">
                {WHY_PATIENTS_CHOOSE.headingAccent}
              </span>{" "}
              {WHY_PATIENTS_CHOOSE.headingSuffix}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
              {WHY_PATIENTS_CHOOSE.description}
            </p>

            <MaskReveal className="relative mt-7 aspect-[16/11] overflow-hidden rounded-3xl border border-white/10">
              <Image
                src={WHY_PATIENTS_CHOOSE.image}
                alt={WHY_PATIENTS_CHOOSE.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-sm font-bold text-white">
                  {WHY_PATIENTS_CHOOSE.imageTitle}
                </p>
                <p className="text-xs text-[#D4A937]">
                  {WHY_PATIENTS_CHOOSE.imageCaption}
                </p>
              </div>
            </MaskReveal>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              {WHY_PATIENTS_CHOOSE.stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-[#E30A17] pl-3">
                  <p className="font-display text-2xl font-bold text-white">
                    {stat.num}
                  </p>
                  <p className="text-xs text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Animated 9-Item Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {WHY_PATIENTS_CHOOSE.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `why-patient-panel-${item.number}`;
                const buttonId = `why-patient-btn-${item.number}`;

                return (
                  <div key={item.number}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                      >
                        <span className="flex items-center gap-4">
                          <span className="font-display text-sm font-extrabold text-[#E30A17]">
                            {item.number}
                          </span>
                          <span className="text-sm font-bold text-white sm:text-base">
                            {item.title}
                          </span>
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#E30A17]" : "text-white/50"
                          }`}
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: { duration: 0.35, ease: EASE },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: { duration: 0.25 },
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 pl-9 pr-2 text-sm leading-relaxed text-white/70 sm:pl-11">
                            {item.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={WHY_PATIENTS_CHOOSE.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#B90812]"
              >
                {WHY_PATIENTS_CHOOSE.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
              >
                <Phone className="h-4 w-4 text-[#E30A17]" />
                Call Now
              </a>
            </div>
            <p className="mt-3 text-xs text-white/50">
              {WHY_PATIENTS_CHOOSE.ctaNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
