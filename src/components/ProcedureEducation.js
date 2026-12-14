"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROCEDURE_DATA } from "@/data/homeData";
import { Reveal, Eyebrow } from "@/components/motion/Reveal";

const STEP_MEDIA = [
  ["/images/clinic/service-1.jpg", "/images/clinic/team-gallery.jpg"],
  ["/images/clinic/service-2.jpg"],
  ["/images/clinic/dr-pranendra-singh.jpg", "/images/clinic/service-3.jpg"],
  ["/images/clinic/turkey-1.jpeg"],
  ["/images/clinic/turkey-2.jpeg", "/images/results/result-1.jpg"],
  ["/images/results/result-7.jpg"],
];

export default function ProcedureEducation() {
  return (
    <section
      id="procedure-section"
      aria-labelledby="what-is-hair-transplant-heading"
      className="scroll-mt-24 bg-[#FFF8F5] py-20 md:py-28 border-b border-[#EAEAEA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Image 4 Reference: Centered Editorial Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{PROCEDURE_DATA.overviewEyebrow}</Eyebrow>
          <h2
            id="what-is-hair-transplant-heading"
            className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-[#171717] sm:text-4xl lg:text-5xl"
          >
            {PROCEDURE_DATA.overviewHeading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#686868] sm:text-base">
            {PROCEDURE_DATA.overviewBody}
          </p>
        </Reveal>

        {/* Subheading for the 6-Step Procedure */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E30A17]">
              {PROCEDURE_DATA.procedureEyebrow}
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#171717] sm:text-3xl">
              {PROCEDURE_DATA.procedureHeading}
            </h2>
          </div>
          <Link
            href={PROCEDURE_DATA.surgeryGuideHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
          >
            {PROCEDURE_DATA.surgeryGuideLabel}
            <ArrowRight className="h-4 w-4 text-[#E30A17]" />
          </Link>
        </div>

        {/* Image 4 Reference: Stacked Rounded-Border Rows with Circular Photo Crops */}
        <ol className="mt-8 space-y-3">
          {PROCEDURE_DATA.steps.map((item, idx) => {
            const images = STEP_MEDIA[idx] || [];
            const flip = idx % 2 === 1;
            return (
              <li
                key={item.step}
                className="flex flex-col justify-between gap-6 rounded-3xl border border-[#171717]/15 bg-white p-6 sm:flex-row sm:items-center sm:px-8 sm:py-7"
              >
                <div
                  className={`flex items-start gap-5 sm:items-center ${
                    flip ? "sm:order-2 sm:flex-1" : "sm:flex-1"
                  }`}
                >
                  <span className="font-display text-4xl font-light italic text-[#E30A17] leading-none shrink-0 sm:text-5xl">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#171717] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#686868] sm:text-sm">
                      {idx === 0
                        ? PROCEDURE_DATA.overviewBadge
                        : PROCEDURE_DATA.procedureIntro}
                    </p>
                  </div>
                </div>

                {/* Circular Image Cluster */}
                <div
                  className={`flex items-center -space-x-3 shrink-0 ${
                    flip ? "sm:order-1" : ""
                  }`}
                >
                  {images.map((src, i) => (
                    <div
                      key={src}
                      className={`relative overflow-hidden rounded-full border-2 border-white shadow-sm ring-1 ring-[#EAEAEA] ${
                        i === 0 ? "h-20 w-20 sm:h-24 sm:w-24" : "h-16 w-16 sm:h-20 sm:w-20"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={item.title}
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
