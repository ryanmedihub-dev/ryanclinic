"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { WHY_CHOOSE_CARDS } from "@/data/homeData";
import { Reveal, Eyebrow } from "@/components/motion/Reveal";

export default function WhyChooseCards() {
  const [c1, c2, c3, c4] = WHY_CHOOSE_CARDS.items;

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-[#FFF8F5] py-20 md:py-28 border-b border-[#EAEAEA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>The Ryan Clinic Standard</Eyebrow>
          <h2
            id="why-choose-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl lg:text-5xl"
          >
            {WHY_CHOOSE_CARDS.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#686868] sm:text-base">
            {WHY_CHOOSE_CARDS.description}
          </p>
        </Reveal>

        {/* Image 1 Reference: 3-Column Architectural Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Left Tall Feature Visual Card */}
          <div className="relative overflow-hidden rounded-3xl border border-[#171717]/15 bg-[#E30A17] p-6 text-white lg:col-span-4 flex flex-col justify-between min-h-[380px] lg:min-h-[540px]">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em]">
                Turkey Sapphire FUE
              </span>
              <p className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">
                Precision hairline design, performed by certified doctors.
              </p>
            </div>
            <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-white/20 bg-white">
              <Image
                src="/images/clinic/team-gallery.jpg"
                alt="Ryan Clinic Delhi medical team"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Middle Column: 01 (Top Compact) + 02 (Bottom Tall with Circular Photo) */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <article className="rounded-3xl border border-[#171717]/15 bg-white p-6 flex gap-4 items-start">
              <span className="font-display text-4xl font-light italic text-[#E30A17] leading-none shrink-0">
                {c1.number}
              </span>
              <div>
                <h3 className="text-lg font-bold text-[#171717]">{c1.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#686868]">
                  {c1.description}
                </p>
              </div>
            </article>

            <article className="flex-1 rounded-3xl border border-[#171717]/15 bg-white p-6 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-4xl font-light italic text-[#E30A17] leading-none pt-2">
                  {c2.number}
                </span>
                <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-2 border-[#EAEAEA] bg-[#FFF8F5]">
                  <Image
                    src={c2.image}
                    alt={c2.alt}
                    fill
                    sizes="144px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-xl font-bold text-[#171717]">{c2.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#686868]">
                  {c2.description}
                </p>
              </div>
            </article>
          </div>

          {/* Right Column: 03 (Top Tall with Circular Photo) + 04 (Bottom Compact) */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <article className="flex-1 rounded-3xl border border-[#171717]/15 bg-white p-6 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-4xl font-light italic text-[#E30A17] leading-none pt-2">
                  {c3.number}
                </span>
                <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-2 border-[#EAEAEA] bg-[#FFF8F5]">
                  <Image
                    src={c3.image}
                    alt={c3.alt}
                    fill
                    sizes="144px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-xl font-bold text-[#171717]">{c3.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#686868]">
                  {c3.description}
                </p>
              </div>
            </article>

            <article className="rounded-3xl border border-[#171717]/15 bg-white p-6 flex gap-4 items-start">
              <span className="font-display text-4xl font-light italic text-[#E30A17] leading-none shrink-0">
                {c4.number}
              </span>
              <div>
                <h3 className="text-lg font-bold text-[#171717]">{c4.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#686868]">
                  {c4.description}
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Dual Pill CTAs matching Image 1 */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={WHY_CHOOSE_CARDS.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#171717] p-1 pl-6 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17]"
          >
            <span>Free Consultation</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E30A17] text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
          <a
            href="#procedure-section"
            className="inline-flex items-center justify-center rounded-full border border-[#171717]/25 bg-white px-7 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
          >
            See How It Works
          </a>
        </div>
      </div>
    </section>
  );
}
