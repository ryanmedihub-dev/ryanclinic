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

      {/* Dark Editorial Education Band: What Is a Hair Transplant? + Choosing the Right Technique */}
      <section className="relative overflow-hidden bg-[#171717] py-16 text-white md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2"
          style={{
            background:
              "radial-gradient(circle at 80% 30%, rgba(227,10,23,0.16) 0%, rgba(23,23,23,0) 60%)",
          }}
        />
        <div className="rc-container relative">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="relative grid grid-cols-12 gap-4">
                <div className="relative col-span-12 aspect-[16/11] overflow-hidden rounded-[28px] border border-white/10 bg-[#111113] sm:col-span-8 sm:aspect-[4/4.6]">
                  <Image
                    src="/images/clinic/turkey-1.jpeg"
                    alt="Clinician performing a sterile follicular unit hair restoration procedure"
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 32vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171717]/75 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-4 left-5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/85">
                    Follicular Unit Extraction
                  </span>
                </div>

                <div className="col-span-12 flex flex-col gap-4 sm:col-span-4">
                  <div className="relative aspect-[16/10] flex-1 overflow-hidden rounded-[24px] border border-white/10 bg-[#111113] sm:aspect-auto">
                    <Image
                      src="/images/clinic/service-2.jpg"
                      alt="Clinician marking an individualised hairline plan prior to treatment"
                      fill
                      sizes="(max-width: 640px) 100vw, 18vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                    <span className="block h-1 w-8 rounded-full bg-[#E30A17]" aria-hidden="true" />
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-white">
                      FUE &amp; Sapphire FUE
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                      Technique selected around donor supply, scalp diagnosis, and realistic coverage goals.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 content-center gap-px overflow-hidden rounded-[32px] bg-white/10 lg:col-span-6">
              <Reveal className="bg-[#171717] p-2 sm:p-4 lg:py-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-5xl font-extrabold leading-none text-[#E30A17]">
                    A
                  </span>
                  <Eyebrow light>Understanding the Procedure</Eyebrow>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-4xl">
                  {whatIs.h2}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                  {whatIs.body}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="bg-[#171717] p-2 pt-8 sm:p-4 sm:pt-10 lg:py-6">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-5xl font-extrabold leading-none text-[#E30A17]">
                    B
                  </span>
                  <Eyebrow light>Technique Comparison</Eyebrow>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-4xl">
                  {choosingTechnique.h2}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                  {choosingTechnique.body}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
