"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, ShieldCheck } from "lucide-react";

export default function ResultsGallerySection({ cases = [] }) {
  const [activeCategory, setActiveCategory] = useState("All Cases");

  // Render only categories that have actual approved cases
  const populatedCategories = Array.from(
    new Set(cases.flatMap((c) => c.categories || []))
  );

  const visibleCases =
    activeCategory === "All Cases"
      ? cases
      : cases.filter((c) => c.categories?.includes(activeCategory));

  if (cases.length === 0) {
    return (
      <div
        id="patient-cases"
        className="mt-10 rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E30A17]/10 text-[#E30A17]">
            <Camera aria-hidden="true" className="h-6 w-6" />
          </div>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B90812] border border-[#EAEAEA]">
              <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
              Verified Case Photography in Preparation
            </span>
            <h3 className="mt-3 font-display text-xl font-bold text-[#171717]">
              Consented Before-and-After Case Records Are Being Prepared
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-[#525252]">
              Ryan Clinic publishes before-and-after photography only with
              explicit patient consent, comparable lighting and angles, and
              clinician-verified case details (baseline pattern, technique,
              graft count where recorded, and follow-up interval). During your
              consultation, you may ask to review relevant approved cases that
              match your hair-loss pattern.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812]"
              >
                Book a Consultation
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/fue-hair-transplant"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
              >
                Compare Treatment Options
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="patient-cases" className="mt-10">
      <div
        role="tablist"
        aria-label="Filter patient results by treatment area"
        className="flex flex-wrap gap-2"
      >
        {["All Cases", ...populatedCategories].map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                isSelected
                  ? "bg-[#E30A17] text-white"
                  : "border border-[#EAEAEA] bg-white text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {visibleCases.map((item) => (
          <article
            key={item.caseId}
            className="overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white shadow-xs"
          >
            <div className="grid grid-cols-2 gap-1 bg-[#EAEAEA]">
              <figure className="relative aspect-[4/3] bg-white">
                <Image
                  src={item.beforeSrc}
                  alt={item.beforeAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <figcaption className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-xs font-bold text-white">
                  Baseline
                </figcaption>
              </figure>
              <figure className="relative aspect-[4/3] bg-white">
                <Image
                  src={item.afterSrc}
                  alt={item.afterAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
                <figcaption className="absolute left-3 top-3 rounded-full bg-[#E30A17] px-3 py-1 text-xs font-bold text-white">
                  {item.followUpLabel}
                </figcaption>
              </figure>
            </div>
            <div className="p-6">
              <p className="text-sm font-bold text-[#171717]">{item.caption}</p>
              <p className="mt-1 text-xs text-[#686868]">
                Individual outcomes vary.
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
