"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  X,
} from "lucide-react";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import { Reveal, Eyebrow, RedLine } from "@/components/motion/Reveal";
import BeforeAfterComparisonSlider from "@/components/national/BeforeAfterComparisonSlider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Standalone patient portraits only. Verified same-patient before/after pairs
// can be attached via beforeSrc/afterSrc once clinically documented and consented.
const PATIENT_PORTRAITS = Array.from({ length: 17 }, (_, i) => ({
  id: i + 1,
  src: `/images/results/result-${i + 1}.jpg`,
  alt: `Ryan Clinic individual patient portrait ${i + 1}`,
  beforeSrc: null,
  beforeAlt: null,
  afterSrc: null,
  afterAlt: null,
}));

const TIMELINE_STAGES = [
  { stage: "Weeks 1–2", label: "Initial healing & scalp care" },
  { stage: "Weeks 2–8", label: "Transplanted shaft shedding may occur" },
  { stage: "Months 3–6", label: "Early growth may develop" },
  { stage: "Months 6–12", label: "Coverage can improve" },
  { stage: "Months 12–18", label: "Results continue to mature" },
];

export default function NationalResultsAndRecovery() {
  const { results, recovery } = NATIONAL_SECTIONS;
  const [selected, setSelected] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const resultsSectionRef = useRef(null);
  const activePortraitRef = useRef(null);
  const closeBtnRef = useRef(null);

  const total = PATIENT_PORTRAITS.length;
  const active = PATIENT_PORTRAITS[selected];
  const progressPct = ((selected + 1) / total) * 100;

  // Note: Avoid GSAP ScrollTrigger .from(..., { opacity: 0 }) on .res-thumb-item
  // because pinned ScrollTrigger sections above #patient-results can shift trigger
  // positions and leave thumbnails stuck at opacity: 0 after hydration.

  // Subtle GSAP transition when active portrait changes (no layout shift)
  useGSAP(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      if (!activePortraitRef.current) return;
      gsap.fromTo(
        activePortraitRef.current,
        { opacity: 0.35, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
      );
    },
    { dependencies: [selected], scope: resultsSectionRef }
  );

  // Lightbox keyboard & focus management
  useEffect(() => {
    if (!lightboxOpen) return;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";
    function onKey(e) {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        return;
      }
      // Do not hijack arrow keys when the comparison slider handle has focus
      if (e.target?.getAttribute?.("role") === "slider") return;
      if (e.key === "ArrowRight") setSelected((p) => (p + 1) % total);
      if (e.key === "ArrowLeft") setSelected((p) => (p - 1 + total) % total);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, total]);

  return (
    <>
      {/* H2: Hair Transplant in India: Before and After Results — Editorial Light Showcase */}
      <section
        ref={resultsSectionRef}
        id="patient-results"
        aria-labelledby="results-india-heading"
        className="scroll-mt-24 border-b border-[#EAEAEA] bg-white py-16 md:py-28"
      >
        <div className="rc-container">
          {/* 1. Strong Editorial Intro */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="res-intro-reveal">
                <Eyebrow>Patient Cases</Eyebrow>
              </div>
              <h2
                id="results-india-heading"
                className="res-intro-reveal mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[#171717] sm:text-5xl lg:text-[54px]"
              >
                {results.h2}
              </h2>
              <span
                aria-hidden="true"
                className="res-intro-reveal mt-6 block h-[3px] w-20 rounded-full bg-[#E30A17]"
              />
            </div>

            <div className="res-intro-reveal lg:col-span-5">
              <p className="text-base leading-relaxed text-[#686868]">
                {results.body}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href={results.cta.href}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E30A17] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(227,10,23,0.65)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
                >
                  {results.cta.label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <span className="text-xs font-medium text-[#686868]">
                  Individual outcomes vary.
                </span>
              </div>
            </div>
          </div>

          {/* 2 & 4. Asymmetric Featured Portrait + Case-Information Panel */}
          <div className="res-stage-reveal mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Large Dominant Featured Portrait */}
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-[#171717] shadow-[0_32px_70px_-42px_rgba(23,23,23,0.4)] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
              <div
                ref={activePortraitRef}
                className="relative h-full w-full"
              >
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover object-top"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171717]/75 via-[#171717]/20 to-transparent"
              />

              <span className="absolute bottom-5 left-5 rounded-full bg-[#171717]/80 px-3.5 py-1.5 font-display text-xs font-bold tracking-wider text-white backdrop-blur-xs">
                {String(selected + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Expand ${active.alt}`}
                className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#171717] shadow-md transition-colors hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
              >
                <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                Expand
              </button>
            </div>

            {/* Clean Case-Information Panel (verified info only — no fabricated metadata) */}
            <div className="flex flex-col justify-between rounded-[28px] border border-[#EAEAEA] bg-[#FFF8F5] p-7 sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
                    Portrait {String(selected + 1).padStart(2, "0")} of{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-[#EAEAEA] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#686868]">
                    Individual Portrait
                  </span>
                </div>

                {/* Restrained red progress bar */}
                <div
                  aria-hidden="true"
                  className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[#EAEAEA]"
                >
                  <div
                    className="h-full rounded-full bg-[#E30A17] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                  Individual Patient Portrait
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#686868] sm:text-base">
                  Standalone patient portrait shown for visual reference only—not
                  a matched before-and-after pair. Ask your clinician to review
                  documented cases with comparable hair-loss patterns, donor
                  density, follow-up duration, and technique during consultation.
                </p>

                <dl className="mt-6 divide-y divide-[#EAEAEA] border-y border-[#EAEAEA] text-xs sm:text-sm">
                  <div className="flex items-center justify-between py-3">
                    <dt className="font-bold uppercase tracking-[0.14em] text-[#686868]">
                      Asset Type
                    </dt>
                    <dd className="font-semibold text-[#171717]">
                      Individual portrait
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="font-bold uppercase tracking-[0.14em] text-[#686868]">
                      Case Details
                    </dt>
                    <dd className="font-semibold text-[#171717]">
                      Reviewed at consultation
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="font-bold uppercase tracking-[0.14em] text-[#686868]">
                      Outcomes
                    </dt>
                    <dd className="font-semibold text-[#171717]">
                      Vary by individual
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#EAEAEA] pt-6">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Previous patient portrait"
                    onClick={() => setSelected((p) => (p - 1 + total) % total)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next patient portrait"
                    onClick={() => setSelected((p) => (p + 1) % total)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    <ChevronRight aria-hidden="true" className="h-5 w-5" />
                  </button>
                </div>

                <Link
                  href={results.cta.href}
                  className="inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-[#E30A17] transition-colors hover:text-[#B90812] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  {results.cta.label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3. Responsive Interactive Thumbnail Gallery */}
          <div
            role="group"
            aria-label="Select patient portrait"
            className="no-scrollbar mt-6 flex snap-x gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-9 lg:overflow-visible lg:pb-0"
          >
            {PATIENT_PORTRAITS.map((item, idx) => {
              const isSelected = idx === selected;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(idx)}
                  aria-label={`Select ${item.alt}`}
                  aria-pressed={isSelected}
                  className={`res-thumb-item relative h-20 w-20 shrink-0 snap-start overflow-hidden rounded-2xl border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 lg:h-auto lg:w-auto lg:aspect-square ${
                    isSelected
                      ? "border-[#E30A17] shadow-md ring-2 ring-[#E30A17]/20"
                      : "border-[#EAEAEA] opacity-75 hover:border-[#171717]/30 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 80px, 140px"
                    className="object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Accessible Fullscreen Lightbox */}
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Patient portrait ${selected + 1} of ${total}`}
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#EAEAEA] px-4 py-3">
                <p className="text-sm font-bold text-[#171717]">
                  {active.alt} ({selected + 1} / {total})
                </p>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close image viewer"
                  onClick={() => setLightboxOpen(false)}
                  className="rounded-full p-1.5 text-[#171717] hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
              {active.beforeSrc && active.afterSrc ? (
                <BeforeAfterComparisonSlider
                  key={active.id}
                  beforeSrc={active.beforeSrc}
                  beforeAlt={active.beforeAlt || `Before — ${active.alt}`}
                  afterSrc={active.afterSrc}
                  afterAlt={active.afterAlt || `After — ${active.alt}`}
                />
              ) : (
                <>
                  <div className="relative aspect-square max-h-[65vh] w-full bg-[#171717]">
                    <Image
                      src={active.src}
                      alt={active.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 672px"
                      className="object-contain"
                    />
                  </div>
                  <div
                    role="status"
                    className="flex items-center gap-2 border-t border-[#EAEAEA] bg-white px-4 py-2.5 text-xs text-[#525252]"
                  >
                    <Info
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#E30A17]"
                    />
                    <span>
                      Before-and-after comparison unavailable for this case
                    </span>
                  </div>
                </>
              )}
              <div className="flex items-center justify-between bg-[#FFF8F5] px-4 py-3 text-xs text-[#686868]">
                <span>Individual portrait · Individual outcomes vary.</span>
                <Link
                  href={results.cta.href}
                  className="font-semibold text-[#E30A17] hover:underline"
                >
                  {results.cta.label} →
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* H2: Recovery After Hair Transplant in India + H3: Your hair growth timeline */}
      <section
        aria-labelledby="recovery-india-heading"
        className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-28"
      >
        <div className="rc-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Post-Procedure Expectations</Eyebrow>
              <h2
                id="recovery-india-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]"
              >
                {recovery.h2}
              </h2>
              <RedLine delay={0.15} className="mt-5 w-16" />
              <p className="mt-5 text-base leading-relaxed text-[#686868]">
                {recovery.body}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-[#171717] sm:text-2xl">
                {recovery.timelineH3}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#686868]">
                {recovery.timelineBody}
              </p>

              <div className="relative mt-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 right-4 top-4 hidden h-0.5 bg-gradient-to-r from-[#E30A17] via-[#171717]/20 to-[#E30A17] sm:block"
                />
                <ol className="grid grid-cols-1 gap-4 sm:grid-cols-5">
                  {TIMELINE_STAGES.map((item, idx) => (
                    <li
                      key={item.stage}
                      className="relative flex flex-col pt-0 sm:pt-9"
                    >
                      <span
                        aria-hidden="true"
                        className="mb-2 hidden h-3 w-3 rounded-full border-2 border-[#E30A17] bg-white sm:absolute sm:left-3 sm:top-[11px] sm:block"
                      />
                      <div className="flex-1 rounded-2xl border border-[#EAEAEA] bg-white p-4">
                        <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#E30A17]">
                          0{idx + 1} · {item.stage}
                        </span>
                        <p className="mt-2 text-xs font-medium leading-snug text-[#171717]">
                          {item.label}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
