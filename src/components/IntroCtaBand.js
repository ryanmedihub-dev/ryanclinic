"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calculator } from "lucide-react";
import { INTRO_CTA_DATA } from "@/data/homeData";
import { Reveal, RedLine, Eyebrow } from "@/components/motion/Reveal";

export default function IntroCtaBand() {
  return (
    <section
      aria-labelledby="intro-cta-heading"
      className="bg-white py-16 sm:py-20 border-b border-[#EAEAEA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-8">
            <Eyebrow>{INTRO_CTA_DATA.eyebrow}</Eyebrow>

            <h2
              id="intro-cta-heading"
              className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#171717] sm:text-4xl"
            >
              {INTRO_CTA_DATA.heading}{" "}
              <span className="text-[#E30A17]">
                {INTRO_CTA_DATA.headingAccent}
              </span>
            </h2>

            <RedLine delay={0.15} className="mt-5 w-16" />

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#686868]">
              {INTRO_CTA_DATA.body}
            </p>
          </Reveal>

          <Reveal delay={0.15} className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={INTRO_CTA_DATA.primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-7 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(227,10,23,0.75)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
            >
              {INTRO_CTA_DATA.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <Link
              href={INTRO_CTA_DATA.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-[#FFF8F5] px-7 py-4 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
            >
              <Calculator className="h-4 w-4 text-[#E30A17]" />
              {INTRO_CTA_DATA.secondaryCta.label}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
