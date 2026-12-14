"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldAlert, CheckSquare, MapPin, Globe } from "lucide-react";
import { NATIONAL_SECTIONS, NATIONAL_LINKS } from "@/data/nationalHomeData";
import { Reveal, Eyebrow, RedLine } from "@/components/motion/Reveal";

const CITY_LINKS = [
  { label: "Hair Transplant in Delhi", href: NATIONAL_LINKS.delhi, img: "/images/branches/delhi.webp" },
  { label: "Hair Transplant in Mumbai", href: NATIONAL_LINKS.mumbai, img: "/images/branches/mumbai.webp" },
  { label: "Hair Transplant in Hyderabad", href: NATIONAL_LINKS.hyderabad, img: "/images/branches/hyderabad.webp" },
  { label: "Hair Transplant in Gurgaon", href: NATIONAL_LINKS.gurgaon, img: "/images/branches/delhi.webp" },
];

export default function NationalSafetyAndTravel() {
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

      {/* Travel Planning: Another City & Overseas */}
      <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-28">
        <div className="rc-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Another City */}
            <Reveal className="flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-7 sm:p-9">
              <div>
                <Eyebrow>Domestic Travel</Eyebrow>
                <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-[#171717] sm:text-3xl">
                  {anotherCity.h2}
                </h2>
                <RedLine delay={0.15} className="mt-4 w-12" />
                <p className="mt-4 text-sm leading-relaxed text-[#686868] sm:text-base">
                  {anotherCity.body}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {CITY_LINKS.map((city) => (
                    <Link
                      key={city.href}
                      href={city.href}
                      className="group flex items-center gap-2.5 rounded-2xl border border-[#EAEAEA] bg-white p-2.5 transition-colors hover:border-[#E30A17]"
                    >
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={city.img}
                          alt={city.label}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <span className="text-xs font-bold text-[#171717] group-hover:text-[#E30A17]">
                        {city.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={anotherCity.primaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B90812]"
                >
                  <MapPin className="h-4 w-4" />
                  {anotherCity.primaryCta.label}
                </Link>
                <Link
                  href={anotherCity.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                >
                  {anotherCity.secondaryCta.label}
                </Link>
              </div>
            </Reveal>

            {/* Overseas */}
            <Reveal
              delay={0.1}
              className="flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-white p-7 sm:p-9"
            >
              <div>
                <Eyebrow>International Patients</Eyebrow>
                <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-[#171717] sm:text-3xl">
                  {overseas.h2}
                </h2>
                <RedLine delay={0.2} className="mt-4 w-12" />
                <p className="mt-4 text-sm leading-relaxed text-[#686868] sm:text-base">
                  {overseas.body}
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href={overseas.cta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17]"
                >
                  <Globe className="h-4 w-4 text-[#E30A17]" />
                  {overseas.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
