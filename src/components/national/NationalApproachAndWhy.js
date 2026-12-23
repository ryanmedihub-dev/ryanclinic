"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import {
  Reveal,
  Stagger,
  Item,
  RedLine,
  Eyebrow,
} from "@/components/motion/Reveal";
import { EASE, VIEWPORT } from "@/lib/motion";

export default function NationalApproachAndWhy() {
  const { personalisedApproach, whyConsider } = NATIONAL_SECTIONS;
  const [leadParagraph, ...restParagraphs] = personalisedApproach.paragraphs;

  const leftItems = whyConsider.items.slice(0, 2);
  const rightItems = whyConsider.items.slice(2, 4);
  const bottomItem = whyConsider.items[4];

  return (
    <>
      {/* PART B: About / Clinical Team — Balanced Editorial Split Composition */}
      <section
        aria-labelledby="personalised-approach-heading"
        className="relative overflow-hidden border-b border-[#EAEAEA] bg-white py-14 md:py-20 lg:py-24"
      >
        <div className="rc-container relative">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Content Column */}
            <Reveal className="lg:col-span-6">
              <Eyebrow>Patient-First Planning</Eyebrow>
              <h2
                id="personalised-approach-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[44px]"
              >
                {personalisedApproach.h2}
              </h2>
              <RedLine delay={0.12} className="mt-5 w-14" />

              <p className="mt-6 border-l-2 border-[#E30A17] pl-5 text-base font-medium leading-relaxed text-[#171717] sm:text-[17px]">
                {leadParagraph}
              </p>

              {restParagraphs.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="mt-4 pl-5 text-sm leading-relaxed text-[#525252] sm:text-base"
                >
                  {p}
                </p>
              ))}

              {/* Refined 3-pillar editorial strip grounded in approved copy */}
              <div className="mt-7 grid grid-cols-1 gap-2.5 border-t border-[#EAEAEA] pt-6 sm:grid-cols-3">
                {[
                  { num: "01", label: "Individual scalp assessment" },
                  { num: "02", label: "Safe donor conservation" },
                  { num: "03", label: "Plan-led, not package-led" },
                ].map((pillar) => (
                  <div
                    key={pillar.num}
                    className="rounded-xl border border-[#EAEAEA] bg-[#FAF6F4] px-3.5 py-3"
                  >
                    <span className="font-display text-[11px] font-extrabold tracking-[0.18em] text-[#E30A17]">
                      {pillar.num}
                    </span>
                    <p className="mt-1 text-xs font-semibold leading-snug text-[#171717]">
                      {pillar.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Right Framed Clinical Team Photograph (Balanced 4:3 Proportion) */}
            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4] p-2.5 shadow-[0_24px_60px_-38px_rgba(23,23,23,0.2)] sm:p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src="/images/clinic/team-gallery.jpg"
                    alt="Ryan Clinic clinical team"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-start gap-3 px-2 pb-1.5 pt-3.5 sm:px-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E30A17]"
                  />
                  <p className="text-xs font-medium leading-relaxed text-[#525252] sm:text-sm">
                    <strong className="font-semibold text-[#171717]">
                      Ryan Clinic medical team
                    </strong>{" "}
                    — individual scalp assessment, donor preservation, and
                    realistic long-term planning.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PART A: Why Choose Us — Central Circular Editorial Composition */}
      <section
        aria-labelledby="why-consider-heading"
        className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24"
      >
        <div className="rc-container">
          {/* Centered Editorial Header */}
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Clinical Standards</Eyebrow>
            <h2
              id="why-consider-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[46px]"
            >
              {whyConsider.h2}
            </h2>
            <RedLine delay={0.12} className="mx-auto mt-5 w-20" />
          </Reveal>

          {/* Desktop Circular Composition (>= 1024px) */}
          <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-10">
            {/* Left Pair (01 & 02) */}
            <Stagger as="div" gap={0.08} className="space-y-10 lg:col-span-4">
              {leftItems.map((item, idx) => (
                <Item
                  key={item.h3}
                  as="article"
                  className="border-t border-[#171717]/15 pt-6 text-right"
                >
                  <span className="font-display text-xs font-extrabold tracking-[0.22em] text-[#E30A17]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-[#171717]">
                    {item.h3}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525252] xl:text-base">
                    {item.body}
                  </p>
                </Item>
              ))}
            </Stagger>

            {/* Center SVG Animated Ring + Framed Team Portrait */}
            <div className="flex items-center justify-center lg:col-span-4">
              <div className="relative flex aspect-square w-[280px] items-center justify-center xl:w-[328px]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 340 340"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="170"
                    cy="170"
                    r="164"
                    stroke="rgba(23, 23, 23, 0.1)"
                    strokeWidth="1"
                  />
                  <motion.circle
                    cx="170"
                    cy="170"
                    r="164"
                    stroke="#E30A17"
                    strokeWidth="2"
                    strokeLinecap="round"
                    transform="rotate(-90 170 170)"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 0.78 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 1.25, ease: EASE }}
                  />
                  <circle
                    cx="170"
                    cy="170"
                    r="146"
                    stroke="rgba(227, 10, 23, 0.18)"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                  />
                </svg>

                <div className="relative h-[236px] w-[236px] overflow-hidden rounded-full border-4 border-white bg-[#171717] shadow-[0_24px_54px_-28px_rgba(23,23,23,0.45)] xl:h-[272px] xl:w-[272px]">
                  <Image
                    src="/images/clinic/service-1.jpg"
                    alt="Ryan Clinic hair restoration specialists"
                    fill
                    sizes="272px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Right Pair (03 & 04) */}
            <Stagger as="div" gap={0.08} className="space-y-10 lg:col-span-4">
              {rightItems.map((item, idx) => (
                <Item
                  key={item.h3}
                  as="article"
                  className="border-t border-[#171717]/15 pt-6 text-left"
                >
                  <span className="font-display text-xs font-extrabold tracking-[0.22em] text-[#E30A17]">
                    0{idx + 3}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-[#171717]">
                    {item.h3}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525252] xl:text-base">
                    {item.body}
                  </p>
                </Item>
              ))}
            </Stagger>
          </div>

          {/* Desktop 5th Principle Anchor + CTA */}
          {bottomItem && (
            <Reveal
              delay={0.12}
              className="mx-auto mt-12 hidden max-w-2xl border-t border-[#171717]/15 pt-8 text-center lg:block"
            >
              <span className="font-display text-xs font-extrabold tracking-[0.22em] text-[#E30A17]">
                05
              </span>
              <h3 className="mt-2 font-display text-xl font-extrabold text-[#171717]">
                {bottomItem.h3}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525252] xl:text-base">
                {bottomItem.body}
              </p>
            </Reveal>
          )}

          {/* Tablet & Mobile Clean Stacked Layout (< 1024px) */}
          <div className="mt-10 lg:hidden">
            <div className="mx-auto mb-8 relative flex aspect-square w-[210px] items-center justify-center sm:w-[240px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 240 240"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <circle
                  cx="120"
                  cy="120"
                  r="116"
                  stroke="rgba(23, 23, 23, 0.1)"
                  strokeWidth="1"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="116"
                  stroke="#E30A17"
                  strokeWidth="2"
                  strokeDasharray="520 220"
                  transform="rotate(-90 120 120)"
                />
              </svg>
              <div className="relative h-[182px] w-[182px] overflow-hidden rounded-full border-4 border-white bg-[#171717] shadow-md sm:h-[208px] sm:w-[208px]">
                <Image
                  src="/images/clinic/service-1.jpg"
                  alt="Ryan Clinic hair restoration specialists"
                  fill
                  sizes="208px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <ol className="divide-y divide-[#171717]/12 border-y border-[#171717]/12">
              {whyConsider.items.map((item, idx) => (
                <li
                  key={item.h3}
                  className="grid grid-cols-[auto_1fr] gap-5 py-6"
                >
                  <span className="font-display text-lg font-extrabold text-[#E30A17]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#171717] sm:text-xl">
                      {item.h3}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Preserved Section CTA */}
          <div className="mt-10 text-center">
            <Link
              href={whyConsider.cta.href}
              className="group inline-flex items-center gap-3 rounded-full bg-[#171717] p-1.5 pl-6 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
            >
              <span>{whyConsider.cta.label}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E30A17] text-white transition-colors group-hover:bg-white group-hover:text-[#E30A17]">
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
