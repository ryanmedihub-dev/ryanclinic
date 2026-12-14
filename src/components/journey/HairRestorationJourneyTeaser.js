"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNEY_CONTENT } from "@/data/journeyData";
import {
  Reveal,
  Stagger,
  Item,
  Eyebrow,
  RedLine,
} from "@/components/motion/Reveal";

// Curated 3-stage preview drawn directly from journeyData.js (Planning -> Procedure -> Outcome)
const PREVIEW_INDICES = [0, 3, 5];

export default function HairRestorationJourneyTeaser() {
  const previewStages = PREVIEW_INDICES.map(
    (idx) => JOURNEY_CONTENT.stages[idx]
  ).filter(Boolean);

  return (
    <section
      aria-labelledby="journey-teaser-heading"
      className="border-b border-[#EAEAEA] bg-white py-16 md:py-24"
    >
      <div className="rc-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Intro + Curated 3-Stage Preview */}
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>6-Stage Patient Guide</Eyebrow>
              <h2
                id="journey-teaser-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl"
              >
                Explore the Six-Stage Hair Restoration Journey
              </h2>
              <RedLine delay={0.12} className="mt-5 w-16" />
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#686868] sm:text-lg">
                Walk through our educational six-stage guide—from initial
                hairline assessment and sterile preparation to follicular
                extraction, implantation, recovery, and longer-term growth
                expectations.
              </p>
            </Reveal>

            <Stagger
              as="ol"
              gap={0.08}
              className="mt-8 divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]"
            >
              {previewStages.map((stage) => (
                <Item
                  as="li"
                  key={stage.id}
                  className="flex items-start gap-4 py-5"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF8F5] font-display text-xs font-extrabold tracking-wider text-[#E30A17] ring-1 ring-[#E30A17]/25">
                    {stage.number}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#171717] sm:text-lg">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#686868]">
                      {stage.summary}
                    </p>
                  </div>
                </Item>
              ))}
            </Stagger>

            <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-4">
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
                Includes all 6 educational stages &amp; consultation checklists
              </span>
            </Reveal>
          </div>

          {/* Right Column: Editorial Photographic Preview Card */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="overflow-hidden rounded-[32px] border border-[#171717]/10 bg-[#171717] p-5 text-white shadow-xl sm:p-6">
              <div className="relative aspect-[4/3.6] overflow-hidden rounded-[24px] bg-[#111113]">
                <Image
                  src="/images/clinic/service-2.jpg"
                  alt="Clinician marking hairline proportions with a patient during consultation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/20 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                      6-Stage Pathway
                    </p>
                    <p className="mt-1 font-display text-lg font-bold leading-snug text-white">
                      Assessment · Procedure · Recovery
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/25 bg-[#171717]/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                    01 – 06
                  </span>
                </div>
              </div>

              <p className="mt-4 px-1 text-xs leading-relaxed text-white/65">
                Individual treatment plans, techniques, and follow-up stages are
                determined after personal medical assessment.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
