"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, Phone } from "lucide-react";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import {
  PATIENT_GALLERY_ITEMS,
  isApprovedBeforeAfterCase,
} from "@/data/patientGalleryData";
import { SITE_CONTACT } from "@/data/siteConfig";
import { openConsultationPopup } from "@/lib/whatsappConsultation";
import { Reveal, Eyebrow, RedLine } from "@/components/motion/Reveal";

const PatientLightboxModal = dynamic(
  () => import("@/components/shared/PatientLightboxModal"),
  { ssr: false }
);

const TIMELINE_STAGES = [
  { stage: "Weeks 1–2", label: "Initial healing & scalp care" },
  { stage: "Weeks 2–8", label: "Transplanted shaft shedding may occur" },
  { stage: "Months 3–6", label: "Early growth may develop" },
  { stage: "Months 6–12", label: "Coverage can improve" },
  { stage: "Months 12–18", label: "Results continue to mature" },
];

/**
 * Desktop 17-portrait organic staggered/overlapping mosaic layout
 * matching the original Ryan Clinic reference composition.
 * Coordinates are percentages inside a responsive 16:7.4 canvas.
 */
const MOSAIC_LAYOUT = [
  // Far left
  { left: "1%", top: "30%", width: "10.5%", height: "49%", z: 10 },
  // Left-mid upper & lower
  { left: "9.5%", top: "20%", width: "13%", height: "39%", z: 12 },
  { left: "9.5%", top: "59%", width: "15%", height: "30%", z: 11 },
  // Inner-left tall & small under
  { left: "21%", top: "0%", width: "9%", height: "49%", z: 14 },
  { left: "21.5%", top: "49.5%", width: "8%", height: "29%", z: 12 },
  // Upper-mid-left
  { left: "29.5%", top: "10%", width: "9%", height: "33%", z: 11 },
  // Upper-center-left
  { left: "37.5%", top: "0%", width: "13%", height: "42%", z: 13 },
  // Upper-center-right
  { left: "50%", top: "8%", width: "9.5%", height: "32%", z: 11 },
  // Upper-right wide
  { left: "58.5%", top: "0%", width: "16.5%", height: "41%", z: 13 },
  // Center-left large featured
  { left: "29.5%", top: "40%", width: "24%", height: "31%", z: 16 },
  // Center-right large featured
  { left: "53.5%", top: "39%", width: "21.5%", height: "32%", z: 16 },
  // Bottom-left
  { left: "25.5%", top: "69%", width: "9%", height: "29%", z: 18 },
  // Bottom-mid-left wide
  { left: "33.5%", top: "69%", width: "16%", height: "29%", z: 19 },
  // Bottom-mid-right
  { left: "50%", top: "69%", width: "12%", height: "22%", z: 17 },
  // Bottom-right-center
  { left: "58%", top: "79%", width: "14%", height: "20%", z: 20 },
  // Far-right upper & mid & bottom
  { left: "74.5%", top: "20%", width: "13%", height: "25%", z: 12 },
  { left: "74.5%", top: "45%", width: "16.5%", height: "44%", z: 15 },
];

