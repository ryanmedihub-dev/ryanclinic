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
  ShieldCheck,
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
import { buildPageMetadata } from "@/lib/seo";
import {
  ABOUT_US_SEO,
  ABOUT_US_CONTENT,
  ABOUT_US_JSON_LD_SCHEMAS,
} from "@/data/aboutUsData";

export const metadata = buildPageMetadata({
  title: ABOUT_US_SEO.title,
  description: ABOUT_US_SEO.description,
  canonicalPath: ABOUT_US_SEO.canonicalUrl,
  ogImagePath: ABOUT_US_SEO.ogImagePath,
  ogImageAlt: ABOUT_US_SEO.ogImageAlt,
});

const BRANCH_SHOWCASE_IMAGES = [
  {
    src: "/images/branches/delhi.webp",
    alt: "Ryan Clinic hair restoration centre in Delhi",
    label: "Delhi",
  },
  {
    src: "/images/branches/mumbai.webp",
    alt: "Ryan Clinic hair restoration centre in Mumbai",
    label: "Mumbai",
  },
  {
    src: "/images/branches/hyderabad.webp",
    alt: "Ryan Clinic hair restoration centre in Hyderabad",
    label: "Hyderabad",
  },
];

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
          {/* 1. Hero — Full-Viewport Editorial Brand Opening */}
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

          {/* 2. Brand Story — Asymmetric Editorial Text + Feature Clinic Photography */}
          <section
            aria-labelledby="about-story-heading"
            className="border-b border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24"
          >
            <div className="rc-container">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <Eyebrow>Brand Story</Eyebrow>
                    <span className="text-[11px] font-bold tracking-[0.2em] text-[#171717]/35">
                      01 / PURPOSE
                    </span>
                  </div>
                  <h2
                    id="about-story-heading"
                    className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]"
                  >
                    {story.h2}
                  </h2>
                  <RedLine delay={0.12} className="mt-5 w-16" />
                  <div className="mt-6 space-y-4 text-base leading-[1.78] text-[#525252] sm:text-[17px]">
                    {story.paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-white shadow-[0_26px_60px_-38px_rgba(23,23,23,0.28)]">
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#171717]">
                      <Image
                        src="/images/clinic/service-1.jpg"
                        alt="Ryan Clinic clinical team representing medical expertise and patient trust"
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEAEA] bg-white px-6 py-4">
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#171717]">
                        Personalised Follicular Hair Restoration
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                        />
                        FUE &amp; Sapphire FUE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3 & 4. Vision & Mission — Visually Distinct Asymmetric Editorial Split */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
                {/* Vision — Bold Typographic Burgundy-Ink Manifesto Panel */}
                <article
                  className="relative flex flex-col justify-between overflow-hidden rounded-[28px] p-8 text-white shadow-[0_28px_64px_-38px_rgba(95,10,20,0.65)] sm:p-10 lg:col-span-7"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #171717 0%, #261014 52%, #5F0A14 100%)",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 font-display text-[170px] font-extrabold leading-none text-white/[0.04] select-none"
                  >
                    01
                  </div>

                  <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-xs">
                      <Compass
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#FF7A82]"
                      />
                      Aspirational Vision
                    </span>

                    <h2 className="mt-6 max-w-xl font-display text-2xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-3xl lg:text-[34px]">
                      {vision.h2}
                    </h2>
                    <span
                      aria-hidden="true"
                      className="mt-5 block h-[3px] w-14 rounded-full bg-[#E30A17]"
                    />
                    <p className="mt-5 max-w-xl text-base leading-[1.8] text-white/85 sm:text-[17px]">
                      {vision.body}
                    </p>
                  </div>

                  <div className="relative mt-9 border-t border-white/15 pt-5">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/70">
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
                </article>

                {/* Mission — Complementary Warm-Alabaster Panel with Consultation Photography */}
                <article className="flex flex-col overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-[#FAF6F4] text-[#171717] lg:col-span-5">
                  <div className="relative h-48 w-full overflow-hidden bg-[#171717]">
                    <Image
                      src="/images/clinic/service-2.jpg"
                      alt="Clinician conducting an individual hairline planning assessment with a patient"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
                    />
                    <span className="absolute bottom-3.5 left-5 inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                      <Target aria-hidden="true" className="h-3.5 w-3.5" />
                      Patient-First Purpose
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h2 className="font-display text-xl font-extrabold leading-snug text-[#171717] sm:text-2xl">
                        {mission.h2}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                        {mission.body}
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#EAEAEA] pt-5">
                      {[
                        { step: "01", label: "Assessment" },
                        { step: "02", label: "Informed Plan" },
                        { step: "03", label: "Follow-Up" },
                      ].map((node) => (
                        <div
                          key={node.step}
                          className="rounded-xl border border-[#EAEAEA] bg-white px-2.5 py-2.5"
                        >
                          <span className="block text-[10px] font-extrabold tracking-[0.18em] text-[#E30A17]">
                            {node.step}
                          </span>
                          <span className="mt-0.5 block text-xs font-bold text-[#171717]">
                            {node.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* 5. Values — Sticky Photographic Left Anchor + Editorial Numbered Ledger */}
          <section
            aria-labelledby="about-values-heading"
            className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24"
          >
            <div className="rc-container">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:sticky lg:top-28 lg:col-span-5">
                  <Eyebrow>Core Values</Eyebrow>
                  <h2
                    id="about-values-heading"
                    className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl"
                  >
                    {values.h2}
                  </h2>
                  <RedLine delay={0.12} className="mt-5 w-16" />

                  <div className="mt-7 overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white shadow-[0_20px_50px_-34px_rgba(23,23,23,0.2)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171717]">
                      <Image
                        src="/images/clinic/service-3.jpg"
                        alt="Clinician reviewing patient history and scalp assessment during consultation"
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-7">
                  <div className="divide-y divide-[#171717]/12 border-y border-[#171717]/12">
                    {values.items.map((item, idx) => (
                      <div
                        key={item.h3}
                        className="group grid grid-cols-1 gap-3 py-7 transition-colors sm:grid-cols-12 sm:gap-6"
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
                          <p className="mt-2.5 text-base leading-relaxed text-[#525252]">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Supporting Patient-First Consultation Commitment Box (derived from approved Values copy) */}
                  <div className="mt-8 rounded-3xl border border-[#EAEAEA] bg-white p-6 shadow-[0_18px_44px_-32px_rgba(23,23,23,0.16)] sm:p-7">
                    <div className="flex items-center justify-between gap-3 border-b border-[#F0ECEA] pb-4">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                        How Our Values Guide Every Consultation
                      </p>
                      <ShieldCheck
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#E30A17]"
                      />
                    </div>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {[
                        {
                          num: "A",
                          title: "Honest clinical limits",
                          desc: "Clear explanation of what surgery can and cannot achieve.",
                        },
                        {
                          num: "B",
                          title: "Non-surgical options",
                          desc: "Medical management, delaying surgery, or no treatment when advised.",
                        },
                        {
                          num: "C",
                          title: "Zero-pressure care",
                          desc: "Privacy, dignity, and space to ask questions at your own pace.",
                        },
                      ].map((pillar) => (
                        <div
                          key={pillar.num}
                          className="rounded-2xl border border-[#F0ECEA] bg-[#FFF8F5]/75 p-4"
                        >
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E30A17]/10 font-display text-[11px] font-extrabold text-[#E30A17]">
                            {pillar.num}
                          </span>
                          <p className="mt-2.5 text-sm font-bold text-[#171717]">
                            {pillar.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#525252]">
                            {pillar.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Five Defining Principles — Crisp Light Interactive Editorial Showcase */}
          <AboutPrinciplesInteractive />

          {/* 7. Clinical Approach — Image-Led Methodology Showcase & Burgundy-Ink Pattern Band */}
          <section
            aria-labelledby="about-approach-heading"
            className="border-b border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24"
          >
            <div className="rc-container">
              {/* Top Editorial Header */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <Eyebrow>Clinical Approach</Eyebrow>
                  <h2
                    id="about-approach-heading"
                    className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]"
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

              {/* 01 · Technique Selection Intro Banner */}
              <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#171717]/12 pt-8 lg:flex-row lg:items-end">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E30A17]">
                    01 · Technique Selection
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-[28px]">
                    {approach.fueBlock.h3}
                  </h3>
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  {approach.fueBlock.body}
                </p>
              </div>

              {/* Two Photographic Editorial Method Cards */}
              <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Card A: FUE */}
                <article className="group flex flex-col overflow-hidden rounded-[26px] border border-[#EAEAEA] bg-white shadow-[0_20px_50px_-34px_rgba(23,23,23,0.18)] transition-shadow hover:shadow-[0_26px_60px_-34px_rgba(23,23,23,0.26)]">
                  <div className="relative h-52 w-full overflow-hidden bg-[#171717]">
                    <Image
                      src="/images/clinic/service-1.jpg"
                      alt="FUE hair transplant planning at Ryan Clinic"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                    />
                    <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#171717]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                        />
                        Method A · FUE
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-2xl font-light italic text-white/65"
                      >
                        01
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="font-display text-xl font-extrabold text-[#171717]">
                        Individual Follicular Unit Harvesting
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                        Focuses on harvesting individual follicular units with
                        careful planning and skilled surgical care.
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#F0ECEA] pt-5">
                      <Link
                        href={approach.fueBlock.ctas[0].href}
                        className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                      >
                        {approach.fueBlock.ctas[0].label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>

                {/* Card B: Sapphire FUE */}
                <article className="group flex flex-col overflow-hidden rounded-[26px] border border-[#EAEAEA] bg-white shadow-[0_20px_50px_-34px_rgba(23,23,23,0.18)] transition-shadow hover:shadow-[0_26px_60px_-34px_rgba(23,23,23,0.26)]">
                  <div className="relative h-52 w-full overflow-hidden bg-[#171717]">
                    <Image
                      src="/images/clinic/service-2.jpg"
                      alt="Sapphire FUE recipient-channel planning at Ryan Clinic"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                    />
                    <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white">
                        Method B · Sapphire FUE
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-2xl font-light italic text-white/65"
                      >
                        02
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="font-display text-xl font-extrabold text-[#171717]">
                        Sapphire Recipient-Channel Preparation
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                        Uses sapphire instruments to prepare recipient channels
                        as part of an individually planned procedure.
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#F0ECEA] pt-5">
                      <Link
                        href={approach.fueBlock.ctas[1].href}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                      >
                        {approach.fueBlock.ctas[1].label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>

              {/* 02 · Individual Patterns — Rich Burgundy-to-Charcoal Editorial Feature */}
              <div
                className="relative mt-8 overflow-hidden rounded-[28px] p-7 text-white shadow-[0_28px_64px_-38px_rgba(95,10,20,0.65)] sm:p-10"
                style={{
                  backgroundImage:
                    "linear-gradient(130deg, #171717 0%, #2B1014 55%, #6B0B15 100%)",
                }}
              >
                <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-white">
                      02 · Individual Patterns
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-extrabold leading-snug text-white sm:text-[28px]">
                      {approach.patternsBlock.h3}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                      {approach.patternsBlock.body}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={approach.patternsBlock.cta.href}
                        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#B90812] shadow-sm transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1014]"
                      >
                        {approach.patternsBlock.cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {[
                        {
                          num: "01",
                          label: "Frontal hairline recession",
                          sub: "Age-appropriate framing & natural growth angle",
                        },
                        {
                          num: "02",
                          label: "Crown thinning",
                          sub: "Planned around donor density & whorl direction",
                        },
                        {
                          num: "03",
                          label: "Male pattern baldness",
                          sub: "Long-term staging for progressive loss",
                        },
                        {
                          num: "04",
                          label: "Selected female hair-loss conditions",
                          sub: "Evaluated carefully alongside non-surgical options",
                        },
                      ].map((pattern) => (
                        <div
                          key={pattern.num}
                          className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xs transition-colors hover:border-[#FF7A82]/50 hover:bg-white/[0.1]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-xs font-extrabold tracking-widest text-[#FF7A82]">
                              {pattern.num}
                            </span>
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                            />
                          </div>
                          <p className="mt-2 font-display text-sm font-bold text-white sm:text-[15px]">
                            {pattern.label}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-white/70">
                            {pattern.sub}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8 & 9. Medical Expertise (Image-Led) + Clinical Safety 3-Stage Care Framework */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              {/* Top Asymmetric Image-Led Expertise Split */}
              <div className="grid grid-cols-1 items-center gap-10 border-b border-[#EAEAEA] pb-14 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <Eyebrow>Clinical Accountability</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {medicalExpertise.h2}
                  </h2>
                  <RedLine delay={0.12} className="mt-5 w-16" />
                  <p className="mt-5 text-base leading-[1.78] text-[#525252] sm:text-[17px]">
                    {medicalExpertise.body}
                  </p>
                  <div className="mt-7">
                    <Link
                      href={medicalExpertise.cta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                    >
                      {medicalExpertise.cta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-[#FAF6F4]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171717]">
                      <Image
                        src="/images/clinic/team-gallery.jpg"
                        alt="Ryan Clinic clinical team during consultation and surgical planning"
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex items-start gap-3 px-6 py-4">
                      <ShieldCheck
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#E30A17]"
                      />
                      <p className="text-xs leading-relaxed text-[#525252] sm:text-sm">
                        <strong className="font-bold text-[#171717]">
                          Treating clinicians:
                        </strong>{" "}
                        Ask about clinician qualifications, registrations,
                        training, and roles before your procedure.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Chronological Care Framework: Commitment to Quality */}
              <div className="mt-14">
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
                        <div className="flex-1 rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4]/70 p-6">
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

          {/* 10. Results, Transparency & National Access — Distinct Editorial Trio */}
          <section className="border-b border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24">
            <div className="rc-container space-y-8">
              {/* Results & Evidence — Full-Width Editorial Statement */}
              <div className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-white p-7 shadow-[0_20px_50px_-36px_rgba(23,23,23,0.16)] sm:p-10">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <Eyebrow>Evidence &amp; Expectations</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-3xl">
                      {results.h2}
                    </h2>
                    <RedLine delay={0.12} className="mt-4 w-12" />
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

              {/* Asymmetric Split: Cost Clarity (5 cols) + National Access with Branch Photography (7 cols) */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <article className="flex flex-col justify-between rounded-[28px] border border-[#EAEAEA] bg-white p-7 sm:p-9 lg:col-span-5">
                  <div>
                    <Eyebrow>Cost Clarity</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-[28px]">
                      {transparency.h2}
                    </h2>
                    <RedLine delay={0.12} className="mt-4 w-12" />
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

                <article className="flex flex-col justify-between rounded-[28px] border border-[#EAEAEA] bg-white p-7 sm:p-9 lg:col-span-7">
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin
                        aria-hidden="true"
                        className="h-4 w-4 text-[#E30A17]"
                      />
                      <Eyebrow>National Access</Eyebrow>
                    </div>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#171717] sm:text-[28px]">
                      {access.h2}
                    </h2>
                    <div className="mt-4 space-y-3.5 text-base leading-relaxed text-[#525252]">
                      {access.paragraphs.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    {/* Compact Verified Branch Photography Strip */}
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {BRANCH_SHOWCASE_IMAGES.map((branch) => (
                        <div
                          key={branch.label}
                          className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#171717]"
                        >
                          <Image
                            src={branch.src}
                            alt={branch.alt}
                            fill
                            sizes="(max-width: 768px) 30vw, 200px"
                            className="object-cover"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                          />
                          <span className="absolute bottom-2 left-2.5 text-[11px] font-bold tracking-wide text-white">
                            {branch.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3 border-t border-[#EAEAEA] pt-6">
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

          {/* 11. Connected 6-Stage Hair Restoration Journey */}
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

              <div className="relative mt-12">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-[#E30A17] via-[#EAEAEA] to-[#E30A17] md:hidden"
                />

                <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {journeyTimeline.map((stage, idx) => {
                    const StageIcon = stage.icon;
                    const isWarm = idx % 2 === 1;
                    return (
                      <li key={stage.step} className="relative pl-14 md:pl-0">
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E30A17] bg-white font-display text-xs font-extrabold text-[#E30A17] md:hidden"
                        >
                          {stage.step}
                        </span>

                        {idx % 3 !== 2 && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-6 top-10 hidden h-px w-6 bg-[#E30A17]/35 lg:block"
                          />
                        )}

                        <article
                          className={`flex h-full flex-col justify-between rounded-3xl border border-[#EAEAEA] p-6 transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(23,23,23,0.18)] sm:p-7 ${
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

          {/* 12 & 13. 11 Approved FAQs, Final CTA & Medical Disclaimer */}
          <AboutJourneyAndFaqs />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
