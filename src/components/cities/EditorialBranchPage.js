"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Navigation,
  Phone,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";
import { ACTIVE_BRANCHES, SITE_CONTACT } from "@/data/siteConfig";
import { DELHI_CLINIC_DATA } from "@/data/homeData";
import { openConsultationPopup } from "@/lib/whatsappConsultation";
import { EASE, VIEWPORT } from "@/lib/motion";

const BRANCH_VISUALS = {
  "hair-transplant-in-delhi": {
    heroImg: "/images/branches/delhi.webp",
    heroAlt: "Ryan Clinic hair restoration centre in Delhi Pitampura",
  },
  "hair-transplant-in-mumbai": {
    heroImg: "/images/branches/mumbai.webp",
    heroAlt: "Ryan Clinic hair restoration centre in Mumbai Andheri West",
  },
  "hair-transplant-in-hyderabad": {
    heroImg: "/images/branches/hyderabad.webp",
    heroAlt: "Ryan Clinic hair restoration centre in Hyderabad Banjara Hills",
  },
  "hair-transplant-in-gurgaon": {
    heroImg: "/images/clinic/team-gallery.jpg",
    heroAlt: "Ryan Clinic hair restoration clinical team serving Gurgaon consultations",
  },
  "hair-transplant-in-noida": {
    heroImg: "/images/clinic/service-1.jpg",
    heroAlt: "Ryan Clinic hair restoration clinical team serving Noida consultations",
  },
};

function getLocationMeta(slug, cityName) {
  const branch = ACTIVE_BRANCHES.find(
    (b) =>
      b.href === `/${slug}` ||
      b.name.toLowerCase() === cityName.toLowerCase()
  );
  const isDelhi = cityName.toLowerCase() === "delhi";

  if (isDelhi) {
    return {
      centreName: DELHI_CLINIC_DATA.centreName,
      address: branch?.address || DELHI_CLINIC_DATA.address,
      hours: `${DELHI_CLINIC_DATA.hours} (7 days a week)`,
      mapsHref: DELHI_CLINIC_DATA.mapsHref,
      mapEmbedSrc: DELHI_CLINIC_DATA.mapEmbedSrc,
    };
  }

  const address = branch?.address || `${cityName}, India`;
  const query = encodeURIComponent(`Ryan Clinic ${address}`);
  return {
    centreName: `Ryan Clinic — ${cityName}`,
    address,
    hours: null,
    mapsHref: `https://maps.google.com/?q=${query}`,
    mapEmbedSrc: `https://maps.google.com/maps?q=${query}&t=&z=14&ie=UTF8&iwloc=&output=embed`,
  };
}

