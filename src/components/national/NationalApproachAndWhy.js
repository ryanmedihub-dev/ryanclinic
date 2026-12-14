"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import { Reveal, Stagger, Item, RedLine, Eyebrow } from "@/components/motion/Reveal";

export default function NationalApproachAndWhy() {
  const { personalisedApproach, whyConsider } = NATIONAL_SECTIONS;
  const [leadParagraph, ...restParagraphs] = personalisedApproach.paragraphs;

  return (
    <>
      {/* H2: A Personalised Approach to Hair Transplant in India — editorial statement */}
      <section
        aria-labelledby="personalised-approach-heading"
        className="relative overflow-hidden border-b border-[#EAEAEA] bg-white py-16 md:py-28"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-6 select-none font-display text-[160px] font-extrabold leading-none text-[#E30A17]/[0.05] sm:text-[220px] lg:text-[300px]"
        >
          01
        </span>

        <div className="rc-container relative">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <Eyebrow>Patient-First Planning</Eyebrow>
              <h2
                id="personalised-approach-heading"
                className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[#171717] sm:text-5xl lg:text-[56px]"
              >
                {personalisedApproach.h2}
              </h2>
              <RedLine delay={0.15} className="mt-6 w-24" />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:pt-12">
              <p className="border-l-2 border-[#E30A17] pl-6 text-lg font-medium leading-relaxed text-[#171717] sm:text-xl">
                {leadParagraph}
              </p>
              {restParagraphs.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="mt-6 pl-6 text-base leading-relaxed text-[#686868] sm:text-lg"
                >
                  {p}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* H2: Why Consider Ryan Clinic for Hair Transplant in India? — sticky split + index list */}
      <section
        aria-labelledby="why-consider-heading"
        className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-28"
      >
        <div className="rc-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sticky left column */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <Eyebrow>Clinical Standards</Eyebrow>
                  <h2
                    id="why-consider-heading"
                    className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[44px]"
                  >
                    {whyConsider.h2}
                  </h2>
                  <RedLine delay={0.15} className="mt-6 w-20" />
                </Reveal>

                <Reveal
                  delay={0.1}
                  className="relative mt-8 aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#171717]"
                >
                  <Image
                    src="/images/clinic/team-gallery.jpg"
                    alt="Ryan Clinic hair restoration team"
                    fill
                    sizes="(max-width: 1024px) 100vw, 36vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/10 to-transparent"
                  />
                  <p className="absolute inset-x-6 bottom-5 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    Ethical assessment, donor preservation, and realistic
                    long-term planning.
                  </p>
                </Reveal>

                <Link
                  href={whyConsider.cta.href}
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#171717] p-1.5 pl-6 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                >
                  <span>{whyConsider.cta.label}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E30A17] text-white transition-colors group-hover:bg-white group-hover:text-[#E30A17]">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Index list of 5 verbatim H3 principles */}
            <Stagger
              as="ol"
              gap={0.07}
              className="border-t border-[#171717]/15 lg:col-span-7"
            >
              {whyConsider.items.map((item, idx) => (
                <Item
                  key={item.h3}
                  as="li"
                  className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-[#171717]/15 py-8 transition-colors sm:gap-x-10 sm:py-10"
                >
                  <span className="font-display text-4xl font-extrabold leading-none tracking-tight text-[#171717]/15 transition-colors duration-300 group-hover:text-[#E30A17] sm:text-6xl">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#171717] sm:text-2xl">
                      {item.h3}
                    </h3>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-[#686868]">
                      {item.body}
                    </p>
                  </div>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </section>
    </>
  );
}
