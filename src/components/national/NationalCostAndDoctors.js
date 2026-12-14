"use client";

import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { NATIONAL_SECTIONS, NATIONAL_LINKS } from "@/data/nationalHomeData";
import { Reveal, RedLine, Eyebrow } from "@/components/motion/Reveal";
import DoctorShowcase from "@/components/national/DoctorShowcase";

export default function NationalCostAndDoctors() {
  const { cost, doctors } = NATIONAL_SECTIONS;

  return (
    <>
      {/* H2: Hair Transplant Cost in India: Plan Your Budget — "estimate sheet" composition */}
      <section
        aria-labelledby="cost-india-heading"
        className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-28"
      >
        <div className="rc-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Budget &amp; Graft Planning</Eyebrow>
              <h2
                id="cost-india-heading"
                className="mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-[#171717] sm:text-5xl"
              >
                {cost.h2}
              </h2>
              <RedLine delay={0.15} className="mt-6 w-20" />
              <p className="mt-6 max-w-lg text-base leading-relaxed text-[#686868] sm:text-lg">
                {cost.intro}
              </p>

              <Link
                href={cost.cta.href}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(227,10,23,0.7)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
              >
                <Calculator aria-hidden="true" className="h-4 w-4" />
                {cost.cta.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Reveal>

            {/* Estimate sheet */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="relative rotate-0 rounded-[32px] bg-[#171717] p-3 shadow-[0_40px_80px_-40px_rgba(23,23,23,0.6)] lg:-rotate-1">
                <div className="rounded-[24px] bg-white">
                  <div className="flex items-center justify-between border-b border-dashed border-[#171717]/20 px-6 py-5 sm:px-9">
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#171717]">
                      Written estimate · checklist
                    </span>
                    <span className="flex gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E30A17]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#171717]/20" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#171717]/20" />
                    </span>
                  </div>

                  {cost.items.map((item, idx) => (
                    <article
                      key={item.h3}
                      className={`grid grid-cols-[auto_1fr] gap-x-5 px-6 py-8 sm:gap-x-8 sm:px-9 ${
                        idx < cost.items.length - 1
                          ? "border-b border-dashed border-[#171717]/20"
                          : ""
                      }`}
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF8F5] font-display text-sm font-extrabold text-[#E30A17] ring-1 ring-[#E30A17]/25">
                        0{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#171717] sm:text-2xl">
                          {item.h3}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-[#686868]">
                          {item.body}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* H2: Meet Your Hair Restoration Doctors — GSAP ScrollTrigger 3-profile showcase */}
      <DoctorShowcase
        heading={doctors.h2}
        body={doctors.body}
        ctaLabel={doctors.cta.label}
        ctaHref={NATIONAL_LINKS.contact}
      />
    </>
  );
}
