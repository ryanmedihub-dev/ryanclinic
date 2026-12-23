"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { NATIONAL_SECTIONS } from "@/data/nationalHomeData";
import { Reveal, Stagger, Item, RedLine, Eyebrow } from "@/components/motion/Reveal";

export default function NationalServicesAndEducation() {
  const { services, whatIs, choosingTechnique } = NATIONAL_SECTIONS;
  const [fue, sapphire, ...otherServices] = services.items;

  return (
    <>
      {/* H2: Explore Hair Transplant Services in India — featured bento + index rows */}
      <section
        aria-labelledby="services-india-heading"
        className="border-b border-[#EAEAEA] bg-white py-16 md:py-28"
      >
        <div className="rc-container">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Eyebrow>Treatment Options</Eyebrow>
              <h2
                id="services-india-heading"
                className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[#171717] sm:text-5xl lg:text-[56px]"
              >
                {services.h2}
              </h2>
              <RedLine delay={0.15} className="mt-6 w-24" />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="max-w-lg text-base leading-relaxed text-[#686868] sm:text-lg">
                {services.intro}
              </p>
            </Reveal>
          </div>

          {/* Featured techniques */}
          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Reveal
              as="article"
              className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[32px] bg-[#171717] p-8 text-white sm:p-10 lg:col-span-7"
            >
              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#E30A17]">
                  01 · Core technique
                </span>
                <h3 className="mt-4 max-w-md font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  {fue.h3}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75">
                  {fue.body}
                </p>
              </div>
              <Link
                href={fue.href}
                className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
              >
                {fue.ctaLabel}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Reveal>

            <Reveal
              as="article"
              delay={0.08}
              className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[32px] bg-[#E30A17] p-8 text-white sm:p-10 lg:col-span-5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-6 h-56 w-56 rotate-45 rounded-[40px] border-[18px] border-white/10 transition-transform duration-700 group-hover:rotate-[60deg]"
              />
              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-white/75">
                  02 · Channel refinement
                </span>
                <h3 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                  {sapphire.h3}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-white/85">
                  {sapphire.body}
                </p>
              </div>
              <Link
                href={sapphire.href}
                className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17]"
              >
                {sapphire.ctaLabel}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          {/* Remaining services as an index of rows */}
          <Stagger
            gap={0.06}
            className="mt-5 grid grid-cols-1 overflow-hidden rounded-[32px] border border-[#EAEAEA] md:grid-cols-2"
          >
            {otherServices.map((svc, idx) => (
              <Item
                key={svc.h3}
                as="article"
                className={`group relative flex flex-col justify-between gap-6 bg-[#FFF8F5]/50 p-7 transition-colors duration-300 hover:bg-white sm:p-9 ${
                  idx % 2 === 0 ? "md:border-r md:border-[#EAEAEA]" : ""
                } ${idx < 2 ? "border-b border-[#EAEAEA]" : idx === 2 ? "border-b border-[#EAEAEA] md:border-b-0" : ""}`}
              >
                <div className="flex items-start gap-5">
                  <span className="mt-1 font-display text-sm font-extrabold text-[#E30A17]">
                    0{idx + 3}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-snug text-[#171717] sm:text-2xl">
                      {svc.h3}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#686868] sm:text-base">
                      {svc.body}
                    </p>
                  </div>
                </div>
                <Link
                  href={svc.href}
                  className="ml-9 inline-flex w-fit items-center gap-2 rounded-md text-sm font-bold text-[#E30A17] transition-colors hover:text-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  <span>{svc.ctaLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Light Clinical Editorial Education Band: What Is a Hair Transplant? + Choosing the Right Technique */}
      <section className="relative overflow-hidden border-b border-[#EAEAEA] bg-[#FAF6F4] py-14 text-[#171717] md:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(227,10,23,0.05) 0%, rgba(250,246,244,0) 55%)",
          }}
        />
        <div className="rc-container relative">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Framed Clinical Photograph */}
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white p-2.5 shadow-[0_24px_60px_-38px_rgba(23,23,23,0.18)] sm:p-3">
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#FAF6F4] lg:aspect-[4/4.5] lg:max-h-[540px]">
                  <Image
                    src="/images/clinic/turkey-2.jpeg"
                    alt="Clinician performing precision follicular unit hair restoration"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pb-1.5 pt-3.5 sm:px-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                      Clinical Methodology
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-[#171717]">
                      Individual Follicular Unit Care · FUE &amp; Sapphire FUE
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Light Editorial Explanation Cards */}
            <div className="space-y-5 lg:col-span-7">
              <Reveal
                as="article"
                className="relative overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-[0_14px_36px_-28px_rgba(23,23,23,0.15)] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-[#E30A17]"
                />
                <div className="flex items-center gap-3 pl-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF8F5] font-display text-xs font-extrabold text-[#E30A17] ring-1 ring-[#E30A17]/20">
                    01
                  </span>
                  <Eyebrow>Understanding the Procedure</Eyebrow>
                </div>
                <h2 className="mt-4 pl-2 font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-3xl">
                  {whatIs.h2}
                </h2>
                <p className="mt-3 pl-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                  {whatIs.body}
                </p>
              </Reveal>

              <Reveal
                as="article"
                delay={0.08}
                className="relative overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-[0_14px_36px_-28px_rgba(23,23,23,0.15)] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-[#E30A17]"
                />
                <div className="flex items-center gap-3 pl-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF8F5] font-display text-xs font-extrabold text-[#E30A17] ring-1 ring-[#E30A17]/20">
                    02
                  </span>
                  <Eyebrow>Technique Comparison</Eyebrow>
                </div>
                <h2 className="mt-4 pl-2 font-display text-2xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-3xl">
                  {choosingTechnique.h2}
                </h2>
                <p className="mt-3 pl-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                  {choosingTechnique.body}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#EAEAEA] pl-2 pt-4">
                  <Link
                    href="/fue-hair-transplant"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FAF6F4] px-4 py-2 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    <span>Explore FUE</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#E30A17]" />
                  </Link>
                  <Link
                    href="/sapphire-fue-hair-transplant"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FAF6F4] px-4 py-2 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    <span>Explore Sapphire FUE</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#E30A17]" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
