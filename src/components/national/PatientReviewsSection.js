"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/homeData";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

/**
 * Reusable Editorial Patient Reviews & Stories section.
 * Uses only existing verified entries in TESTIMONIALS_DATA (no invented names/quotes).
 * Supports keyboard controls and touch swipe on mobile.
 */
export default function PatientReviewsSection() {
  const { eyebrow, heading, headingAccent, description, googleReviews, celebrities } =
    TESTIMONIALS_DATA;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef(null);
  const portraitStripRef = useRef(null);

  const total = googleReviews.length;
  const activeReview = googleReviews[activeIdx] || googleReviews[0];

  // Auto-advance patient reviews every 4.5s (pauses on hover/focus or reduced motion)
  useEffect(() => {
    if (total <= 1 || isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [total, isPaused, prefersReducedMotion]);

  function scrollPortraits(direction) {
    portraitStripRef.current?.scrollBy({
      left: direction * 300,
      behavior: "smooth",
    });
  }

  function handlePrev() {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setActiveIdx((prev) => (prev + 1) % total);
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  }

  function handleTouchStart(e) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  }

  return (
    <section
      id="patient-reviews"
      aria-labelledby="patient-reviews-heading"
      className="scroll-mt-24 border-b border-[#EAEAEA] bg-white py-16 md:py-24"
    >
      <div className="rc-container">
        {/* Top Editorial Header Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              id="patient-reviews-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[44px]"
            >
              {heading}{" "}
              <span className="text-[#E30A17]">{headingAccent}</span>
            </h2>
            <RedLine delay={0.12} className="mt-5 w-16" />
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#525252] sm:text-base">
              {description}
            </p>
          </div>
        </div>

        {/* Prominent Featured Testimonial Stage — Full-Width Auto-Advancing */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Patient reviews"
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="mt-10 overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#FAF6F4] shadow-[0_20px_50px_-36px_rgba(23,23,23,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
        >
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17]"
          />
          <div className="p-7 sm:p-10 lg:p-12">
            <div>
              <div className="flex items-center justify-between gap-4">
                <Quote
                  aria-hidden="true"
                  className="h-9 w-9 text-[#E30A17]/30"
                />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#525252]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                  />
                  {activeReview.rating > 0 ? "Patient Experience" : "Experience & Disclosure"}
                </span>
              </div>

              <div className="mt-5 min-h-[130px] sm:min-h-[115px]">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={activeReview.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  >
                    <p className="max-w-4xl font-display text-lg font-semibold leading-relaxed text-[#171717] sm:text-2xl sm:leading-snug">
                      &ldquo;{activeReview.review}&rdquo;
                    </p>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAEAEA] pt-5">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171717] font-display text-sm font-extrabold text-white">
                    {activeReview.initials}
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-[#171717]">
                      {activeReview.name}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      {activeReview.rating > 0 && (
                        <span
                          className="flex items-center gap-0.5 text-[#D4A937]"
                          aria-label={`${activeReview.rating} out of 5 stars`}
                        >
                          {Array.from({ length: activeReview.rating }).map((_, i) => (
                            <Star
                              key={i}
                              aria-hidden="true"
                              className="h-3.5 w-3.5 fill-current"
                            />
                          ))}
                        </span>
                      )}
                      {activeReview.date && (
                        <span className="text-xs text-[#686868]">
                          {activeReview.rating > 0 ? `· ${activeReview.date}` : activeReview.date}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Accessible Carousel Dots + Prev/Next Controls */}
                <div className="flex items-center gap-4">
                  <div
                    role="tablist"
                    aria-label="Select patient review"
                    className="hidden items-center gap-1.5 sm:flex"
                  >
                    {googleReviews.map((rev, idx) => {
                      const isActive = idx === activeIdx;
                      return (
                        <button
                          key={rev.name}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Show review ${idx + 1} of ${total}`}
                          onClick={() => setActiveIdx(idx)}
                          className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                            isActive
                              ? "w-7 bg-[#E30A17]"
                              : "w-2 bg-[#171717]/20 hover:bg-[#171717]/40"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span className="font-display text-xs font-extrabold tracking-[0.18em] text-[#686868]">
                    {String(activeIdx + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous patient review"
                      onClick={handlePrev}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                    >
                      <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next patient review"
                      onClick={handleNext}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                    >
                      <ChevronRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Approved Portrait Strip — Larger Framed Cards */}
        {celebrities && celebrities.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                  Featured Clinic Visitors
                </p>
                <p className="mt-1 text-xs text-[#686868]">
                  Public figures who have visited Ryan Clinic. A visit does not establish that someone underwent treatment or achieved a particular result.
                </p>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  aria-label="Scroll featured portraits left"
                  onClick={() => scrollPortraits(-1)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EAEAEA] bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll featured portraits right"
                  onClick={() => scrollPortraits(1)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EAEAEA] bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={portraitStripRef}
              className="no-scrollbar mt-5 flex snap-x gap-4 overflow-x-auto pb-2"
            >
              {celebrities.map((person) => (
                <figure
                  key={person.name}
                  className="group w-[200px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_14px_34px_-26px_rgba(23,23,23,0.22)] transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.3)] sm:w-[225px] lg:w-[244px]"
                >
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#FAF6F4]">
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="(max-width: 640px) 200px, (max-width: 1024px) 225px, 244px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <figcaption className="border-t border-[#EAEAEA] bg-[#FAF6F4]/60 px-3.5 py-3 text-center text-xs font-bold leading-snug text-[#171717]">
                    {person.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
