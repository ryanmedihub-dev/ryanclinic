"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert, CheckSquare, MapPin, Globe, CalendarCheck, Plane, BedDouble, Stethoscope } from "lucide-react";
import { NATIONAL_SECTIONS, NATIONAL_LINKS } from "@/data/nationalHomeData";
import { Reveal, Eyebrow, RedLine } from "@/components/motion/Reveal";

const CITY_LINKS = [
  { label: "Hair Transplant in Delhi", alt: "Ryan Clinic Delhi branch", href: NATIONAL_LINKS.delhi, img: "/images/branches/delhi.webp", illustrative: false },
  { label: "Hair Transplant in Mumbai", alt: "Ryan Clinic Mumbai branch", href: NATIONAL_LINKS.mumbai, img: "/images/branches/mumbai.webp", illustrative: false },
  { label: "Hair Transplant in Hyderabad", alt: "Ryan Clinic Hyderabad branch", href: NATIONAL_LINKS.hyderabad, img: "/images/branches/hyderabad.webp", illustrative: false },
  { label: "Hair Transplant in Gurgaon", alt: "Illustrative clinic image for Gurgaon consultation guide", href: NATIONAL_LINKS.gurgaon, img: "/images/branches/delhi.webp", illustrative: true },
];

export default function NationalSafetyAndTravel() {
  const OVERSEAS_CHECKLIST = [
    { label: "Appointment availability", Icon: CalendarCheck },
    { label: "Travel timing", Icon: Plane },
    { label: "Local stay requirements", Icon: BedDouble },
    { label: "Follow-up arrangements", Icon: Stethoscope },
  ];
  const { safety, howToChoose, anotherCity, overseas } = NATIONAL_SECTIONS;

  return (
    <>
      {/* Dark Transparency Band: Safety & How to Choose — editorial split columns */}
      <section className="bg-[#171717] py-16 text-white md:py-28">
        <div className="rc-container">
          <div className="grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <Reveal className="py-8 lg:py-10 lg:pr-14">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E30A17] text-white">
                  <ShieldAlert aria-hidden="true" className="h-5 w-5" />
                </div>
                <Eyebrow light>Clinical Safety</Eyebrow>
              </div>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                {safety.h2}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
                {safety.body}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="py-8 lg:py-10 lg:pl-14">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
                  <CheckSquare aria-hidden="true" className="h-5 w-5" />
                </div>
                <Eyebrow light>Evaluating a Clinic</Eyebrow>
              </div>
              <h2 className="mt-5 font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                {howToChoose.h2}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">
                {howToChoose.body}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Travel Planning: Another City & Overseas — editorial split */}
      <section className="relative overflow-hidden border-b border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#E30A17]/[0.06] blur-3xl"
        />
        <div className="rc-container relative">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Another City — wide light card with photographic city tiles */}
            <Reveal className="flex flex-col overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-white shadow-[0_24px_60px_-40px_rgba(23,23,23,0.22)] lg:col-span-7">
              <div className="p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF1F0] text-[#E30A17] ring-1 ring-[#E30A17]/15">
                    <MapPin aria-hidden="true" className="h-[18px] w-[18px]" />
                  </span>
                  <Eyebrow>Domestic Travel</Eyebrow>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-[30px]">
                  {anotherCity.h2}
                </h2>
                <RedLine delay={0.15} className="mt-4 w-12" />
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                  {anotherCity.body}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 px-7 sm:grid-cols-4 sm:px-9">
                {CITY_LINKS.map((city) => (
                  <Link
                    key={city.href}
                    href={city.href}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                  >
                    <Image
                      src={city.img}
                      alt={city.alt || city.label}
                      fill
                      sizes="(max-width: 640px) 45vw, 160px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                    />
                    {city.illustrative && (
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-xs">
                        Illustrative photo
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 p-3">
                      <span className="text-[11px] font-bold leading-tight text-white sm:text-xs">
                        {city.label}
                      </span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-[#E30A17]">
                        <ArrowRight aria-hidden="true" className="h-3 w-3" />
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3 p-7 pt-7 sm:p-9 sm:pt-8">
                <Link
                  href={anotherCity.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(227,10,23,0.6)] transition-colors hover:bg-[#B90812]"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                  {anotherCity.primaryCta.label}
                </Link>
                <Link
                  href={anotherCity.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                >
                  {anotherCity.secondaryCta.label}
                </Link>
                <Link
                  href={NATIONAL_LINKS.noida}
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FAF6F4] px-5 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4 text-[#E30A17]" />
                  Hair Transplant in Noida
                </Link>
              </div>
            </Reveal>

            {/* Overseas — rich brand-red card with decorative globe */}
            <Reveal
              delay={0.1}
              className="relative flex flex-col overflow-hidden rounded-[28px] p-7 text-white shadow-[0_28px_60px_-34px_rgba(114,13,24,0.7)] sm:p-9 lg:col-span-5"
              style={{
                backgroundImage:
                  "linear-gradient(140deg, #5F0A14 0%, #8F0B17 40%, #C90819 78%, #E30A17 100%)",
              }}
            >
              {/* Decorative globe line-art */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 text-white/[0.12]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <circle cx="100" cy="100" r="90" />
                <ellipse cx="100" cy="100" rx="40" ry="90" />
                <ellipse cx="100" cy="100" rx="70" ry="90" />
                <line x1="10" y1="100" x2="190" y2="100" />
                <path d="M20 60 H180 M20 140 H180" />
              </svg>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm">
                    <Globe aria-hidden="true" className="h-[18px] w-[18px]" />
                  </span>
                  <Eyebrow light>International Patients</Eyebrow>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-[30px]">
                  {overseas.h2}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-[3px] w-12 rounded-full bg-white/80"
                />
                <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                  {overseas.body}
                </p>

                {/* Planning checklist — the four points named in the approved copy above */}
                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                  Clarify before booking flights
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-2.5">
                  {OVERSEAS_CHECKLIST.map(({ label, Icon }) => (
                    <li
                      key={label}
                      className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-sm"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#B90812]">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="text-xs font-semibold leading-tight text-white sm:text-[13px]">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-auto pt-7">
                <Link
                  href={overseas.cta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#B90812] shadow-[0_12px_28px_-12px_rgba(0,0,0,0.45)] transition-colors hover:bg-[#FFF1F0]"
                >
                  <Globe aria-hidden="true" className="h-4 w-4" />
                  {overseas.cta.label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
