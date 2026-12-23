"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { JOURNEY_CONTENT } from "@/data/journeyData";
import { Reveal, Eyebrow, RedLine } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

// Curated 3-stage editorial progression drawn verbatim from journeyData.js
// paired with verified local clinic photography.
const PREVIEW_STAGES = [
  {
    index: 0,
    image: "/images/clinic/service-2.jpg",
    imageAlt:
      "Clinician marking hairline proportions with a patient during initial assessment",
  },
  {
    index: 3,
    image: "/images/clinic/turkey-1.jpeg",
    imageAlt:
      "Sterile clinical care during follicular graft implantation",
  },
  {
    index: 5,
    image: "/images/clinic/team-gallery.jpg",
    imageAlt:
      "Ryan Clinic clinical team supporting recovery and longer-term follow-up",
  },
];

export default function HairRestorationJourneyTeaser() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef(null);
  const railFillRef = useRef(null);

  const stages = PREVIEW_STAGES.map((cfg) => ({
    ...JOURNEY_CONTENT.stages[cfg.index],
    image: cfg.image,
    imageAlt: cfg.imageAlt,
  })).filter((s) => Boolean(s?.id));

  const current = stages[activeIdx] || stages[0];
  const progressPct = ((activeIdx + 1) / stages.length) * 100;

  // GSAP vertical timeline progress indicator (no scroll-pinning; honors reduced motion)
  useGSAP(
    () => {
      if (!railFillRef.current) return;
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.to(railFillRef.current, {
        height: `${progressPct}%`,
        duration: reduced ? 0 : 0.45,
        ease: "power2.out",
      });
    },
    { scope: sectionRef, dependencies: [activeIdx] }
  );

  if (!current) return null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="journey-teaser-heading"
      className="border-b border-[#EAEAEA] bg-[#FAF5F3] py-16 md:py-24"
    >
      <div className="rc-container">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>6-Stage Patient Guide</Eyebrow>
            <h2
              id="journey-teaser-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[44px]"
            >
              Explore the Six-Stage Hair Restoration Journey
            </h2>
            <RedLine delay={0.12} className="mt-5 w-16" />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#525252] sm:text-[17px]">
              Walk through our educational six-stage guide—from initial hairline
              assessment and sterile preparation to follicular extraction,
              implantation, recovery, and longer-term growth expectations.
            </p>
          </Reveal>
        </div>

        {/* Large-Image Chronological Editorial Split */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Large Stage Photograph */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-[#171717] shadow-[0_28px_70px_-46px_rgba(23,23,23,0.4)]">
              <div className="relative aspect-[4/3.4] w-full overflow-hidden sm:aspect-[4/3.6]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.38, ease: EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={current.image}
                      alt={current.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                />

                <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF6B73]">
                      Stage {current.number} of 06
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                      {current.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Connected Vertical Timeline & Interactive Milestones */}
          <div className="lg:col-span-6">
            <div className="relative pl-6 sm:pl-8">
              {/* Vertical track + GSAP progress fill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-1.5 top-4 w-0.5 rounded-full bg-[#EAEAEA]"
              >
                <span
                  ref={railFillRef}
                  className="block w-full rounded-full bg-[#E30A17]"
                  style={{ height: `${progressPct}%` }}
                />
              </div>

              <ol className="space-y-4">
                {stages.map((stage, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <li key={stage.id}>
                      <button
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-pressed={isActive}
                        className={`group w-full rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                          isActive
                            ? "border-[#E30A17]/35 bg-[#FFF8F5] shadow-xs"
                            : "border-[#EAEAEA] bg-white hover:border-[#171717]/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`font-display text-xs font-extrabold uppercase tracking-[0.2em] ${
                              isActive ? "text-[#E30A17]" : "text-[#686868]"
                            }`}
                          >
                            Stage {stage.number}
                          </span>
                          <span className="text-[11px] font-semibold text-[#686868]">
                            {stage.phase}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-extrabold text-[#171717] sm:text-xl">
                          {stage.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
                          {stage.summary}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/hair-restoration-journey"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(227,10,23,0.65)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
              >
                <span>Explore the Hair Restoration Journey</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <span className="text-xs font-medium text-[#686868]">
                Individual plans depend on medical assessment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
