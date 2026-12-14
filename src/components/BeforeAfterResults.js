"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";
import { RESULTS_DATA, SITE_CONTACT } from "@/data/homeData";
import { Reveal, Eyebrow, RedLine } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

export default function BeforeAfterResults() {
  const [selected, setSelected] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeBtnRef = useRef(null);
  const total = RESULTS_DATA.items.length;
  const active = RESULTS_DATA.items[selected];

  useEffect(() => {
    if (!lightboxOpen) return;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";
    function onKey(e) {
      if (e.key === "Escape") setLightboxOpen(false);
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
    <section
      id="before-after-results"
      aria-labelledby="results-heading"
      className="scroll-mt-24 bg-[#FFF8F5] py-20 md:py-28 border-b border-[#EAEAEA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <Eyebrow>Documented Patient Outcomes</Eyebrow>
            <h2
              id="results-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl lg:text-5xl"
            >
              {RESULTS_DATA.heading}
            </h2>
            <RedLine delay={0.15} className="mt-4 w-16" />
            <p className="mt-4 text-sm leading-relaxed text-[#686868] sm:text-base">
              {RESULTS_DATA.disclaimer}
            </p>
          </Reveal>

          <Link
            href={RESULTS_DATA.galleryHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E30A17] bg-white px-6 py-3 text-sm font-semibold text-[#E30A17] transition-colors hover:bg-[#E30A17] hover:text-white"
          >
            {RESULTS_DATA.galleryLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Large Interactive Featured Result Stage */}
        <div className="mt-10 grid grid-cols-1 gap-6 overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-white p-4 shadow-sm sm:p-6 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[4/4.2] overflow-hidden rounded-2xl bg-[#171717] lg:col-span-6 lg:aspect-[16/12]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE } }}
                exit={{ opacity: 0 }}
                className="relative h-full w-full"
              >
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>

            {active.featured && active.grafts && (
              <span className="absolute left-4 top-4 rounded-full bg-[#E30A17] px-3.5 py-1 text-xs font-bold text-white shadow-md">
                {active.grafts}
              </span>
            )}

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Expand ${active.alt} in full screen`}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-bold text-[#171717] shadow-md transition-colors hover:bg-[#E30A17] hover:text-white"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Expand
            </button>
          </div>

          <div className="flex flex-col justify-between p-2 sm:p-4 lg:col-span-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                Case #{active.id} of {total}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-[#171717] sm:text-3xl">
                {active.alt}
                {active.grafts ? ` — ${active.grafts}` : ""}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#686868]">
                Individual patient portrait documented at Ryan Clinic. Select any
                case below to inspect all {total} verified patient portraits, or
                open full-screen view.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous patient result"
                  onClick={() => setSelected((p) => (p - 1 + total) % total)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EAEAEA] text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next patient result"
                  onClick={() => setSelected((p) => (p + 1) % total)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EAEAEA] text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <span className="ml-2 text-xs font-semibold text-[#686868]">
                  {selected + 1} / {total}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-[#EAEAEA] pt-6 sm:flex-row">
              <a
                href={RESULTS_DATA.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B90812]"
              >
                {RESULTS_DATA.whatsappLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
              >
                <Phone className="h-4 w-4 text-[#E30A17]" />
                {RESULTS_DATA.callLabel}
              </a>
            </div>
          </div>
        </div>

        {/* All 17 Verified Portraits — Interactive Filmstrip / Grid */}
        <div className="mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-9">
          {RESULTS_DATA.items.map((item, idx) => {
            const isSelected = idx === selected;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(idx)}
                aria-label={`Select ${item.alt}${item.grafts ? ` — ${item.grafts}` : ""}`}
                aria-pressed={isSelected}
                className={`group relative aspect-square overflow-hidden rounded-xl border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                  isSelected
                    ? "border-[#E30A17] ring-2 ring-[#E30A17]/25"
                    : "border-transparent opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 33vw, 120px"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                {item.grafts && (
                  <span className="absolute bottom-1 left-1 rounded bg-[#E30A17] px-1.5 py-0.5 text-[9px] font-bold text-white">
                    {item.grafts.replace(" Grafts", "")}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs text-[#686868]">
          Individual results vary based on donor-area density, hair
          characteristics, graft count, and healing.
        </p>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Patient result ${selected + 1} of ${total}`}
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#EAEAEA] px-4 py-3">
                <div>
                  <p className="text-sm font-bold text-[#171717]">
                    {active.alt}
                    {active.grafts ? ` · ${active.grafts}` : ""}
                  </p>
                  <p className="text-xs text-[#686868]">
                    Result {selected + 1} of {total} — Real Ryan Clinic Patient
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  aria-label="Close image viewer"
                  onClick={() => setLightboxOpen(false)}
                  className="rounded-full p-1.5 text-[#171717] hover:bg-[#FFF8F5]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative aspect-square max-h-[65vh] w-full bg-[#171717]">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-contain"
                />
                <button
                  type="button"
                  aria-label="Previous patient result"
                  onClick={() => setSelected((p) => (p - 1 + total) % total)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171717] shadow-md hover:bg-[#E30A17] hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next patient result"
                  onClick={() => setSelected((p) => (p + 1) % total)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171717] shadow-md hover:bg-[#E30A17] hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="flex items-center justify-between bg-[#FFF8F5] px-4 py-3 text-xs text-[#686868]">
                <span>Outcomes vary by individual.</span>
                <Link href={RESULTS_DATA.galleryHref} className="font-semibold text-[#E30A17] hover:underline">
                  {RESULTS_DATA.galleryLabel} →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
