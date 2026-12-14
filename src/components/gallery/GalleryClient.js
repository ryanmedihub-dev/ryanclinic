"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  Phone,
  X,
} from "lucide-react";
import { SITE_CONTACT } from "@/data/homeData";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";
import BeforeAfterComparisonSlider from "@/components/national/BeforeAfterComparisonSlider";

// Patient images only. Verified same-patient beforeSrc / afterSrc pairs
// automatically activate the interactive Before/After comparison slider.
const PATIENT_GALLERY_ITEMS = Array.from({ length: 17 }, (_, i) => ({
  id: `patient-${i + 1}`,
  src: `/images/results/result-${i + 1}.jpg`,
  alt: `Ryan Clinic patient result portrait ${i + 1}`,
  label: `Patient ${String(i + 1).padStart(2, "0")}`,
  caption: "Individual patient portrait · Individual outcomes vary",
  beforeSrc: null,
  afterSrc: null,
}));

const GROWTH_TIMELINE = [
  {
    stage: "PHASE 01",
    period: "Days 1–10",
    title: "Initial Healing",
    body: "Temporary redness, tenderness, or small scabs settle gradually with clinician-guided scalp care.",
  },
  {
    stage: "PHASE 02",
    period: "Weeks 2–8",
    title: "Shedding Phase",
    body: "Transplanted hair shafts may shed temporarily while follicles remain beneath the scalp.",
  },
  {
    stage: "PHASE 03",
    period: "Months 3–4",
    title: "Early New Growth",
    body: "Fine new hairs begin to emerge gradually along the planned hairline and recipient areas.",
  },
  {
    stage: "PHASE 04",
    period: "Months 6–9",
    title: "Developing Density",
    body: "Visible coverage and hair calibre continue to improve as surviving follicles thicken.",
  },
  {
    stage: "PHASE 05",
    period: "Months 12–18",
    title: "Best Mature Results",
    body: "Full texture maturation and final density typically develop between 12 and 18 months. Outcomes vary by individual.",
  },
];

export default function GalleryClient() {
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);
  const closeBtnRef = useRef(null);

  const spotlight = PATIENT_GALLERY_ITEMS[spotlightIdx];

  useEffect(() => {
    if (!lightboxItem) return;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";
    function onKey(e) {
      if (e.key === "Escape") setLightboxItem(null);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxItem]);

  return (
    <>
      {/* 1. Before & After Spotlight Section */}
      <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
        <div className="rc-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <Eyebrow>Before &amp; After</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                Real Patient Transformations
              </h2>
              <RedLine delay={0.1} className="mt-5 w-16" />

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525252]">
                <p>
                  Explore real patient portraits and before-and-after
                  comparisons across FUE and Sapphire FUE hair restoration
                  plans. Click <strong>Expand</strong> on any patient image to
                  inspect it up close or use the before-and-after comparison
                  slider where verified pairs are attached.
                </p>
                <p>
                  Results develop phase by phase—early growth typically starts
                  around 3–4 months, with mature density developing between 12
                  and 18 months.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                >
                  Book Scalp Consultation
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-[#E30A17]" />
                  Call Now
                </a>
              </div>
            </div>

            {/* Spotlight Viewer */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#EAEAEA] bg-white p-4 shadow-[0_24px_60px_-38px_rgba(23,23,23,0.2)] sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2 px-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#B90812]">
                    Patient {String(spotlightIdx + 1).padStart(2, "0")} /{" "}
                    {String(PATIENT_GALLERY_ITEMS.length).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous patient"
                      onClick={() =>
                        setSpotlightIdx(
                          (p) =>
                            (p - 1 + PATIENT_GALLERY_ITEMS.length) %
                            PATIENT_GALLERY_ITEMS.length
                        )
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#EAEAEA] text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                    >
                      <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next patient"
                      onClick={() =>
                        setSpotlightIdx(
                          (p) => (p + 1) % PATIENT_GALLERY_ITEMS.length
                        )
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#EAEAEA] text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                    >
                      <ChevronRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {spotlight.beforeSrc && spotlight.afterSrc ? (
                  <BeforeAfterComparisonSlider
                    key={spotlight.id}
                    beforeSrc={spotlight.beforeSrc}
                    afterSrc={spotlight.afterSrc}
                  />
                ) : (
                  <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-2xl bg-[#171717]">
                    <Image
                      src={spotlight.src}
                      alt={spotlight.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-top"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxItem(spotlight)}
                      aria-label={`Expand ${spotlight.alt}`}
                      className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#171717] shadow-md transition-colors hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                      Expand
                    </button>
                  </div>
                )}

                <p className="mt-3 text-center text-xs text-[#686868]">
                  Individual patient portrait · Matched before-and-after cases
                  are reviewed with your clinician during consultation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Patient Images Grid (Strictly Patient Portraits Only) */}
      <section
        id="patient-gallery"
        className="scroll-mt-24 border-b border-[#EAEAEA] bg-white py-16 md:py-24"
      >
        <div className="rc-container">
          <div className="max-w-2xl">
            <Eyebrow>Patient Images</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
              Patient Results Gallery
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
              Select any patient photograph below to inspect it in full screen.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {PATIENT_GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`View ${item.alt}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#171717]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="flex items-center justify-between p-3.5">
                  <span className="text-sm font-bold text-[#171717]">
                    {item.label}
                  </span>
                  <span className="text-[11px] font-semibold text-[#E30A17]">
                    Expand
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Phase-Wise Time Taken for Best Results */}
      <section
        aria-labelledby="gallery-timeline-heading"
        className="relative overflow-hidden py-16 text-white md:py-24"
        style={{
          backgroundImage:
            "linear-gradient(125deg, #4B0710 0%, #720D18 38%, #B80E1C 76%, #E30A17 100%)",
        }}
      >
        <div className="rc-container relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white/95">
              Phase-Wise Growth Timeline
            </span>
            <h2
              id="gallery-timeline-heading"
              className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]"
            >
              Time Taken for Best Results — Phase by Phase
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Hair transplant results develop gradually across five key phases.
              Understanding each phase helps set realistic expectations from day
              one through full maturation.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {GROWTH_TIMELINE.map((item) => (
              <li
                key={item.stage}
                className="flex flex-col rounded-2xl border border-white/20 bg-white/[0.08] p-5 backdrop-blur-xs"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/75">
                  {item.stage}
                </span>
                <p className="mt-2 font-display text-xl font-extrabold text-white">
                  {item.period}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-white/90">
                  {item.title}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Accessible Expand / Before-After Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.alt}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#EAEAEA] px-4 py-3">
              <p className="text-sm font-bold text-[#171717]">
                {lightboxItem.label}
              </p>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close image viewer"
                onClick={() => setLightboxItem(null)}
                className="rounded-full p-1.5 text-[#171717] hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            {lightboxItem.beforeSrc && lightboxItem.afterSrc ? (
              <BeforeAfterComparisonSlider
                beforeSrc={lightboxItem.beforeSrc}
                afterSrc={lightboxItem.afterSrc}
              />
            ) : (
              <>
                <div className="relative aspect-square max-h-[65vh] w-full bg-[#171717]">
                  <Image
                    src={lightboxItem.src}
                    alt={lightboxItem.alt}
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
              <span>{lightboxItem.caption}</span>
              <Link
                href="/contact-us"
                className="shrink-0 font-semibold text-[#E30A17] hover:underline"
              >
                Book Consultation →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
