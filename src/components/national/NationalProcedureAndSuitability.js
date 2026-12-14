"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import { Eyebrow } from "@/components/motion/Reveal";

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
  const journeyRef = useRef(null);
  const flowPathRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const steps = howPerformed.steps;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Section header subtle entrance when motion is allowed
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headerEls = gsap.utils.toArray(".proc-intro-reveal");
        const ruleEl = sectionRef.current?.querySelector(".proc-intro-rule");

        const introTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        introTl.from(headerEls, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
        });

        if (ruleEl) {
          introTl.fromTo(
            ruleEl,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.75, ease: "power2.out" },
            0.15
          );
        }
      });

      // Desktop (>= 1024px) progressive connecting line & coordinated stage reveals
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (flowPathRef.current && journeyRef.current) {
            gsap.fromTo(
              flowPathRef.current,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: journeyRef.current,
                  start: "top 55%",
                  end: "bottom 55%",
                  scrub: true,
                  invalidateOnRefresh: true,
                  refreshPriority: -1,
                },
              }
            );
          }

          const stageEls = gsap.utils.toArray(".proc-stage-item");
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

            const copyParts = el.querySelectorAll(".proc-stage-copy");
            const photoWrap = el.querySelector(".proc-stage-photo");

            const stTl = gsap.timeline({
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                once: true,
                invalidateOnRefresh: true,
                refreshPriority: -1,
              },
            });

            stTl.from(copyParts, {
              opacity: 0,
              y: 20,
              duration: 0.55,
              stagger: 0.07,
              ease: "power2.out",
            });

            if (photoWrap) {
              stTl.from(
                photoWrap,
                {
                  opacity: 0,
                  y: 24,
                  scale: 0.98,
                  duration: 0.65,
                  ease: "power2.out",
                },
                0.08
              );
            }
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef}>
      {/* H2: How Is a Hair Transplant in India Performed? — Premium Light Editorial Journey */}
      <section
        id="procedure-steps"
        aria-labelledby="how-performed-heading"
        className="scroll-mt-24 relative overflow-hidden border-b border-[#EAEAEA] bg-white py-16 text-[#171717] md:py-28"
      >
        <div className="rc-container relative">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="proc-intro-reveal">
                <Eyebrow>Step-by-Step Clinical Process</Eyebrow>
              </div>
              <h2
                id="how-performed-heading"
                className="proc-intro-reveal mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-[#171717] sm:text-5xl lg:text-[54px]"
              >
                {howPerformed.h2}
              </h2>
              <span
                aria-hidden="true"
                className="proc-intro-rule mt-6 block h-[3px] w-20 origin-left rounded-full bg-[#E30A17]"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="proc-intro-reveal max-w-lg text-base leading-relaxed text-[#686868] sm:text-lg">
                Five connected stages—adapted to your individual scalp
                assessment, donor capacity, and clinician guidance.
              </p>
            </div>
          </div>

          <div ref={journeyRef} className="relative mt-16 lg:mt-24">
            {/* Desktop continuous vertical connecting line passing dead-center through stages 01–05 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-24 left-1/2 top-24 hidden w-[2px] -translate-x-1/2 bg-[#EAEAEA] lg:block"
            >
              <span
                ref={flowPathRef}
                className="block h-full w-full origin-top bg-[#E30A17]"
              />
            </div>

            {/* Mobile & tablet vertical connecting spine */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-4 top-6 w-px bg-[#EAEAEA] lg:hidden"
            />

            <ol className="relative space-y-12 pl-10 lg:space-y-24 lg:pl-0">
              {steps.map((step, idx) => {
                const isLeft = idx % 2 === 0;
                const isActive = activeStage === idx;
                const photo = STAGE_PHOTOS[idx] || STAGE_PHOTOS[0];

                return (
                  <li
                    key={step.h3}
                    className={`proc-stage-item relative grid grid-cols-1 items-center gap-6 pb-10 lg:grid-cols-12 lg:gap-10 lg:pb-0 ${
                      idx < steps.length - 1
                        ? "border-b border-[#EAEAEA] lg:border-b-0"
                        : ""
                    }`}
                  >
                    {/* Mobile dot marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-3 flex h-4 w-4 items-center justify-center rounded-full border-2 lg:hidden ${
                        isActive
                          ? "border-[#E30A17] bg-[#E30A17]"
                          : "border-[#E30A17] bg-white"
                      }`}
                    />

                    {/* Editorial copy column */}
                    <div
                      className={`lg:col-span-5 ${
                        isLeft
                          ? "lg:order-1 lg:text-right"
                          : "lg:order-3 lg:text-left"
                      }`}
                    >
                      <div
                        className={`proc-stage-copy flex items-center gap-4 ${
                          isLeft ? "lg:justify-end" : "lg:justify-start"
                        }`}
                      >
                        <span
                          className={`font-display text-4xl font-extrabold leading-none tracking-tight transition-colors duration-300 sm:text-5xl ${
                            isActive ? "text-[#E30A17]" : "text-[#171717]/20"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`h-px w-10 transition-colors duration-300 ${
                            isActive ? "bg-[#E30A17]" : "bg-[#EAEAEA]"
                          }`}
                        />
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#686868]">
                          Stage 0{idx + 1}
                        </span>
                      </div>

                      <h3 className="proc-stage-copy mt-4 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                        {step.h3}
                      </h3>
                      <p className="proc-stage-copy mt-3 text-base leading-relaxed text-[#686868]">
                        {step.body}
                      </p>
                    </div>

                    {/* Desktop center milestone badge */}
                    <div className="hidden lg:order-2 lg:col-span-2 lg:flex lg:justify-center">
                      <span
                        aria-hidden="true"
                        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-xs font-extrabold transition-all duration-300 ${
                          isActive
                            ? "scale-110 border-[#E30A17] bg-[#E30A17] text-white shadow-[0_10px_24px_-6px_rgba(227,10,23,0.55)]"
                            : "border-[#EAEAEA] bg-[#FFF8F5] text-[#171717]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Real clinical photograph frame */}
                    <div
                      className={`lg:col-span-5 ${
                        isLeft ? "lg:order-3" : "lg:order-1"
                      }`}
                    >
                      <div
                        className={`proc-stage-photo relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border bg-[#FFF8F5] shadow-[0_24px_50px_-32px_rgba(23,23,23,0.28)] transition-colors duration-300 ${
                          isActive
                            ? "border-[#E30A17]/50"
                            : "border-[#EAEAEA]"
                        }`}
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 38vw"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* H2: Who Is Suitable for a Hair Transplant in India? */}
      <section
        aria-labelledby="suitability-heading"
        className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24"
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
                className="mt-5 block h-[3px] w-16 rounded-full bg-[#E30A17]"
              />
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white p-7 pl-8 sm:p-9 sm:pl-10 lg:col-span-7">
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-[#E30A17]"
              />
              <p className="text-base leading-relaxed text-[#171717]/85 sm:text-lg">
                {suitability.body}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