export default function NationalResultsAndRecovery({
  b07Heading = null,
  b07Disclaimer = null,
}) {
  const { results, recovery } = NATIONAL_SECTIONS;
  const [selected, setSelected] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = PATIENT_GALLERY_ITEMS.length;
  const active = PATIENT_GALLERY_ITEMS[selected] || PATIENT_GALLERY_ITEMS[0];

  function handleOpenCase(idx) {
    setSelected(idx);
    setLightboxOpen(true);
  }

  return (
    <>
      {/* Original Reference: Centered Header -> Compact One-Screen 17-Portrait Mosaic -> Centered CTAs */}
      <section
        id="patient-results"
        aria-labelledby="results-india-heading"
        className="scroll-mt-24 border-b border-[#EAEAEA] bg-[#FFF8F5] py-10 md:py-12 lg:py-14"
      >
        <div className="mx-auto w-full max-w-[1460px] px-4 sm:px-6 lg:px-8">
          {/* Centered Heading & Description + Inline Full Gallery Link */}
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
              {PATIENT_GALLERY_ITEMS.some(isApprovedBeforeAfterCase)
                ? "Documented Patient Cases"
                : "Gallery · Illustrative Portraits"}
            </p>
            <h2
              id="results-india-heading"
              className="mt-2 font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-3xl lg:text-[36px]"
            >
              {b07Heading || results.h2}
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[#525252] sm:text-sm">
              {results.body}{" "}
              <Link
                href={results.galleryCta?.href || "/gallery"}
                className="font-bold text-[#E30A17] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                {results.galleryCta?.label || "View Gallery"}
              </Link>
              {" · "}
              <Link
                href={results.cta.href}
                className="font-bold text-[#171717] underline-offset-4 hover:text-[#E30A17] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                {results.cta.label}
              </Link>
            </p>
            {b07Disclaimer && b07Disclaimer !== results.body && (
              <p className="mt-2 text-xs leading-relaxed text-[#525252] sm:text-sm">
                {b07Disclaimer}
              </p>
            )}
          </Reveal>

          {/* Desktop Staggered / Overlapping 17-Portrait Mosaic (>= 1024px) — Wider, Same Compact Height */}
          <div
            aria-label="Ryan Clinic patient gallery portrait mosaic"
            className="relative mx-auto mt-6 hidden h-[400px] w-full max-w-[1420px] xl:h-[420px] lg:block"
          >
            {PATIENT_GALLERY_ITEMS.map((item, idx) => {
              const pos = MOSAIC_LAYOUT[idx];
              if (!pos) return null;
              const isHovered = hoveredIdx === idx;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  onClick={() => handleOpenCase(idx)}
                  aria-label={`Inspect ${item.alt}`}
                  style={{
                    left: pos.left,
                    top: pos.top,
                    width: pos.width,
                    height: pos.height,
                    zIndex: isHovered ? 40 : pos.z,
                  }}
                  className={`group absolute overflow-hidden rounded-lg border-2 bg-[#EAEAEA] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] motion-reduce:transition-none ${
                    isHovered
                      ? "scale-[1.12] border-[#E30A17] shadow-[0_24px_48px_-14px_rgba(23,23,23,0.45)]"
                      : "border-white shadow-[0_10px_28px_-12px_rgba(23,23,23,0.28)]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1280px) 20vw, 260px"
                    className="object-cover object-top"
                  />
                  <span
                    className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-2.5 pb-2 pt-6 text-[10px] font-bold text-white transition-opacity duration-200 ${
                      isHovered ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <span>{item.label}</span>
                    <Maximize2 aria-hidden="true" className="h-3 w-3 shrink-0" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile & Tablet Clean Responsive Portrait Grid (< 1024px) */}
          <div className="mt-8 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:hidden">
            {PATIENT_GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenCase(idx)}
                aria-label={`Inspect ${item.alt}`}
                className="group relative aspect-square overflow-hidden rounded-xl border-2 border-white bg-[#EAEAEA] shadow-sm transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 33vw, 140px"
                  className="object-cover object-top"
                />
              </button>
            ))}
          </div>

          {/* Centered Bottom Action Buttons (Matching Reference) */}
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openConsultationPopup()}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E30A17] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(227,10,23,0.65)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 sm:w-auto"
            >
              <span>Book a Consultation</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </button>
            <a
              href={SITE_CONTACT.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#171717]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#171717] shadow-xs transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] sm:w-auto"
            >
              <Phone aria-hidden="true" className="h-4 w-4 text-[#E30A17]" />
              <span>Call {SITE_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Shared Fullscreen Lightbox (Loaded on demand when opened) */}
        {lightboxOpen && (
          <PatientLightboxModal
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            item={active}
            title={`${active.alt} (${selected + 1} / ${total})`}
            ariaLabel={`Gallery portrait ${selected + 1} of ${total}`}
            footerNote="Illustrative portrait · Not a verified before-and-after record. Individual outcomes vary."
            ctaLabel={results.cta.label}
            ctaHref={results.cta.href}
            onPrev={() => setSelected((p) => (p - 1 + total) % total)}
            onNext={() => setSelected((p) => (p + 1) % total)}
          />
        )}
      </section>

      {/* H2: Recovery After Hair Transplant in India + H3: Your hair growth timeline */}
      <section
        aria-labelledby="recovery-india-heading"
        className="border-b border-[#EAEAEA] bg-white py-14 md:py-20"
      >
        <div className="mx-auto w-full max-w-[1460px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Post-Procedure Expectations</Eyebrow>
              <h2
                id="recovery-india-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-4xl"
              >
                {recovery.h2}
              </h2>
              <RedLine delay={0.12} className="mt-4 w-14" />
              <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                {recovery.body}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-[#171717] sm:text-2xl">
                {recovery.timelineH3}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                {recovery.timelineBody}
              </p>

              <div className="relative mt-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 right-4 top-4 hidden h-0.5 bg-gradient-to-r from-[#E30A17] via-[#171717]/15 to-[#E30A17] sm:block"
                />
                <ol className="grid grid-cols-1 gap-3.5 sm:grid-cols-5">
                  {TIMELINE_STAGES.map((item, idx) => (
                    <li
                      key={item.stage}
                      className="relative flex flex-col pt-0 sm:pt-8"
                    >
                      <span
                        aria-hidden="true"
                        className="mb-2 hidden h-3 w-3 rounded-full border-2 border-[#E30A17] bg-white sm:absolute sm:left-3 sm:top-[11px] sm:block"
                      />
                      <div className="flex-1 rounded-xl border border-[#EAEAEA] bg-[#FAF6F4] p-3.5">
                        <span className="font-display text-[11px] font-extrabold uppercase tracking-wider text-[#E30A17]">
                          0{idx + 1} · {item.stage}
                        </span>
                        <p className="mt-1.5 text-xs font-medium leading-snug text-[#171717]">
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
