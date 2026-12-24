"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, ShieldCheck } from "lucide-react";
import { NATIONAL_HERO } from "@/data/nationalHomeData";
import { openConsultationPopup } from "@/lib/whatsappConsultation";
import { EASE } from "@/lib/motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE, delay },
  }),
};

export default function Hero() {
  const initial = "hidden";

  return (
    <section
      aria-labelledby="national-hero-heading"
      className="relative overflow-hidden bg-[#FFF8F5] border-b border-[#EAEAEA]"
    >
      {/* Subtle architectural accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-32 h-[480px] w-[480px] rounded-full bg-[#E30A17]/[0.06] blur-3xl"
      />

      <div className="rc-container py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <motion.div
              variants={fadeUp}
              custom={0}
              initial={false}
              animate="show"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#EAEAEA] bg-white px-3.5 py-1.5 shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-[#E30A17]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#171717]">
                {NATIONAL_HERO.eyebrow}
              </span>
            </motion.div>

            {/* Exact Approved H1 from Ryan_Clinic_Homepage.docx */}
            <motion.h1
              id="national-hero-heading"
              variants={fadeUp}
              custom={0.08}
              initial={false}
              animate="show"
              className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#171717] sm:text-5xl lg:text-[54px]"
            >
              {NATIONAL_HERO.h1}
            </motion.h1>

            <motion.span
              aria-hidden="true"
              className="mt-6 block h-[3px] w-20 origin-left rounded-full bg-[#E30A17]"
              initial={{ scaleX: 0 }}
              animate={{
                scaleX: 1,
                transition: { duration: 0.75, ease: EASE, delay: 0.18 },
              }}
            />

            <motion.p
              variants={fadeUp}
              custom={0.16}
              initial={initial}
              animate="show"
              className="mt-5 font-display text-lg font-semibold text-[#E30A17] sm:text-xl"
            >
              {NATIONAL_HERO.subhead}
            </motion.p>

            <motion.p
              variants={fadeUp}
              custom={0.22}
              initial={initial}
              animate="show"
              className="mt-4 max-w-xl text-base leading-relaxed text-[#686868]"
            >
              {NATIONAL_HERO.body}
            </motion.p>

            {/* Approved CTAs — Primary opens shared consultation popup; Secondary links to Cost guide */}
            <motion.div
              variants={fadeUp}
              custom={0.28}
              initial={initial}
              animate="show"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <button
                type="button"
                onClick={() => openConsultationPopup()}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_34px_-12px_rgba(227,10,23,0.75)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
              >
                <span>{NATIONAL_HERO.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                href={NATIONAL_HERO.secondaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#171717]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
              >
                <Calculator className="h-4 w-4 shrink-0 text-[#E30A17]" />
                {NATIONAL_HERO.secondaryCta.label}
              </Link>
            </motion.div>

            {/* Quick Decision Links — Doctors, Services & Clinic Locations */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#525252]">
              <Link
                href="/doctors"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <span>Meet Our Doctors</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#E30A17]" />
              </Link>
              <Link
                href="/fue-hair-transplant"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <span>Explore Services</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#E30A17]" />
              </Link>
              <Link
                href="#delhi-clinic"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <span>Find a Clinic</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#E30A17]" />
              </Link>
            </div>

            {/* Ethical Clinical Pillars (No Unverified Statistics) */}
            <motion.div
              variants={fadeUp}
              custom={0.34}
              initial={initial}
              animate="show"
              className="mt-10 grid grid-cols-1 gap-4 border-t border-[#EAEAEA] pt-6 sm:grid-cols-3"
            >
              {NATIONAL_HERO.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-l-2 border-[#E30A17] pl-3"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#171717]">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[#686868]">
                    {pillar.note}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Layered Editorial Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto h-[420px] max-w-xl sm:h-[520px] lg:h-[580px] lg:max-w-none">
              {/* Main Clinical Photography Frame */}
              <motion.div
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{
                  clipPath: "inset(0% 0% 0% 0%)",
                  transition: { duration: 1.0, ease: EASE, delay: 0.12 },
                }}
                className="absolute right-0 top-0 h-[84%] w-[86%] overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-[#171717] shadow-[0_24px_60px_-24px_rgba(23,23,23,0.28)]"
              >
                <Image
                  src="/images/clinic/turkey-2.jpeg"
                  alt="Ryan Clinic hair restoration consultation and clinical procedure"
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 1024px) 85vw, 45vw"
                  className="object-cover object-[50%_25%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#171717]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 right-5 text-right text-white">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/80">
                    FUE &amp; Sapphire FUE
                  </p>
                  <p className="text-sm font-semibold">
                    Personalised Clinical Planning
                  </p>
                </div>
              </motion.div>

              {/* Overlapping Clinician Portrait Frame */}
              <motion.div
                initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
                animate={{
                  clipPath: "inset(0% 0% 0% 0%)",
                  transition: { duration: 0.9, ease: EASE, delay: 0.35 },
                }}
                className="absolute bottom-0 left-0 w-[46%] overflow-hidden rounded-[22px] border-[5px] border-[#FFF8F5] bg-white shadow-xl aspect-[4/4.8]"
              >
                <Image
                  src="/images/clinic/dr-pranendra-singh.jpg"
                  alt="Ryan Clinic hair restoration clinician"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 42vw, 22vw"
                  className="object-cover object-top"
                />
              </motion.div>

              {/* Subtle Clinical Guidance Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EASE, delay: 0.55 },
                }}
                className="absolute left-2 top-5 inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-white/95 px-4 py-2 text-xs font-bold text-[#171717] shadow-md backdrop-blur-xs"
              >
                <ShieldCheck className="h-4 w-4 text-[#E30A17]" />
                <span>Individual Clinical Assessment</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
