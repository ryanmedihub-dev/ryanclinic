"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import { Eyebrow } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STAGE_PHOTOS = [
  {
    src: "/images/clinic/service-3.jpg",
    alt: "Clinician reviewing patient history and scalp assessment during consultation",
  },
  {
    src: "/images/clinic/service-2.jpg",
    alt: "Clinician marking an individualised hairline and temple design with a patient",
  },
  {
    src: "/images/clinic/turkey-1.jpeg",
    alt: "Clinical team member in sterile surgical attire preparing the scalp for treatment",
  },
  {
    src: "/images/clinic/turkey-2.jpeg",
    alt: "Clinician performing precision follicular unit extraction and graft placement",
  },
  {
    src: "/images/clinic/team-gallery.jpg",
    alt: "Ryan Clinic medical team supporting post-procedure recovery and follow-up care",
  },
];

export default function NationalProcedureAndSuitability() {
  const { howPerformed, suitability } = NATIONAL_SECTIONS;
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const progressRailRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const steps = howPerformed.steps;
  const activePhoto = STAGE_PHOTOS[activeStage] || STAGE_PHOTOS[0];
  const activeStep = steps[activeStage] || steps[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop scroll progress rail & synchronized active stage detection
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (progressRailRef.current && listRef.current) {
            gsap.fromTo(
              progressRailRef.current,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: listRef.current,
                  start: "top 65%",
                  end: "bottom 55%",
                  scrub: true,
                  invalidateOnRefresh: true,
                  refreshPriority: -1,
                },
              }
            );
          }

          const stageEls = gsap.utils.toArray(".proc-stage-row");
          stageEls.forEach((el, idx) => {
            ScrollTrigger.create({
              trigger: el,
              start: "top 58%",
              end: "bottom 42%",
              invalidateOnRefresh: true,
              refreshPriority: -1,
              onEnter: () => setActiveStage(idx),
              onEnterBack: () => setActiveStage(idx),
            });
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef}>
      {/* SECTION 3 — How Is a Hair Transplant in India Performed? Refined Editorial Timeline */}
      <section
        id="procedure-steps"
        aria-labelledby="how-performed-heading"
        className="scroll-mt-24 border-b border-[#EAEAEA] bg-[#FAF6F4] py-14 text-[#171717] md:py-20 lg:py-24"
      >
        <div className="rc-container">
          {/* Balanced Top Header Row */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <Eyebrow>Step-by-Step Clinical Process</Eyebrow>
              <h2
                id="how-performed-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[44px]"
              >
                {howPerformed.h2}
              </h2>
              <span
                aria-hidden="true"
                className="mt-5 block h-[2.5px] w-14 rounded-full bg-[#E30A17]"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-lg text-sm leading-relaxed text-[#525252] sm:text-base">
                Five connected stages—adapted to your individual scalp
                assessment, donor capacity, and clinician guidance.
              </p>
            </div>
          </div>

          {/* Balanced Two-Column Desktop Timeline + Sticky Clinical Visual */}
          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Connected 5-Stage Interactive Rail */}
            <div ref={listRef} className="relative lg:col-span-6">
              {/* Vertical rail track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-[19px] top-6 w-[2px] bg-[#EAEAEA]"
              >
                <span
                  ref={progressRailRef}
                  className="hidden h-full w-full origin-top bg-[#E30A17] lg:block"
                />
              </div>

              <ol className="relative space-y-3">
                {steps.map((step, idx) => {
                  const isActive = activeStage === idx;
                  const photo = STAGE_PHOTOS[idx] || STAGE_PHOTOS[0];

                  return (
                    <li
                      key={step.h3}
                      className="proc-stage-row relative pl-12 sm:pl-14"
                    >
                      {/* Stage Node Marker */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 font-display text-xs font-extrabold transition-all duration-200 ${
                          isActive
                            ? "border-[#E30A17] bg-[#E30A17] text-white shadow-[0_8px_20px_-6px_rgba(227,10,23,0.55)]"
                            : "border-[#EAEAEA] bg-white text-[#525252]"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <button
                        type="button"
                        onClick={() => setActiveStage(idx)}
                        onFocus={() => setActiveStage(idx)}
                        aria-current={isActive ? "step" : undefined}
                        className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 sm:p-6 ${
                          isActive
                            ? "border-[#E30A17]/35 bg-white shadow-[0_14px_34px_-24px_rgba(23,23,23,0.22)]"
                            : "border-[#EAEAEA] bg-white/65 hover:border-[#171717]/20 hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
                              isActive ? "text-[#E30A17]" : "text-[#686868]"
                            }`}
                          >
                            Stage 0{idx + 1}
                          </span>
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E30A17]" />
                          )}
                        </div>

                        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#171717] sm:text-xl">
                          {step.h3}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                          {step.body}
                        </p>

                        {/* Compact inline photograph on mobile & tablet (< 1024px) */}
                        <div className="mt-4 overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#FAF6F4] lg:hidden">
                          <div className="relative aspect-[16/10] w-full">
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 40vw"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Right Column (Desktop >= 1024px): Sticky Synchronized Clinical Photograph */}
            <div className="hidden lg:col-span-6 lg:sticky lg:top-28 lg:block">
              <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_24px_56px_-36px_rgba(23,23,23,0.2)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF6F4]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePhoto.src}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0.25, scale: 1.02 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.25 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.32,
                        ease: EASE,
                      }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        fill
                        sizes="46vw"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Synchronized caption & stage indicator */}
                <div className="border-t border-[#EAEAEA] bg-white px-6 py-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                      Stage 0{activeStage + 1} of 0{steps.length}
                    </span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      {steps.map((s, idx) => (
                        <span
                          key={s.h3}
                          className={`h-1.5 rounded-full transition-all duration-200 ${
                            idx === activeStage
                              ? "w-6 bg-[#E30A17]"
                              : "w-1.5 bg-[#EAEAEA]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 font-display text-lg font-bold text-[#171717]">
                    {activeStep.h3}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#525252]">
                    {activeStep.body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H2: Who Is Suitable for a Hair Transplant in India? */}
      <section
        aria-labelledby="suitability-heading"
        className="border-b border-[#EAEAEA] bg-white py-14 md:py-20"
      >
        <div className="rc-container">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Eyebrow>Candidacy Assessment</Eyebrow>
              <h2
                id="suitability-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-4xl"
              >
                {suitability.h2}
              </h2>
              <span
                aria-hidden="true"
                className="mt-4 block h-[2.5px] w-14 rounded-full bg-[#E30A17]"
              />
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4] p-7 pl-8 sm:p-8 sm:pl-10 lg:col-span-7">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-[#E30A17]"
              />
              <p className="text-base leading-relaxed text-[#171717]/85 sm:text-[17px]">
                {suitability.body}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
