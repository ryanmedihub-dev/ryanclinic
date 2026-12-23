import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Info,
  ShieldAlert,
  CheckCircle2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";
import { ACTIVE_BRANCHES } from "@/data/siteConfig";

const TREATMENT_VISUALS = {
  "fue-hair-transplant": {
    heroImg: "/images/clinic/service-1.jpg",
    heroAlt: "Ryan Clinic clinical team for FUE hair transplant assessment",
    overviewImg: "/images/clinic/service-2.jpg",
    overviewAlt: "Clinician planning individual follicular unit extraction",
    overviewCaption: "Follicular Unit Extraction · Individual Planning",
    suitabilityImg: "/images/clinic/service-3.jpg",
    suitabilityAlt: "Scalp assessment and donor evaluation consultation",
  },
  "sapphire-fue-hair-transplant": {
    heroImg: "/images/clinic/service-2.jpg",
    heroAlt: "Sapphire FUE hairline and recipient-channel planning at Ryan Clinic",
    overviewImg: "/images/clinic/team-gallery.jpg",
    overviewAlt: "Ryan Clinic surgical team preparing for Sapphire FUE planning",
    overviewCaption: "Sapphire Recipient-Channel Preparation",
    suitabilityImg: "/images/clinic/service-1.jpg",
    suitabilityAlt: "Clinician reviewing Sapphire FUE suitability and donor capacity",
  },
  "male-hair-transplant": {
    heroImg: "/images/clinic/team-gallery.jpg",
    heroAlt: "Ryan Clinic hair restoration team for male hair transplant care",
    overviewImg: "/images/clinic/service-2.jpg",
    overviewAlt: "Individual frontal hairline and crown planning for male pattern loss",
    overviewCaption: "Frontal Hairline, Temples & Crown Planning",
    suitabilityImg: "/images/clinic/service-3.jpg",
    suitabilityAlt: "Doctor reviewing Norwood stage and donor density during consultation",
  },
  "female-hair-transplant": {
    heroImg: "/images/clinic/service-3.jpg",
    heroAlt: "Private clinical consultation for female hair loss evaluation at Ryan Clinic",
    overviewImg: "/images/clinic/service-1.jpg",
    overviewAlt: "Ryan Clinic clinical specialists evaluating female hair restoration options",
    overviewCaption: "Personalised Female Scalp Assessment",
    suitabilityImg: "/images/clinic/team-gallery.jpg",
    suitabilityAlt: "Medical team discussing surgical and non-surgical female hair-loss options",
  },
};

const DEFAULT_VISUALS = TREATMENT_VISUALS["fue-hair-transplant"];

const RELATED_TREATMENT_CARDS = [
  {
    slug: "fue-hair-transplant",
    label: "FUE Hair Transplant",
    description:
      "Individual follicular unit harvesting focused on donor conservation and natural growth.",
    href: "/fue-hair-transplant",
    img: "/images/clinic/service-1.jpg",
  },
  {
    slug: "sapphire-fue-hair-transplant",
    label: "Sapphire FUE Hair Transplant",
    description:
      "Sapphire blade recipient-channel preparation planned around your individual pattern.",
    href: "/sapphire-fue-hair-transplant",
    img: "/images/clinic/service-2.jpg",
  },
  {
    slug: "male-hair-transplant",
    label: "Male Hair Transplant",
    description:
      "Structured restoration for frontal recession, temple thinning, and crown hair loss.",
    href: "/male-hair-transplant",
    img: "/images/clinic/team-gallery.jpg",
  },
  {
    slug: "female-hair-transplant",
    label: "Female Hair Transplant",
    description:
      "Careful clinical diagnosis and restoration options for selected female hair-loss patterns.",
    href: "/female-hair-transplant",
    img: "/images/clinic/service-3.jpg",
  },
];

const PLANNING_GUIDE_LINKS = [
  { label: "Hair Transplant Cost Guide", href: "/hair-transplant-cost" },
  { label: "Meet Our Doctors", href: "/doctors" },
  { label: "Patient Results & Gallery", href: "/hair-transplant-results" },
  { label: "6-Stage Restoration Journey", href: "/hair-restoration-journey" },
];

