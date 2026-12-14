"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { DOCTORS_DATA } from "@/data/homeData";
import { Reveal } from "@/components/motion/Reveal";

export default function DoctorsSpecialists() {
  const { leadDoctor, clinicalImages } = DOCTORS_DATA;

  return (
    <section
      aria-labelledby="doctors-heading"
      className="bg-white py-20 md:py-28 border-b border-[#EAEAEA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Image 2 Reference: 3-Column Architectural Doctor Showcase */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Editorial Statement Panel */}
          <Reveal className="flex flex-col justify-between rounded-3xl border border-[#171717]/15 bg-[#FFF8F5] p-7 sm:p-10 lg:col-span-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                {DOCTORS_DATA.eyebrow}
              </span>

              <h2
                id="doctors-heading"
                className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]"
              >
                {DOCTORS_DATA.headingPrefix}{" "}
                <span className="text-[#E30A17]">
                  {DOCTORS_DATA.headingAccent}
                </span>{" "}
                {DOCTORS_DATA.headingSuffix}
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#686868] sm:text-base">
                {DOCTORS_DATA.description}
              </p>

              <ul className="mt-6 space-y-2">
                {DOCTORS_DATA.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs font-medium text-[#171717] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E30A17]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={DOCTORS_DATA.consultCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#171717] p-1 pl-5 text-xs font-semibold text-white transition-colors hover:bg-[#E30A17] sm:text-sm"
              >
                <span>{DOCTORS_DATA.consultCtaLabel}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E30A17] text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <Link
                href={DOCTORS_DATA.profileCtaHref}
                className="inline-flex items-center justify-center rounded-full border border-[#171717]/25 bg-white px-5 py-3 text-xs font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] sm:text-sm"
              >
                View Doctor Profile
              </Link>
            </div>
          </Reveal>

          {/* Center Card: Dr. Pranendra Singh */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-[#171717]/15 bg-white lg:col-span-4">
            <div className="relative flex-1 min-h-[340px] bg-[#E30A17]/10 overflow-hidden">
              <Image
                src={leadDoctor.image}
                alt={`${leadDoctor.name} — ${leadDoctor.role}`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>
            <div className="border-t border-[#171717]/10 bg-white p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-[#171717]">
                  {leadDoctor.name}
                </h3>
                <span className="text-xs font-semibold text-[#E30A17]">
                  15+ years exp.
                </span>
              </div>
              <p className="mt-1 text-xs text-[#686868]">
                {leadDoctor.role} · {leadDoctor.qualification}
              </p>
            </div>
          </article>

          {/* Right Card: Turkey Sapphire FUE Clinical Specialists */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-[#171717]/15 bg-white lg:col-span-3">
            <div className="relative flex-1 min-h-[340px] bg-[#FFF8F5] overflow-hidden">
              <Image
                src={clinicalImages[0].src}
                alt={clinicalImages[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover object-top"
              />
            </div>
            <div className="border-t border-[#171717]/10 bg-white p-5">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-[#171717]">
                  Surgical Team
                </h3>
                <span className="text-xs font-semibold text-[#E30A17]">
                  12+ years
                </span>
              </div>
              <p className="mt-1 text-xs text-[#686868]">
                Turkey Sapphire FUE Specialists · Delhi, Mumbai &amp; Hyderabad
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
