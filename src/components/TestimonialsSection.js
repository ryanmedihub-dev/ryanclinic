"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { TESTIMONIALS_DATA, SITE_CONTACT } from "@/data/homeData";
import { EASE } from "@/lib/motion";

export default function TestimonialsSection() {
  const [activeTab, setActiveTab] = useState("google");
  const [reviewIndex, setReviewIndex] = useState(0);

  const reviews = TESTIMONIALS_DATA.googleReviews;
  const current = reviews[reviewIndex];

  return (
    <section
      id="celebrity-reviews"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 bg-white py-20 md:py-28 border-b border-[#EAEAEA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Image 5 Reference: Bold Left Heading + Right Avatar Stack & Review Count */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2
              id="testimonials-heading"
              className="font-display text-3xl font-extrabold uppercase leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-5xl"
            >
              {TESTIMONIALS_DATA.heading}{" "}
              <span className="text-[#E30A17]">
                {TESTIMONIALS_DATA.headingAccent}
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {TESTIMONIALS_DATA.celebrities.slice(0, 3).map((c) => (
                <div
                  key={c.name}
                  className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-xs"
                >
                  <Image
                    src={c.image}
                    alt={c.name}
                    fill
                    sizes="40px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
            <div className="text-xs leading-tight">
              <p className="font-bold text-[#171717]">
                {TESTIMONIALS_DATA.googleSummary.rating}★ Google Rating
              </p>
              <p className="text-[#686868]">
                {TESTIMONIALS_DATA.googleSummary.reviewCountText}
              </p>
            </div>
          </div>
        </div>

        {/* Clean Underline Tabs */}
        <div
          role="tablist"
          aria-label="Patient reviews and celebrity patients"
          className="mt-8 flex items-center gap-6 border-b border-[#EAEAEA]"
        >
          <button
            id="tab-google"
            type="button"
            role="tab"
            aria-selected={activeTab === "google"}
            aria-controls="panel-google"
            onClick={() => setActiveTab("google")}
            className={`border-b-2 pb-3 text-sm font-bold transition-colors ${
              activeTab === "google"
                ? "border-[#E30A17] text-[#E30A17]"
                : "border-transparent text-[#686868] hover:text-[#171717]"
            }`}
          >
            Google Reviews ({reviews.length})
          </button>
          <button
            id="tab-celebrities"
            type="button"
            role="tab"
            aria-selected={activeTab === "celebrities"}
            aria-controls="panel-celebrities"
            onClick={() => setActiveTab("celebrities")}
            className={`border-b-2 pb-3 text-sm font-bold transition-colors ${
              activeTab === "celebrities"
                ? "border-[#E30A17] text-[#E30A17]"
                : "border-transparent text-[#686868] hover:text-[#171717]"
            }`}
          >
            Celebrity Patients ({TESTIMONIALS_DATA.celebrities.length})
          </button>
        </div>

        {/* Image 5 Reference: Editorial Spotlight Review Carousel */}
        <div
          id="panel-google"
          role="tabpanel"
          aria-labelledby="tab-google"
          hidden={activeTab !== "google"}
          className="mt-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Large Square Portrait/Initial Frame */}
            <div className="lg:col-span-4">
              <div className="relative flex aspect-square w-full max-w-[300px] items-center justify-center overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]">
                <span className="font-display text-7xl font-extrabold text-[#E30A17]">
                  {current.initials}
                </span>
                <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#171717] shadow-xs">
                  ★★★★★ {current.rating}.0
                </span>
              </div>
            </div>

            {/* Right Quote + Author + Circular Prev/Next Arrows */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.35, ease: EASE },
                  }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  <span
                    aria-hidden="true"
                    className="block font-display text-6xl font-black leading-none text-[#E30A17]"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-3 text-lg leading-relaxed text-[#171717] sm:text-2xl sm:leading-relaxed">
                    {current.review}
                  </blockquote>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-end justify-between gap-4 border-t border-[#EAEAEA] pt-6">
                <div>
                  <p className="text-lg font-bold text-[#171717]">
                    {current.name}
                  </p>
                  <p className="text-xs text-[#686868]">
                    Featured Patient Review (Site Archive) · {current.date}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() =>
                      setReviewIndex((p) => (p - 1 + reviews.length) % reviews.length)
                    }
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EAEAEA] text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() => setReviewIndex((p) => (p + 1) % reviews.length)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#171717] text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Celebrity Patients Panel */}
        <div
          id="panel-celebrities"
          role="tabpanel"
          aria-labelledby="tab-celebrities"
          hidden={activeTab !== "celebrities"}
          className="mt-10"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS_DATA.celebrities.map((person) => (
              <article
                key={person.name}
                className="group relative overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5] aspect-[4/4.6]"
              >
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#171717]">
                  Celebrity Visit
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-sm font-bold leading-snug">{person.name}</p>
                  <p className="mt-0.5 text-xs text-[#D4A937]">
                    Ryan Clinic Patient
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5] p-6 sm:flex-row">
          <p className="text-center text-sm text-[#171717] sm:text-left">
            Join <strong>5,000+</strong> patients who chose Ryan Clinic for
            permanent, natural-looking results.
          </p>
          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <a
              href={TESTIMONIALS_DATA.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B90812]"
            >
              Book Free Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
            >
              <Phone className="h-4 w-4 text-[#E30A17]" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