function DataTable({ headers, rows }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_14px_34px_-26px_rgba(23,23,23,0.16)]">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
        <thead>
          <tr className="border-b border-[#EAEAEA] bg-[#FAF6F4]">
            {headers.map((h) => (
              <th
                key={h}
                className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#171717]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#F0ECEA]">
          {rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="transition-colors even:bg-[#FAF6F4]/40 hover:bg-[#FFF6F6]"
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-5 py-4 align-top ${
                    cIdx === 0
                      ? "font-bold text-[#171717]"
                      : "text-[#525252]"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TreatmentDetailPage({ data, jsonLdSchemas }) {
  const visuals = TREATMENT_VISUALS[data.slug] || DEFAULT_VISUALS;
  const stepsAfterSuitability =
    data.slug === "male-hair-transplant" ||
    data.slug === "female-hair-transplant";

  const stepsSection = (
    <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
      <div className="rc-container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{data.steps.eyebrow}</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
              {data.steps.h2}
            </h2>
            <RedLine delay={0.1} className="mt-5 w-16" />
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#525252] sm:text-base">
              Each stage is planned individually around your scalp assessment,
              donor characteristics, and clinical suitability.
            </p>
          </div>
        </div>

        {/* Connected Step Timeline (Vertical spine on mobile, connected grid on desktop) */}
        <div className="relative mt-11">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-[#E30A17] via-[#EAEAEA] to-[#E30A17] md:hidden"
          />
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.steps.items.map((step, idx) => {
              const isWarm = idx % 2 === 1;
              return (
                <li key={step.h3} className="relative pl-14 md:pl-0">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E30A17] bg-white font-display text-xs font-extrabold text-[#E30A17] md:hidden"
                  >
                    0{idx + 1}
                  </span>

                  {idx % 3 !== 2 && idx < data.steps.items.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 top-10 hidden h-px w-6 bg-[#E30A17]/35 lg:block"
                    />
                  )}

                  <article
                    className={`flex h-full flex-col justify-between rounded-3xl border border-[#EAEAEA] p-6 transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(23,23,23,0.18)] sm:p-7 ${
                      isWarm ? "bg-[#FAF6F4]" : "bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E30A17] font-display text-xs font-extrabold text-white shadow-xs">
                          0{idx + 1}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#686868]">
                          Step 0{idx + 1} of 0{data.steps.items.length}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-extrabold leading-snug text-[#171717] sm:text-xl">
                        {step.h3}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                        {step.body}
                      </p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );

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
          {/* 1. Per-Treatment Editorial Hero Banner */}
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

          {/* 2. Treatment Introduction — 12-Col Asymmetric Editorial + Clinic Photography */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-6">
                  <Eyebrow>{data.definition.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.definition.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-16" />
                  <div className="mt-6 space-y-4 text-base leading-[1.78] text-[#525252] sm:text-[17px]">
                    {data.definition.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-[#FAF6F4] shadow-[0_26px_60px_-38px_rgba(23,23,23,0.24)]">
                    <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#171717]">
                      <Image
                        src={visuals.overviewImg}
                        alt={visuals.overviewAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEAEA] bg-white px-6 py-4">
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#171717]">
                        {visuals.overviewCaption}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                        />
                        Doctor-Led Planning
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Why Consider Ryan Clinic — Editorial Numbered Feature Grid */}
          <section className="border-b border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <Eyebrow>{data.whyConsider.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.whyConsider.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-16" />
                </div>
                {data.whyConsider.ctas?.length > 0 && (
                  <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                    {data.whyConsider.ctas.map((cta) => (
                      <Link
                        key={cta.label}
                        href={cta.href}
                        className={
                          cta.primary
                            ? "inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812]"
                            : "inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                        }
                      >
                        {cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.whyConsider.items.map((item, idx) => (
                  <article
                    key={item.h3}
                    className="group relative overflow-hidden rounded-[24px] border border-[#EAEAEA] bg-white p-6 shadow-[0_14px_34px_-26px_rgba(23,23,23,0.16)] transition-all hover:border-[#E30A17]/30 hover:shadow-[0_22px_48px_-28px_rgba(23,23,23,0.22)] sm:p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#E30A17] to-transparent opacity-60 transition-opacity group-hover:opacity-100"
                    />
                    <span className="font-display text-2xl font-light italic text-[#E30A17]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-extrabold text-[#171717]">
                      {item.h3}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                      {item.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Optional Condition + Scale (Male Norwood / Female Ludwig) */}
          {(data.conditionBlock || data.scaleTable) && (
            <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
              <div className="rc-container space-y-14">
                {data.conditionBlock && (
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-5">
                      <Eyebrow>{data.conditionBlock.eyebrow}</Eyebrow>
                      <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                        {data.conditionBlock.h2}
                      </h2>
                      <RedLine delay={0.1} className="mt-5 w-16" />
                    </div>
                    <div className="space-y-4 text-base leading-[1.78] text-[#525252] sm:text-[17px] lg:col-span-7">
                      {data.conditionBlock.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                )}

                {data.scaleTable && (
                  <div className="rounded-[28px] border border-[#EAEAEA] bg-[#FAF6F4]/70 p-6 sm:p-9">
                    <div className="max-w-3xl">
                      <Eyebrow>{data.scaleTable.eyebrow}</Eyebrow>
                      <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                        {data.scaleTable.h2}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#525252]">
                        {data.scaleTable.intro}
                      </p>
                    </div>
                    <DataTable
                      headers={data.scaleTable.headers}
                      rows={data.scaleTable.rows}
                    />
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Optional Areas Treated (Male) — Deep Burgundy-to-Charcoal Editorial Feature */}
          {data.areasBlock && (
            <section
              className="border-b border-[#EAEAEA] py-16 text-white md:py-24"
              style={{
                backgroundImage:
                  "linear-gradient(130deg, #171717 0%, #2B1014 55%, #6B0B15 100%)",
              }}
            >
              <div className="rc-container">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div>
                    <Eyebrow light>{data.areasBlock.eyebrow}</Eyebrow>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl">
                      {data.areasBlock.h2}
                    </h2>
                  </div>
                  {data.areasBlock.ctas?.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {data.areasBlock.ctas.map((cta) => (
                        <Link
                          key={cta.label}
                          href={cta.href}
                          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#B90812] transition-colors hover:bg-[#FFF8F5]"
                        >
                          {cta.label}
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {data.areasBlock.items.map((item, idx) => (
                    <article
                      key={item.h3}
                      className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xs sm:p-7"
                    >
                      <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#FF7A82]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-white">
                        {item.h3}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[15px]">
                        {item.body}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 4. Procedure Steps (FUE & Sapphire FUE placement: before Comparison) */}
          {!stepsAfterSuitability && stepsSection}

          {/* 5. Technique Comparison Table */}
          {data.comparison && (
            <section className="border-b border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24">
              <div className="rc-container">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-6">
                    <Eyebrow>{data.comparison.eyebrow}</Eyebrow>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                      {data.comparison.h2}
                    </h2>
                    <RedLine delay={0.1} className="mt-5 w-16" />
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-base leading-relaxed text-[#525252] sm:text-[17px]">
                      {data.comparison.intro}
                    </p>
                  </div>
                </div>

                <DataTable
                  headers={data.comparison.headers}
                  rows={data.comparison.rows}
                />

                {data.comparison.note && (
                  <p className="mt-5 max-w-4xl text-sm leading-relaxed text-[#525252] sm:text-base">
                    {data.comparison.note}
                  </p>
                )}

                {data.comparison.ctas?.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-4">
                    {data.comparison.ctas.map((cta) => (
                      <Link
                        key={cta.label}
                        href={cta.href}
                        className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                      >
                        {cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Optional Shaving Note (Female) */}
          {data.shavingNote && (
            <section className="border-b border-[#EAEAEA] bg-white py-14 md:py-16">
              <div className="rc-container">
                <div className="rounded-[28px] border border-[#EAEAEA] bg-[#FAF6F4] p-7 sm:p-9">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-5">
                      <Eyebrow>{data.shavingNote.eyebrow}</Eyebrow>
                      <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                        {data.shavingNote.h2}
                      </h2>
                    </div>
                    <div className="lg:col-span-7">
                      <p className="text-base leading-relaxed text-[#525252]">
                        {data.shavingNote.body}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 6. Suitability — 12-Col Image-Led Consultation Assessment Split */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-7">
                  <Eyebrow>{data.suitability.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.suitability.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-16" />
                  <div className="mt-6 space-y-4 text-base leading-[1.78] text-[#525252] sm:text-[17px]">
                    {data.suitability.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {data.suitability.unsuitableBlock && (
                    <div className="mt-8 rounded-3xl border border-[#F3E2E2] bg-[#FFF7F7] p-6 sm:p-7">
                      <h3 className="font-display text-lg font-extrabold text-[#171717]">
                        {data.suitability.unsuitableBlock.h3}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {data.suitability.unsuitableBlock.body}
                      </p>
                      {data.suitability.unsuitableBlock.cta && (
                        <div className="mt-5">
                          <Link
                            href={data.suitability.unsuitableBlock.cta.href}
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                          >
                            {data.suitability.unsuitableBlock.cta.label}
                            <ArrowRight aria-hidden="true" className="h-4 w-4" />
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="lg:sticky lg:top-28 lg:col-span-5">
                  <div className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-[#FAF6F4] shadow-[0_24px_56px_-36px_rgba(23,23,23,0.2)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171717]">
                      <Image
                        src={visuals.suitabilityImg}
                        alt={visuals.suitabilityAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex items-start gap-3 p-5">
                      <ShieldCheck
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#E30A17]"
                      />
                      <p className="text-xs leading-relaxed text-[#525252] sm:text-sm">
                        <strong className="font-bold text-[#171717]">
                          Individual clinical evaluation:
                        </strong>{" "}
                        Suitability, graft count, and technique selection are
                        confirmed only after direct scalp and donor assessment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6b. Procedure Steps (Male & Female placement) */}
          {stepsAfterSuitability && stepsSection}

          {/* 7. Cost & Illustrative Table — Elevated Clinical Quotation Breakdown */}
          <section className="border-b border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <Eyebrow>{data.cost.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.cost.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-16" />
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252]">
                    {data.cost.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {/* Key Cost Drivers Derived Directly From Approved Copy */}
                  <div className="mt-6 grid grid-cols-2 gap-2.5">
                    {[
                      "Graft count & area",
                      "Clinical complexity",
                      "Surgical & team fees",
                      "Aftercare & follow-up",
                    ].map((driver) => (
                      <div
                        key={driver}
                        className="flex items-center gap-2 rounded-xl border border-[#EAEAEA] bg-white px-3.5 py-2.5 text-xs font-bold text-[#171717]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E30A17]"
                        />
                        <span>{driver}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {data.cost.ctas.map((cta) => (
                      <Link
                        key={cta.label}
                        href={cta.href}
                        className={
                          cta.primary
                            ? "inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-12px_rgba(227,10,23,0.65)] transition-colors hover:bg-[#B90812]"
                            : "inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                        }
                      >
                        {cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-white shadow-[0_26px_60px_-38px_rgba(23,23,23,0.22)] lg:col-span-7">
                  {/* Dark Editorial Header Strip */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-white sm:px-8"
                    style={{
                      backgroundImage:
                        "linear-gradient(130deg, #171717 0%, #2B1014 55%, #5F0A14 100%)",
                    }}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white backdrop-blur-xs">
                      <Info aria-hidden="true" className="h-3.5 w-3.5 text-[#FF7A82]" />
                      Illustrative Arithmetic Only
                    </span>
                    <span className="text-[11px] font-semibold tracking-wide text-white/75">
                      Written Quotation After Scalp Assessment
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <DataTable headers={data.cost.headers} rows={data.cost.rows} />

                    {/* What to Confirm Checklist Strip */}
                    <div className="mt-6 rounded-2xl border border-[#F0ECEA] bg-[#FAF6F4]/80 p-4 sm:p-5">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                        Confirm in Your Written Estimate
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {[
                          "Consultation & medical tests",
                          "Medicines & aftercare kit",
                          "Applicable taxes & follow-up",
                        ].map((check) => (
                          <div
                            key={check}
                            className="flex items-start gap-2 text-xs font-semibold leading-snug text-[#171717]"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30A17]"
                            />
                            <span>{check}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <p className="mt-5 border-t border-[#F0ECEA] pt-4 text-xs leading-relaxed text-[#686868] sm:text-sm">
                      {data.cost.disclaimer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8. Results, Risks & Recovery — Balanced Multi-Column Editorial Showcase */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container space-y-12">
              {/* Paired Results + Risks Cards */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Before & After */}
                <article className="flex flex-col justify-between rounded-[28px] border border-[#EAEAEA] bg-[#FAF6F4] p-7 sm:p-9 lg:col-span-6">
                  <div>
                    <Eyebrow>{data.results.eyebrow}</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                      {data.results.h2}
                    </h2>
                    <RedLine delay={0.1} className="mt-4 w-12" />
                    <p className="mt-4 text-base leading-relaxed text-[#525252]">
                      {data.results.body}
                    </p>
                  </div>
                  <div className="mt-7 border-t border-[#EAEAEA] pt-5">
                    <Link
                      href={data.results.cta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#E30A17]"
                    >
                      {data.results.cta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </article>

                {/* Risks */}
                <article className="rounded-[28px] border border-[#EAEAEA] bg-white p-7 shadow-[0_18px_44px_-34px_rgba(23,23,23,0.16)] sm:p-9 lg:col-span-6">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <ShieldAlert aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>{data.risks.eyebrow}</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                    {data.risks.h2}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                    {data.risks.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </article>
              </div>

              {/* Recovery Timeline — Visual Connected Milestone Progression */}
              <div className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-[#FAF6F4] shadow-[0_22px_54px_-38px_rgba(23,23,23,0.16)]">
                {/* Top Header Band */}
                <div className="border-b border-[#EAEAEA] bg-white px-7 py-7 sm:px-9 sm:py-8">
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-6">
                      <div className="flex items-center gap-2 text-[#E30A17]">
                        <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                        <Eyebrow>{data.recovery.eyebrow}</Eyebrow>
                      </div>
                      <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#171717] sm:text-3xl">
                        {data.recovery.h2}
                      </h2>
                    </div>
                    {data.recovery.intro && (
                      <div className="lg:col-span-6">
                        <p className="text-sm leading-relaxed text-[#525252] sm:text-base">
                          {data.recovery.intro}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Connected Visual Milestone Track */}
                <div className="p-7 sm:p-9">
                  <div className="relative">
                    {/* Horizontal connecting track (desktop) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-6 right-6 top-5 hidden h-[2px] bg-gradient-to-r from-[#E30A17] via-[#E30A17]/40 to-[#E30A17] lg:block"
                    />
                    {/* Vertical connecting spine (mobile) */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-6 left-5 top-6 w-[2px] bg-gradient-to-b from-[#E30A17] via-[#E30A17]/35 to-[#E30A17] lg:hidden"
                    />

                    <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4">
                      {data.recovery.rows.map((row, idx) => (
                        <li
                          key={row[0]}
                          className="relative pl-14 lg:pl-0 lg:pt-12"
                        >
                          {/* Milestone Node */}
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E30A17] bg-white font-display text-xs font-extrabold text-[#E30A17] shadow-xs lg:top-0"
                          >
                            0{idx + 1}
                          </span>

                          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-white p-5 shadow-[0_12px_28px_-22px_rgba(23,23,23,0.16)] transition-all hover:border-[#E30A17]/35 hover:shadow-[0_18px_36px_-24px_rgba(23,23,23,0.22)]">
                            <div>
                              <span className="inline-flex items-center rounded-full bg-[#FFF0F1] px-3 py-1 text-[11px] font-extrabold tracking-wide text-[#B90812]">
                                {row[0]}
                              </span>
                              <p className="mt-3.5 text-sm font-medium leading-relaxed text-[#171717] sm:text-[15px]">
                                {row[1]}
                              </p>
                            </div>
                            <div
                              aria-hidden="true"
                              className="mt-4 flex items-center gap-1.5 border-t border-[#F0ECEA] pt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#686868]"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#E30A17]" />
                              Phase 0{idx + 1} of 0{data.recovery.rows.length}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Clinical Guidance Note */}
                  <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#F3E2E2] bg-white px-5 py-4">
                    <ShieldAlert
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E30A17]"
                    />
                    <p className="text-xs leading-relaxed text-[#525252] sm:text-sm">
                      {data.recovery.note}
                    </p>
                  </div>
                </div>
              </div>

              {/* Extra Sections (Choosing a Clinic / Travelling) — Contrasting Editorial Duo */}
              {data.extraSections?.length > 0 && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {data.extraSections.map((sec, idx) => {
                    const isDark = idx % 2 === 1;
                    return (
                      <article
                        key={sec.h2}
                        className={`relative flex flex-col justify-between overflow-hidden rounded-[28px] p-7 sm:p-9 lg:col-span-6 ${
                          isDark
                            ? "text-white shadow-[0_26px_60px_-36px_rgba(95,10,20,0.65)]"
                            : "border border-[#EAEAEA] bg-[#FAF6F4] text-[#171717]"
                        }`}
                        style={
                          isDark
                            ? {
                                backgroundImage:
                                  "linear-gradient(135deg, #171717 0%, #2B1014 55%, #5F0A14 100%)",
                              }
                            : undefined
                        }
                      >
                        {!isDark && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17]"
                          />
                        )}
                        <div>
                          <span
                            className={`inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.22em] ${
                              isDark ? "text-[#FF7A82]" : "text-[#E30A17]"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-current"
                            />
                            {isDark
                              ? "02 · Outstation & Travel Planning"
                              : "01 · Clinical Verification"}
                          </span>
                          <h2
                            className={`mt-3 font-display text-2xl font-extrabold leading-snug sm:text-[26px] ${
                              isDark ? "text-white" : "text-[#171717]"
                            }`}
                          >
                            {sec.h2}
                          </h2>
                          <p
                            className={`mt-3.5 text-sm leading-[1.78] sm:text-base ${
                              isDark ? "text-white/80" : "text-[#525252]"
                            }`}
                          >
                            {sec.body}
                          </p>
                        </div>

                        {!isDark ? (
                          <div className="mt-7 grid grid-cols-3 gap-2 border-t border-[#EAEAEA] pt-5">
                            {[
                              "Clinician registration",
                              "Surgical role clarity",
                              "Written quote & care",
                            ].map((item) => (
                              <div
                                key={item}
                                className="rounded-xl border border-[#EAEAEA] bg-white px-3 py-2.5 text-[11px] font-bold leading-snug text-[#171717]"
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        ) : (
                          sec.ctas?.length > 0 && (
                            <div className="mt-7 flex flex-wrap gap-3 border-t border-white/15 pt-5">
                              {sec.ctas.map((cta) => (
                                <Link
                                  key={cta.label}
                                  href={cta.href}
                                  className={
                                    cta.primary
                                      ? "inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#B90812] transition-colors hover:bg-[#FFF8F5]"
                                      : "inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                                  }
                                >
                                  {cta.label}
                                  <ArrowRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                  />
                                </Link>
                              ))}
                            </div>
                          )
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* 8b. Refined Editorial Related Treatments, Patient Guides & Clinic Locations */}
          <section
            aria-label="Related guides and clinic locations"
            className="border-t border-[#EAEAEA] bg-[#FAF6F4] py-16 md:py-24"
          >
            <div className="rc-container space-y-10">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <Eyebrow>Explore Related Treatments</Eyebrow>
                  <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
                    Compare Treatments &amp; Plan Your Consultation
                  </h2>
                  <RedLine delay={0.1} className="mt-4 w-14" />
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#525252]">
                  Review sibling Ryan Clinic procedures, essential planning
                  guides, and active clinic branches across India.
                </p>
              </div>

              {/* Clean Typographic Treatment Comparison Cards (No Awkward Cropped Photos) */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {RELATED_TREATMENT_CARDS.filter(
                  (item) => item.slug !== data.slug
                ).map((item, idx) => {
                  const isBlush = idx % 2 === 0;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17]/45 hover:shadow-[0_20px_44px_-28px_rgba(23,23,23,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                        isBlush
                          ? "border-[#F3E2E2] bg-white"
                          : "border-[#E2E8F0] bg-[#F7F9FC]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#E30A17] to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E30A17]">
                            0{idx + 1}
                          </span>
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#EAEAEA] bg-white text-[#525252] transition-all duration-200 group-hover:border-[#E30A17] group-hover:bg-[#E30A17] group-hover:text-white">
                            <ArrowRight aria-hidden="true" className="h-4 w-4" />
                          </span>
                        </div>
                        <span className="mt-4 block font-display text-lg font-extrabold text-[#171717] transition-colors group-hover:text-[#E30A17]">
                          {item.label}
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                          {item.description}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[#EAEAEA] pt-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#171717] transition-colors group-hover:text-[#E30A17]">
                        Explore guide
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Clean 12-Col Patient Guides & Active Branches Bar */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 lg:col-span-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                    Essential Patient Guides
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {PLANNING_GUIDE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex items-center justify-between rounded-xl border border-[#EAEAEA] bg-[#FAF6F4]/70 px-4 py-3 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-white hover:text-[#E30A17]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-[#E30A17] transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 lg:col-span-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                    Book an In-Person Assessment Near You
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {ACTIVE_BRANCHES.map((branch) => (
                      <Link
                        key={branch.href}
                        href={branch.href}
                        className="inline-flex items-center gap-2 rounded-full border border-[#EAEAEA] bg-[#FAF6F4]/80 px-4 py-2.5 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                      >
                        <MapPin
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-[#E30A17] group-hover:text-white"
                        />
                        <span>{branch.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 9. All 11 FAQs (SSR-Complete) */}
          <CityFaqAccordion
            eyebrow="Patient Questions"
            groups={[{ h2: data.faqs.h2, items: data.faqs.items }]}
            citySlug={data.slug}
          />

          {/* 10. Final Consultation CTA */}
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
