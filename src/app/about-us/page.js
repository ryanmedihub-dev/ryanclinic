import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  Compass,
  FileText,
  HeartHandshake,
  MapPin,
  MessageSquare,
  Sparkles,
  Stethoscope,
  Target,
} from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import AboutPrinciplesInteractive from "@/components/about/AboutPrinciplesInteractive";
import AboutJourneyAndFaqs from "@/components/about/AboutJourneyAndFaqs";
import {
  ABOUT_US_SEO,
  ABOUT_US_CONTENT,
  ABOUT_US_JSON_LD_SCHEMAS,
} from "@/data/aboutUsData";

export const metadata = {
  title: ABOUT_US_SEO.title,
  description: ABOUT_US_SEO.description,
  alternates: {
    canonical: ABOUT_US_SEO.canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    locale: ABOUT_US_SEO.locale,
    type: "website",
    title: ABOUT_US_SEO.title,
    description: ABOUT_US_SEO.description,
    url: ABOUT_US_SEO.canonicalUrl,
    siteName: ABOUT_US_SEO.siteName,
    images: [
      {
        url: ABOUT_US_SEO.ogImagePath,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: ABOUT_US_SEO.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ABOUT_US_SEO.title,
    description: ABOUT_US_SEO.description,
    images: [
      {
        url: ABOUT_US_SEO.ogImagePath,
        alt: ABOUT_US_SEO.ogImageAlt,
      },
    ],
  },
};

export default function AboutUsPage() {
  const {
    hero,
    story,
    vision,
    mission,
    values,
    approach,
    medicalExpertise,
    quality,
    results,
    transparency,
    access,
    journey,
  } = ABOUT_US_CONTENT;

  const journeyTimeline = [
    {
      step: "01",
      title: "Initial enquiry and consultation booking",
      body: "Start with an enquiry to arrange a consultation, confirm the current clinic location, and review appointment availability.",
      icon: MessageSquare,
    },
    {
      step: "02",
      title: "Medical history and scalp assessment",
      body: "Discuss your medical history, pattern of hair loss, donor quality, and expectations with an appropriately qualified clinician.",
      icon: Stethoscope,
    },
    {
      step: "03",
      title: "Suitability discussion and treatment options",
      body: "Evaluate whether surgery is appropriate. Depending on diagnosis and donor stability, medical management, delaying surgery, or no surgery may be advised.",
      icon: ClipboardCheck,
    },
    {
      step: "04",
      title: "Individual treatment plan and written cost information",
      body: "Consider a personalised plan covering proposed coverage, graft requirements, inclusions, exclusions, and a written estimate before deciding.",
      icon: FileText,
    },
    {
      step: "05",
      title: "Procedure planning and treatment, if clinically appropriate",
      body: "Only where clinically suitable and consented, confirm clinician responsibilities, anaesthesia planning, and treatment execution.",
      icon: Sparkles,
    },
    {
      step: "06",
      title: "Recovery guidance and follow-up",
      body: "Receive individual aftercare instructions, a clear follow-up schedule, and a way to reach your treating team throughout healing.",
      icon: HeartHandshake,
    },
  ];

  return (
    <MotionProvider>
      {ABOUT_US_JSON_LD_SCHEMAS.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          {/* 1 & 2. Shared Editorial InnerPageHero + Visible Breadcrumb (compact desktop height) */}
          <InnerPageHero
            breadcrumbLabel="About Us"
            eyebrow="About Ryan Clinic"
            h1={hero.h1}
            subhead={hero.subhead}
            body={hero.body}
            primaryCta={hero.primaryCta}
            secondaryCta={hero.secondaryCta}
            imageSrc="/images/clinic/team-gallery.jpg"
            imageAlt="Ryan Clinic hair restoration medical team"
            headingId="about-hero-heading"
            compact
          />

          {/* 3, 4 & 5. Our Story + Visual Vision & Mission Editorial Experience */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-14 md:py-24">
            <div className="rc-container">
              {/* 3. Editorial Brand Story Header Split */}
              <div className="grid grid-cols-1 gap-8 border-b border-[#EAEAEA] pb-12 lg:grid-cols-12 lg:items-end lg:gap-12">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <Eyebrow>Brand Story</Eyebrow>
                    <span className="text-[11px] font-bold tracking-[0.2em] text-[#171717]/35">
                      01 / PURPOSE
                    </span>
                  </div>
                  <h2 className="mt-3 max-w-xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                    {story.h2}
                  </h2>
                  <RedLine delay={0.12} className="mt-5 w-16" />
                </div>

                <div className="space-y-4 text-base leading-[1.75] text-[#525252] sm:text-[17px] lg:col-span-6">
                  {story.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              {/* 4. Our Vision & 5. Our Mission — Layered Visual Story Cards */}
              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
                {/* Vision Card (Dark-Ink + Clinic Team Photography) */}
                <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#171717]/10 bg-[#171717] text-white shadow-[0_24px_60px_-36px_rgba(23,23,23,0.55)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0E10]">
                    <Image
                      src="/images/clinic/service-1.jpg"
                      alt="Ryan Clinic clinical team representing medical expertise and patient trust"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/25 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-[#E30A17]"
                    />
                    <div className="absolute inset-x-6 bottom-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#171717]/75 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xs">
                        <Compass
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-[#FF6B73]"
                        />
                        Aspirational Vision
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-3xl font-light italic text-white/45"
                      >
                        01
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                    <div>
                      <h2 className="font-display text-2xl font-extrabold leading-snug text-white sm:text-[26px]">
                        {vision.h2}
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                        {vision.body}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-white/10 pt-5">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                          />
                          Medical Expertise
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                          />
                          Clear Communication
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                          />
                          Responsible Care
                        </span>
                      </div>
                    </div>
                  </div>
                </article>

                {/* Mission Card (Crisp White + Individual Hairline Assessment Photography + Pathway Graphic) */}
                <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white text-[#171717] shadow-[0_24px_60px_-38px_rgba(23,23,23,0.18)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171717]">
                    <Image
                      src="/images/clinic/service-2.jpg"
                      alt="Clinician conducting an individual hairline planning assessment with a patient"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-[#E30A17]"
                    />
                    <div className="absolute inset-x-6 bottom-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#E30A17]/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xs">
                        <Target aria-hidden="true" className="h-3.5 w-3.5" />
                        Patient-First Purpose
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-3xl font-light italic text-white/55"
                      >
                        02
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                    <div>
                      <h2 className="font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-[26px]">
                        {mission.h2}
                      </h2>
                      <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {mission.body}
                      </p>
                    </div>

                    {/* Subtle care-philosophy pathway graphic derived from approved Mission copy */}
                    <div className="mt-7 border-t border-[#EAEAEA] pt-5">
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { step: "01", label: "Assessment" },
                          { step: "02", label: "Informed Plan" },
                          { step: "03", label: "Follow-Up" },
                        ].map((node, idx) => (
                          <div
                            key={node.step}
                            className="relative flex flex-col rounded-xl border border-[#EAEAEA] bg-[#FFF8F5] px-3 py-2.5"
                          >
                            {idx < 2 && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-2 top-1/2 hidden h-px w-2 bg-[#E30A17]/50 sm:block"
                              />
                            )}
                            <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#E30A17]">
                              {node.step}
                            </span>
                            <span className="mt-0.5 text-xs font-bold text-[#171717]">
                              {node.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 6. Values — Editorial Numbered Statements */}
          <section
            aria-labelledby="about-values-heading"
            className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-14 md:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <Eyebrow>Core Values</Eyebrow>
                  <h2
                    id="about-values-heading"
                    className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl"
                  >
                    {values.h2}
                  </h2>
                  <RedLine delay={0.12} className="mt-5 w-16" />
                </div>

                <div className="divide-y divide-[#171717]/15 border-y border-[#171717]/15 lg:col-span-7">
                  {values.items.map((item, idx) => (
                    <div
                      key={item.h3}
                      className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6"
                    >
                      <div className="sm:col-span-2">
                        <span className="font-display text-3xl font-light italic text-[#E30A17]">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="sm:col-span-10">
                        <h3 className="font-display text-xl font-bold text-[#171717] sm:text-2xl">
                          {item.h3}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-[#686868]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 7. Five Defining Principles — Interactive Dark-Ink Showcase */}
          <AboutPrinciplesInteractive />

          {/* 8. Modern Approach — Warm-White Connected Methodology & Labelled Pattern Overview */}
          <section
            aria-labelledby="about-approach-heading"
            className="border-b border-[#EAEAEA] bg-white py-16 md:py-24"
          >
            <div className="rc-container">
              {/* Section Header */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <Eyebrow>Clinical Approach</Eyebrow>
                  <h2
                    id="about-approach-heading"
                    className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl"
                  >
                    {approach.h2}
                  </h2>
                  <RedLine delay={0.12} className="mt-5 w-16" />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-[#525252] sm:text-[17px]">
                    {approach.intro}
                  </p>
                </div>
              </div>

              {/* Connected Editorial Methodology Comparison: FUE & Sapphire FUE */}
              <div className="mt-12 rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-7 sm:p-10">
                <div className="grid grid-cols-1 gap-6 border-b border-[#EAEAEA] pb-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
                      01 · Technique Selection
                    </span>
                    <h3 className="mt-2.5 font-display text-2xl font-extrabold text-[#171717] sm:text-[28px]">
                      {approach.fueBlock.h3}
                    </h3>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-base leading-[1.75] text-[#525252]">
                      {approach.fueBlock.body}
                    </p>
                  </div>
                </div>

                {/* Two Connected Light Methodology Panels with Restrained Line Marks */}
                <div className="mt-8 grid grid-cols-1 divide-y divide-[#EAEAEA] overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white md:grid-cols-2 md:divide-x md:divide-y-0">
                  {/* Panel 1: FUE */}
                  <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E30A17]">
                          Method A · FUE
                        </span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 40 40"
                          fill="none"
                          className="h-9 w-9 text-[#E30A17]"
                        >
                          <circle
                            cx="20"
                            cy="20"
                            r="18"
                            stroke="currentColor"
                            strokeOpacity="0.18"
                            strokeWidth="1.25"
                          />
                          <circle cx="14" cy="20" r="2.2" fill="currentColor" />
                          <circle cx="20" cy="14" r="2.2" fill="currentColor" />
                          <circle cx="26" cy="20" r="2.2" fill="currentColor" />
                          <circle cx="20" cy="26" r="2.2" fill="currentColor" />
                        </svg>
                      </div>
                      <p className="mt-4 font-display text-lg font-bold text-[#171717]">
                        Individual Follicular Unit Harvesting
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                        Focuses on harvesting individual follicular units with
                        careful planning and skilled surgical care.
                      </p>
                    </div>
                    <div className="mt-6 pt-2">
                      <Link
                        href={approach.fueBlock.ctas[0].href}
                        className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                      >
                        {approach.fueBlock.ctas[0].label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Panel 2: Sapphire FUE */}
                  <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E30A17]">
                          Method B · Sapphire FUE
                        </span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 40 40"
                          fill="none"
                          className="h-9 w-9 text-[#E30A17]"
                        >
                          <circle
                            cx="20"
                            cy="20"
                            r="18"
                            stroke="currentColor"
                            strokeOpacity="0.18"
                            strokeWidth="1.25"
                          />
                          <path
                            d="M20 9L27 20L20 31L13 20L20 9Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M20 14V26"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeOpacity="0.55"
                          />
                        </svg>
                      </div>
                      <p className="mt-4 font-display text-lg font-bold text-[#171717]">
                        Sapphire Recipient-Channel Preparation
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                        Uses sapphire instruments to prepare recipient channels
                        as part of an individually planned procedure.
                      </p>
                    </div>
                    <div className="mt-6 pt-2">
                      <Link
                        href={approach.fueBlock.ctas[1].href}
                        className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                      >
                        {approach.fueBlock.ctas[1].label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Distinct Supporting Pattern Overview Band (Light Architectural Strip) */}
              <div className="mt-8 rounded-3xl border border-[#EAEAEA] bg-white p-7 sm:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
                      02 · Individual Patterns
                    </span>
                    <h3 className="mt-2.5 font-display text-2xl font-extrabold text-[#171717]">
                      {approach.patternsBlock.h3}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#525252]">
                      {approach.patternsBlock.body}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={approach.patternsBlock.cta.href}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
                      >
                        {approach.patternsBlock.cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Clean Labelled Pattern Overview Index */}
                  <div className="lg:col-span-6">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        { num: "01", label: "Frontal hairline recession" },
                        { num: "02", label: "Crown thinning" },
                        { num: "03", label: "Male pattern baldness" },
                        {
                          num: "04",
                          label: "Selected female hair-loss conditions",
                        },
                      ].map((pattern) => (
                        <div
                          key={pattern.num}
                          className="flex items-start gap-3 rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/70 px-4 py-4"
                        >
                          <span className="font-display text-xs font-extrabold tracking-widest text-[#E30A17]">
                            {pattern.num}
                          </span>
                          <span className="text-sm font-bold leading-snug text-[#171717]">
                            {pattern.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 9 & 10. Clinical Accountability + Chronological 3-Stage Care Framework */}
          <section className="border-b border-[#EAEAEA] bg-[#FAF5F3] py-16 md:py-24">
            <div className="rc-container">
              {/* Top Asymmetric Editorial Header: Medical Expertise + Team CTA */}
              <div className="grid grid-cols-1 gap-8 border-b border-[#171717]/12 pb-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <Eyebrow>Clinical Accountability</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl">
                    {medicalExpertise.h2}
                  </h2>
                  <RedLine delay={0.12} className="mt-5 w-16" />
                  <p className="mt-5 max-w-2xl text-base leading-[1.75] text-[#525252] sm:text-[17px]">
                    {medicalExpertise.body}
                  </p>
                </div>

                <div className="lg:col-span-5 lg:flex lg:justify-end">
                  <div className="w-full rounded-2xl border border-[#EAEAEA] bg-white p-6 lg:max-w-sm">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#686868]">
                      Treating Clinicians
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                      Ask about clinician qualifications, registrations,
                      training, and roles before your procedure.
                    </p>
                    <Link
                      href={medicalExpertise.cta.href}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                    >
                      {medicalExpertise.cta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Bottom Chronological Care Framework: Commitment to Quality */}
              <div className="mt-12">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-6">
                    <Eyebrow>Clinical Safety</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                      {quality.h2}
                    </h2>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-base leading-relaxed text-[#525252]">
                      {quality.body}
                    </p>
                  </div>
                </div>

                {/* Connected 3-Stage Process Timeline (Strictly derived from approved copy) */}
                <div className="relative mt-10">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-6 right-6 top-5 hidden h-px bg-gradient-to-r from-[#E30A17] via-[#171717]/20 to-[#E30A17] md:block"
                  />
                  <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {[
                      {
                        step: "01",
                        stage: "Before Treatment",
                        summary:
                          "Discuss clinician qualifications, registrations, facility hygiene, anaesthesia planning, and informed consent before deciding.",
                      },
                      {
                        step: "02",
                        stage: "During Treatment",
                        summary:
                          "Confirm clear clinical responsibilities, who performs each part of the procedure, and the team’s emergency arrangements.",
                      },
                      {
                        step: "03",
                        stage: "After Treatment",
                        summary:
                          "Review the follow-up plan and maintain consistent communication with the clinical team throughout recovery.",
                      },
                    ].map((item) => (
                      <li
                        key={item.step}
                        className="relative flex flex-col pt-0 md:pt-11"
                      >
                        <span
                          aria-hidden="true"
                          className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E30A17] bg-white font-display text-xs font-extrabold text-[#E30A17] md:absolute md:left-0 md:top-0 md:mb-0"
                        >
                          {item.step}
                        </span>
                        <div className="flex-1 rounded-2xl border border-[#EAEAEA] bg-white p-6">
                          <h3 className="font-display text-lg font-extrabold text-[#171717]">
                            {item.stage}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                            {item.summary}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>

          {/* 11. Primary Focus: Connected 6-Stage Hair Restoration Journey (Light Editorial Timeline) */}
          <section
            aria-labelledby="about-journey-heading"
            className="border-b border-[#EAEAEA] bg-white py-16 md:py-24"
          >
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <Eyebrow>Patient Pathway</Eyebrow>
                  <h2
                    id="about-journey-heading"
                    className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl"
                  >
                    {journey.h2}
                  </h2>
                  <RedLine delay={0.12} className="mt-5 w-16" />
                </div>
                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-[#525252] sm:text-[17px]">
                    {journey.body}
                  </p>
                </div>
              </div>

              {/* Connected 6-Stage Process Grid (Vertical timeline on mobile, 2x3 connected pathway on desktop) */}
              <div className="relative mt-12">
                {/* Mobile vertical spine */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-[#E30A17] via-[#EAEAEA] to-[#E30A17] md:hidden"
                />

                <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {journeyTimeline.map((stage, idx) => {
                    const StageIcon = stage.icon;
                    const isWarm = idx % 2 === 1;
                    return (
                      <li
                        key={stage.step}
                        className="relative pl-14 md:pl-0"
                      >
                        {/* Mobile timeline node */}
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E30A17] bg-white font-display text-xs font-extrabold text-[#E30A17] md:hidden"
                        >
                          {stage.step}
                        </span>

                        {/* Desktop horizontal connector to next card in row */}
                        {idx % 3 !== 2 && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-6 top-10 hidden h-px w-6 bg-[#E30A17]/35 lg:block"
                          />
                        )}

                        <article
                          className={`flex h-full flex-col justify-between rounded-3xl border border-[#EAEAEA] p-6 sm:p-7 ${
                            isWarm ? "bg-[#FFF8F5]" : "bg-white"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E30A17]/15 bg-white text-[#E30A17]">
                                <StageIcon
                                  aria-hidden="true"
                                  className="h-5 w-5"
                                />
                              </span>
                              <span className="hidden font-display text-2xl font-light italic text-[#E30A17]/40 md:inline">
                                {stage.step}
                              </span>
                            </div>

                            <h3 className="mt-5 font-display text-lg font-extrabold leading-snug text-[#171717] sm:text-xl">
                              {stage.title}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                              {stage.body}
                            </p>
                          </div>

                          <div
                            aria-hidden="true"
                            className="mt-6 flex items-center gap-2 border-t border-[#EAEAEA] pt-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#686868]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E30A17]" />
                            Stage {stage.step} of 06
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <p className="mt-8 rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5] px-5 py-4 text-xs leading-relaxed text-[#525252] sm:text-sm">
                <strong className="font-bold text-[#171717]">
                  Individual clinical assessment:
                </strong>{" "}
                Not every visitor is eligible for hair transplant surgery, and
                the sequence of care is not identical for every patient.
                Suitability and treatment decisions depend on individual
                clinical evaluation.
              </p>
            </div>
          </section>

          {/* 12. Supporting Area: Results & Evidence, Cost Planning, and Clinic Access */}
          <section className="border-b border-[#EAEAEA] bg-[#FAF5F3] py-16 md:py-24">
            <div className="rc-container space-y-8">
              {/* Supporting Panel 1: Results & Evidence */}
              <div className="rounded-3xl border border-[#EAEAEA] bg-white p-7 sm:p-10">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <Eyebrow>Evidence &amp; Expectations</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                      {results.h2}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#525252]">
                      {results.body}
                    </p>
                  </div>
                  <div className="lg:col-span-5 lg:flex lg:justify-end">
                    <Link
                      href={results.cta.href}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#171717] px-6 py-4 text-center text-sm font-semibold leading-snug text-white transition-colors hover:bg-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 sm:w-auto sm:max-w-[340px]"
                    >
                      <span>{results.cta.label}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0"
                      />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Supporting Panels 2 & 3: Cost Planning + Clinic Access */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <article className="flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-white p-7 sm:p-9 lg:col-span-6">
                  <div>
                    <Eyebrow>Cost Clarity</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                      {transparency.h2}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#525252]">
                      {transparency.body}
                    </p>
                  </div>
                  <div className="mt-8 border-t border-[#EAEAEA] pt-6">
                    <Link
                      href={transparency.cta.href}
                      className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                    >
                      {transparency.cta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </article>

                <article className="flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-white p-7 sm:p-9 lg:col-span-6">
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin
                        aria-hidden="true"
                        className="h-4 w-4 text-[#E30A17]"
                      />
                      <Eyebrow>National Access</Eyebrow>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                      {access.h2}
                    </h2>
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-[#525252]">
                      {access.paragraphs.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3 border-t border-[#EAEAEA] pt-6">
                    {access.ctas.map((cta, idx) => (
                      <Link
                        key={cta.label}
                        href={cta.href}
                        className={
                          idx === 0
                            ? "inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
                            : "inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                        }
                      >
                        {cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 13. 11 Approved FAQs, Final CTA & Medical Disclaimer */}
          <AboutJourneyAndFaqs />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