export default function EditorialBranchPage({ data, jsonLdSchemas }) {
  const [mapFailed, setMapFailed] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const visuals =
    BRANCH_VISUALS[data.slug] || BRANCH_VISUALS["hair-transplant-in-delhi"];
  const location = getLocationMeta(data.slug, data.cityName);

  const revealProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT,
          transition: { duration: 0.55, delay, ease: EASE },
        };

  const choosingBlock = data.choosingClinic ? (
    <section className="relative overflow-hidden border-b border-[#EFECEC] bg-white py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#E30A17]/[0.04] blur-3xl"
      />
      <div className="rc-container relative">
        <motion.div
          {...revealProps(0)}
          className="rounded-3xl border border-[#F3E4E4] p-8 shadow-[0_24px_60px_-42px_rgba(227,10,23,0.16)] sm:p-11"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #FFFFFF 0%, #FFF9F8 60%, #FFF2F1 100%)",
          }}
        >
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>{data.choosingClinic.eyebrow}</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                {data.choosingClinic.h2}
              </h2>
              <RedLine delay={0.1} className="mt-5 w-14" />
              <p className="mt-5 max-w-3xl text-base leading-[1.82] text-[#4A4A4A] sm:text-[17px]">
                {data.choosingClinic.body}
              </p>
            </div>
            {data.choosingClinic.ctas?.length > 0 && (
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                {data.choosingClinic.ctas.map((cta) => (
                  <Link
                    key={cta.label}
                    href={cta.href}
                    className={
                      cta.primary
                        ? "inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-12px_rgba(227,10,23,0.65)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#B90812]"
                        : "inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17] hover:text-[#E30A17]"
                    }
                  >
                    {cta.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  ) : null;

  return (
    <MotionProvider>
      {jsonLdSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          {/* 1. Location-Specific Full-Screen Editorial Hero */}
          <InnerPageHero
            breadcrumbLabel={data.breadcrumbLabel}
            eyebrow={data.eyebrow}
            h1={data.hero.h1}
            subhead={data.hero.subhead}
            body={data.hero.body}
            primaryCta={data.hero.primaryCta}
            secondaryCta={data.hero.secondaryCta}
            imageSrc={visuals.heroImg}
            imageAlt={visuals.heroAlt}
            headingId={`${data.slug}-hero-heading`}
            compact
          />

          {/* 2. Branch Introduction & Luminous Floating Key Facts Ledger */}
          <section className="relative overflow-hidden border-b border-[#EFECEC] bg-white py-20 lg:py-28">
            {/* Subtle architectural dot-grid accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-64 w-64 opacity-[0.22]"
              style={{
                backgroundImage:
                  "radial-gradient(#E30A17 1px, transparent 1px)",
                backgroundSize: "16px 16px",
                maskImage:
                  "radial-gradient(circle at top right, black 10%, transparent 72%)",
                WebkitMaskImage:
                  "radial-gradient(circle at top right, black 10%, transparent 72%)",
              }}
            />

            <div className="rc-container relative">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <motion.div {...revealProps(0)} className="lg:col-span-7">
                  <Eyebrow>{data.overview.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                    {data.overview.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-6 w-14" />
                  <div className="mt-7 space-y-5 text-base leading-[1.82] text-[#4A4A4A] sm:text-[17px]">
                    {data.overview.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </motion.div>

                <motion.div {...revealProps(0.12)} className="lg:col-span-5">
                  <div className="relative rounded-3xl border border-[#EFECEC] bg-white p-7 shadow-[0_28px_70px_-42px_rgba(23,23,23,0.18)] sm:p-8">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] rounded-t-3xl bg-gradient-to-r from-[#E30A17] via-[#FF7A82] to-transparent"
                    />
                    <div className="flex items-center justify-between gap-3 pb-4">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E30A17]">
                        At a Glance · {data.cityName}
                      </p>
                      {/* Animated custom SVG compass emblem */}
                      <motion.svg
                        aria-hidden="true"
                        viewBox="0 0 32 32"
                        fill="none"
                        className="h-7 w-7 text-[#E30A17]"
                        animate={
                          prefersReducedMotion ? undefined : { rotate: 360 }
                        }
                        transition={{
                          duration: 28,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                        <circle
                          cx="16"
                          cy="16"
                          r="13"
                          stroke="currentColor"
                          strokeOpacity="0.22"
                          strokeWidth="1.25"
                          strokeDasharray="3 3"
                        />
                        <circle cx="16" cy="16" r="2.5" fill="currentColor" />
                        <path
                          d="M16 4V8M16 24V28M4 16H8M24 16H28"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                        />
                      </motion.svg>
                    </div>
                    <dl className="divide-y divide-[#F2EEEE] border-t border-[#F2EEEE]">
                      {data.overview.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                        >
                          <dt className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#686868] sm:col-span-5">
                            {item.label}
                          </dt>
                          <dd className="font-display text-sm font-bold text-[#171717] sm:col-span-7 sm:text-[15px]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 3. Clinic Experience + Why Choose This Branch (Layered Depth Photo + Interactive Ledger) */}
          <section
            className="relative overflow-hidden border-b border-[#EFECEC] py-20 lg:py-28"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #FFFFFF 0%, #FFF9F8 50%, #FFFFFF 100%)",
            }}
          >
            <div className="rc-container relative">
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
                <motion.div
                  {...revealProps(0)}
                  className="lg:sticky lg:top-28 lg:col-span-5"
                >
                  <Eyebrow>{data.whyConsider.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.whyConsider.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-14" />
                  {data.whyConsider.intro && (
                    <p className="mt-5 text-base leading-relaxed text-[#525252]">
                      {data.whyConsider.intro}
                    </p>
                  )}

                  {/* Layered Depth Illusion Photograph Frame */}
                  <figure className="group relative mt-8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-3 -right-3 inset-0 rounded-2xl border border-[#E30A17]/20 bg-[#FFF3F2] transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
                    />
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#EFECEC] bg-white shadow-[0_22px_50px_-34px_rgba(23,23,23,0.22)]">
                      <Image
                        src="/images/clinic/service-2.jpg"
                        alt={`Hairline and scalp planning consultation at Ryan Clinic ${data.cityName}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <figcaption className="relative mt-5 text-xs font-medium text-[#686868]">
                      Individual scalp assessment and hairline planning at Ryan
                      Clinic.
                    </figcaption>
                  </figure>

                  {data.whyConsider.cta && (
                    <div className="mt-7">
                      <Link
                        href={data.whyConsider.cta.href}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgba(227,10,23,0.65)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#B90812]"
                      >
                        {data.whyConsider.cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </motion.div>

                <ol className="divide-y divide-[#171717]/10 border-y border-[#171717]/12 lg:col-span-7">
                  {data.whyConsider.items.map((item, idx) => (
                    <motion.li
                      key={item.h3}
                      {...revealProps(idx * 0.06)}
                      className="group grid grid-cols-1 gap-3 px-2 py-8 transition-colors duration-200 hover:bg-white sm:grid-cols-12 sm:gap-6 sm:px-4"
                    >
                      <div className="sm:col-span-2">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E30A17]/20 bg-[#FFF7F7] font-display text-sm font-extrabold text-[#E30A17] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#E30A17] group-hover:text-white">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="sm:col-span-10">
                        <h3 className="font-display text-xl font-bold text-[#171717] transition-colors group-hover:text-[#E30A17] sm:text-2xl">
                          {item.h3}
                        </h3>
                        <p className="mt-2.5 text-base leading-[1.78] text-[#4A4A4A]">
                          {item.body}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* 4. Treatments Available + Light Architectural Method Comparison + Suitability */}
          <section className="border-b border-[#EFECEC] bg-white py-20 lg:py-28">
            <div className="rc-container">
              <motion.div
                {...revealProps(0)}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end"
              >
                <div className="lg:col-span-7">
                  <Eyebrow>{data.treatments.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                    {data.treatments.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-14" />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-[#525252]">
                    {data.treatments.intro}
                  </p>
                </div>
              </motion.div>

              {/* Alternating Blush & Pale Blue-Gray Interactive Treatment Cards */}
              <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-2">
                {data.treatments.items.map((item, idx) => {
                  const isBlush = [0, 3].includes(idx);
                  return (
                    <motion.div key={item.h3} {...revealProps(idx * 0.06)}>
                      <Link
                        href={item.href}
                        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E30A17]/45 hover:shadow-[0_24px_50px_-30px_rgba(227,10,23,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] sm:p-7 ${
                          isBlush
                            ? "border-[#F3E2E2] bg-[#FFF7F7]"
                            : "border-[#E2E8F0] bg-[#F5F8FB]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17] transition-transform duration-300 group-hover:scale-x-100"
                        />
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E30A17]">
                              0{idx + 1}
                            </span>
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#525252] ring-1 ring-black/5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-[#E30A17] group-hover:text-white">
                              <ArrowRight aria-hidden="true" className="h-4 w-4" />
                            </span>
                          </div>
                          <h3 className="mt-4 font-display text-xl font-extrabold text-[#171717] transition-colors group-hover:text-[#E30A17]">
                            {item.h3}
                          </h3>
                          <p className="mt-2.5 text-sm leading-[1.78] text-[#4A4A4A] sm:text-[15px]">
                            {item.body}
                          </p>
                        </div>
                        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-black/[0.06] pt-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717] transition-colors group-hover:text-[#E30A17]">
                          {item.ctaLabel}
                          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Optional Method Comparison — Luminous White-to-Blush Grid Band */}
              {data.comparison && (
                <motion.div
                  {...revealProps(0.08)}
                  className="relative mt-12 overflow-hidden rounded-3xl border border-[#F3E2E2] p-7 shadow-[0_20px_50px_-38px_rgba(227,10,23,0.16)] sm:p-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #FFFFFF 0%, #FFF9F7 55%, #FDF0EE 100%)",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.04]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(23,23,23,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.45) 1px, transparent 1px)",
                      backgroundSize: "48px 48px",
                    }}
                  />
                  <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-5">
                      <Eyebrow>{data.comparison.eyebrow}</Eyebrow>
                      <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                        {data.comparison.h2}
                      </h2>
                    </div>
                    <div className="lg:col-span-7">
                      <p className="text-base leading-[1.8] text-[#4A4A4A]">
                        {data.comparison.body}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Suitability — Layered Consultation Portrait + Editorial Copy */}
              <div className="mt-16 grid grid-cols-1 items-center gap-12 border-t border-[#171717]/10 pt-16 lg:grid-cols-12 lg:gap-16">
                <motion.figure
                  {...revealProps(0)}
                  className="group relative order-2 lg:order-1 lg:col-span-5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 -left-3 inset-0 rounded-2xl border border-[#E2E8F0] bg-[#F5F8FB] transition-transform duration-500 group-hover:-translate-x-1 group-hover:translate-y-1"
                  />
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EFECEC] bg-white shadow-[0_22px_50px_-34px_rgba(23,23,23,0.2)]">
                    <Image
                      src="/images/clinic/service-3.jpg"
                      alt={`Doctor conducting scalp suitability assessment for ${data.cityName} patients`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="relative mt-5 text-xs text-[#686868]">
                    Candidacy is confirmed only after direct scalp and donor
                    evaluation.
                  </figcaption>
                </motion.figure>

                <motion.div
                  {...revealProps(0.1)}
                  className="order-1 lg:order-2 lg:col-span-7"
                >
                  <Eyebrow>{data.suitability.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                    {data.suitability.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-14" />
                  <div className="mt-5 space-y-4 text-base leading-[1.82] text-[#4A4A4A] sm:text-[17px]">
                    {data.suitability.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {data.suitability.cta && (
                    <div className="mt-6">
                      <Link
                        href={data.suitability.cta.href}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] underline-offset-4 hover:underline"
                      >
                        {data.suitability.cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </section>

          {/* 5. Cost Guidance & Illustrative Arithmetic (Pure White Surface + Soft Blush Accent) */}
          <section
            className="border-b border-[#EFECEC] py-20 lg:py-28"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #FFFDFC 0%, #FFF7F6 100%)",
            }}
          >
            <div className="rc-container">
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
                <motion.div {...revealProps(0)} className="lg:col-span-6">
                  <Eyebrow>{data.cost.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.cost.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-14" />
                  <p className="mt-6 text-base leading-[1.82] text-[#4A4A4A] sm:text-[17px]">
                    {data.cost.intro}
                  </p>
                  {data.cost.extraBlock && (
                    <div className="mt-7 border-l-2 border-[#E30A17] pl-5">
                      <h3 className="font-display text-lg font-bold text-[#171717]">
                        {data.cost.extraBlock.h3}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {data.cost.extraBlock.body}
                      </p>
                    </div>
                  )}
                </motion.div>

                <motion.div {...revealProps(0.1)} className="lg:col-span-6">
                  <div className="overflow-hidden rounded-3xl border border-[#F0E4E4] bg-white shadow-[0_26px_64px_-38px_rgba(23,23,23,0.18)]">
                    <div
                      aria-hidden="true"
                      className="h-1 w-full bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17]"
                    />
                    <div className="p-7 sm:p-9">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#B90812]">
                        <Info aria-hidden="true" className="h-3.5 w-3.5" />
                        Illustrative Arithmetic Only
                      </span>
                      <h3 className="mt-4 font-display text-xl font-extrabold text-[#171717]">
                        {data.cost.examplesH3}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#4A4A4A]">
                        {data.cost.examplesBody}
                      </p>
                      <p className="mt-5 border-t border-[#F0ECEA] pt-4 text-xs leading-relaxed text-[#686868] sm:text-sm">
                        {data.cost.examplesNote}
                      </p>
                      <div className="mt-7 flex flex-wrap gap-3">
                        <Link
                          href={data.cost.primaryCta.href}
                          className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-12px_rgba(227,10,23,0.65)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#B90812]"
                        >
                          {data.cost.primaryCta.label}
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                        <Link
                          href={data.cost.secondaryCta.href}
                          className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17] hover:text-[#E30A17]"
                        >
                          {data.cost.secondaryCta.label}
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 6. Doctors & Before/After Results (Layered Editorial Feature) */}
          <section className="border-b border-[#EFECEC] bg-white py-20 lg:py-28">
            <div className="rc-container">
              <div className="grid grid-cols-1 items-center gap-12 border-b border-[#171717]/10 pb-16 lg:grid-cols-12 lg:gap-14">
                <motion.div {...revealProps(0)} className="lg:col-span-6">
                  <Eyebrow>{data.doctors.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.doctors.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-14" />
                  <div className="mt-6 space-y-4 text-base leading-[1.82] text-[#4A4A4A]">
                    {data.doctors.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div className="mt-7">
                    <Link
                      href={data.doctors.cta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-12px_rgba(227,10,23,0.6)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#B90812]"
                    >
                      {data.doctors.cta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>

                <motion.figure
                  {...revealProps(0.1)}
                  className="group relative lg:col-span-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 -right-3 inset-0 rounded-2xl border border-[#F3E2E2] bg-[#FFF7F7] transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
                  />
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#EFECEC] bg-white shadow-[0_24px_54px_-34px_rgba(23,23,23,0.22)]">
                    <Image
                      src="/images/clinic/team-gallery.jpg"
                      alt="Ryan Clinic hair restoration medical team"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="relative mt-5 text-xs text-[#686868]">
                    Clinician qualifications, registrations, and surgical roles
                    are confirmed during consultation.
                  </figcaption>
                </motion.figure>
              </div>

              {/* Before & After Results Editorial Lead */}
              <motion.div
                {...revealProps(0.06)}
                className="grid grid-cols-1 items-end gap-8 pt-16 lg:grid-cols-12"
              >
                <div className="lg:col-span-8">
                  <Eyebrow>{data.results.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#171717] sm:text-3xl">
                    {data.results.h2}
                  </h2>
                  <p className="mt-4 max-w-3xl text-base leading-[1.8] text-[#4A4A4A]">
                    {data.results.body}
                  </p>
                </div>
                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <Link
                    href={data.results.cta.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17] hover:text-[#E30A17]"
                  >
                    {data.results.cta.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Choosing Clinic (Delhi & Mumbai placement) */}
          {data.choosingClinic?.placement === "beforeJourney" && choosingBlock}

          {/* 7. Interactive Treatment Journey Progression (Pure White & Soft Blush Progress Track) */}
          <section className="relative overflow-hidden border-b border-[#EFECEC] bg-white py-20 lg:py-28">
            <div className="rc-container">
              <motion.div
                {...revealProps(0)}
                className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
              >
                <div className="max-w-2xl">
                  <Eyebrow>{data.journey.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                    {data.journey.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-14" />
                </div>
                <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#F3E2E2] bg-[#FFF7F7] px-4 py-2 text-xs font-bold text-[#B90812] lg:self-auto">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                  Hover or tap any stage to highlight
                </span>
              </motion.div>

              <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.journey.steps.map((step, idx) => {
                  const isActive = activeStage === idx;
                  return (
                    <motion.li
                      key={step.h3}
                      {...revealProps(idx * 0.05)}
                      onMouseEnter={() => setActiveStage(idx)}
                      onClick={() => setActiveStage(idx)}
                      className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${
                        isActive
                          ? "border-[#E30A17]/40 bg-[#FFF8F7] shadow-[0_22px_48px_-30px_rgba(227,10,23,0.2)]"
                          : "border-[#EFECEC] bg-white hover:border-[#E30A17]/25"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17] transition-transform duration-300 origin-left ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-full font-display text-xs font-extrabold transition-colors duration-300 ${
                            isActive
                              ? "bg-[#E30A17] text-white"
                              : "border border-[#E30A17]/25 bg-[#FFF7F7] text-[#E30A17]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#686868]">
                          Stage 0{idx + 1} / 0{data.journey.steps.length}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-extrabold leading-snug text-[#171717] sm:text-xl">
                        {step.h3}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.78] text-[#4A4A4A] sm:text-[15px]">
                        {step.body}
                      </p>
                    </motion.li>
                  );
                })}
              </ol>
            </div>
          </section>

          {/* 8. Recovery & Clinical Risks — Luminous 2-Column Hairline Split */}
          <section
            className="border-b border-[#EFECEC] py-20 lg:py-28"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #FFFFFF 0%, #FFF9F8 100%)",
            }}
          >
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-[#171717]/10">
                <motion.div
                  {...revealProps(0)}
                  className="lg:col-span-6 lg:pr-12"
                >
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                    <Eyebrow>{data.recovery.eyebrow}</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#171717] sm:text-3xl">
                    {data.recovery.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-[1.8] text-[#4A4A4A]">
                    {data.recovery.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {data.recovery.subBlock && (
                    <div className="mt-7 border-l-2 border-[#E30A17] pl-5">
                      <h3 className="font-display text-base font-bold text-[#171717]">
                        {data.recovery.subBlock.h3}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
                        {data.recovery.subBlock.body}
                      </p>
                    </div>
                  )}
                </motion.div>

                <motion.div
                  {...revealProps(0.1)}
                  className="lg:col-span-6 lg:pl-12"
                >
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <ShieldAlert aria-hidden="true" className="h-4 w-4" />
                    <Eyebrow>{data.risks.eyebrow}</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#171717] sm:text-3xl">
                    {data.risks.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-[1.8] text-[#4A4A4A]">
                    {data.risks.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 9. Visit Ryan Clinic & Full-Height Interactive Map */}
          <section className="border-b border-[#EFECEC] bg-white py-20 lg:py-28">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
                <motion.div
                  {...revealProps(0)}
                  className="flex flex-col justify-between lg:col-span-5"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[#E30A17]">
                      <MapPin aria-hidden="true" className="h-4 w-4" />
                      <Eyebrow>{data.visit.eyebrow}</Eyebrow>
                    </div>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                      {data.visit.h2}
                    </h2>
                    <RedLine delay={0.1} className="mt-5 w-14" />

                    <dl className="mt-6 divide-y divide-[#F0ECEA] border-y border-[#F0ECEA] text-sm">
                      <div className="py-3.5">
                        <dt className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#686868]">
                          Clinic Address
                        </dt>
                        <dd className="mt-1 font-semibold leading-relaxed text-[#171717]">
                          {location.address}
                        </dd>
                      </div>
                      {location.hours && (
                        <div className="py-3.5">
                          <dt className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#686868]">
                            Hours
                          </dt>
                          <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold text-[#171717]">
                            <Clock
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-[#E30A17]"
                            />
                            {location.hours}
                          </dd>
                        </div>
                      )}
                      <div className="py-3.5">
                        <dt className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#686868]">
                          Appointment Desk
                        </dt>
                        <dd className="mt-1">
                          <a
                            href={SITE_CONTACT.phoneHref}
                            className="inline-flex items-center gap-1.5 font-bold text-[#171717] transition-colors hover:text-[#E30A17]"
                          >
                            <Phone
                              aria-hidden="true"
                              className="h-3.5 w-3.5 text-[#E30A17]"
                            />
                            {SITE_CONTACT.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 space-y-3.5 text-sm leading-[1.78] text-[#4A4A4A] sm:text-[15px]">
                      {data.visit.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    {data.visit.subBlock && (
                      <div className="mt-5 border-l-2 border-[#E30A17] pl-4">
                        <h3 className="font-display text-sm font-bold text-[#171717]">
                          {data.visit.subBlock.h3}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#525252] sm:text-sm">
                          {data.visit.subBlock.body}
                        </p>
                      </div>
                    )}

                    {data.visit.notice && (
                      <p className="mt-5 text-xs leading-relaxed text-[#686868]">
                        {data.visit.notice}
                      </p>
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                      openConsultationPopup({
                        branch: data.cityName,
                        source: "branch-page-cta",
                      })
                    }
                      className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-12px_rgba(227,10,23,0.65)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#B90812]"
                    >
                      Book Clinic Visit
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <a
                      href={location.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/15 bg-white px-5 py-3 text-sm font-bold text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17] hover:text-[#E30A17]"
                    >
                      <Navigation
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#E30A17]"
                      />
                      Get Directions
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  {...revealProps(0.1)}
                  className="flex flex-col lg:col-span-7"
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white shadow-[0_24px_56px_-36px_rgba(23,23,23,0.18)]">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0ECEA] px-6 py-4">
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold text-[#171717]">
                          {location.centreName}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#525252]">
                          {location.address}
                        </p>
                      </div>
                      <a
                        href={location.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FFF8F7] px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                      >
                        <span>Open in Maps</span>
                        <ExternalLink
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-[#E30A17]"
                        />
                      </a>
                    </div>

                    <div className="relative aspect-[16/11] w-full bg-[#FAF6F4] sm:aspect-[16/10] lg:min-h-[420px] lg:flex-1 lg:aspect-auto">
                      {!mapFailed ? (
                        <iframe
                          title={`${location.centreName} Location Map`}
                          src={location.mapEmbedSrc}
                          className="absolute inset-0 h-full w-full border-0"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          onError={() => setMapFailed(true)}
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                          <p className="text-sm font-bold text-[#171717]">
                            Unable to load embedded map.
                          </p>
                          <a
                            href={location.mapsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#E30A17] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#B90812]"
                          >
                            Open in Google Maps
                            <ExternalLink
                              aria-hidden="true"
                              className="h-3.5 w-3.5"
                            />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Other Ryan Clinic Branches Strip */}
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0ECEA] pt-8">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#686868]">
                  Other Ryan Clinic Locations in India
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {ACTIVE_BRANCHES.filter(
                    (b) => b.href !== `/${data.slug}`
                  ).map((branch) => (
                    <Link
                      key={branch.href}
                      href={branch.href}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FFF8F7] px-4 py-2 text-xs font-bold text-[#171717] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                    >
                      <MapPin
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#E30A17] transition-colors group-hover:text-white"
                      />
                      <span>{branch.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Choosing Clinic (Hyderabad, Gurgaon & Noida placement) */}
          {data.choosingClinic?.placement === "afterVisit" && choosingBlock}

          {/* Optional Pre-FAQ Consultation Band (Mumbai) — Pure White Light Theme */}
          {data.preFaqCta && (
            <section className="border-b border-[#EFECEC] bg-white py-16 lg:py-20">
              <div className="rc-container">
                <div className="grid grid-cols-1 items-end gap-8 border-l-2 border-[#E30A17] pl-6 lg:grid-cols-12 lg:pl-8">
                  <div className="lg:col-span-8">
                    <Eyebrow>{data.preFaqCta.eyebrow}</Eyebrow>
                    <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                      {data.preFaqCta.h2}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#525252]">
                      {data.preFaqCta.body}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                    <Link
                      href={data.preFaqCta.primaryCta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812]"
                    >
                      {data.preFaqCta.primaryCta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <Link
                      href={data.preFaqCta.secondaryCta.href}
                      className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                    >
                      {data.preFaqCta.secondaryCta.label}
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 10. Branch-Specific FAQs (Sticky 2-Col Homepage FAQ System) */}
          <CityFaqAccordion
            eyebrow={data.faqs.eyebrow}
            groups={data.faqs.groups}
            citySlug={data.slug}
          />

          {/* 11. Unified Final Consultation CTA */}
          <PremiumConsultationCta
            eyebrow={data.finalCta.eyebrow}
            heading={data.finalCta.heading}
            body={data.finalCta.body}
            ctaLabel={data.finalCta.primaryCta.label}
            ctaHref={data.finalCta.primaryCta.href}
            secondaryLabel={data.finalCta.secondaryCta.label}
            secondaryHref={data.finalCta.secondaryCta.href}
            disclaimer={data.finalCta.disclaimer}
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
