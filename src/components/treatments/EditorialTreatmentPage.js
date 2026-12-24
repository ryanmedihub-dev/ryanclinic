import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";
import { ACTIVE_BRANCHES } from "@/data/siteConfig";
import { isServiceClinicalDraftEnabled } from "@/data/phaseBApprovalConfig";

const EDITORIAL_VISUALS = {
  "fue-hair-transplant": {
    heroImg: "/images/clinic/service-1.jpg",
    heroAlt: "Ryan Clinic clinical team for FUE hair transplant assessment",
    overviewImg: "/images/clinic/service-2.jpg",
    overviewAlt: "Clinician planning individual follicular unit extraction",
    overviewCaption:
      "Individual follicular unit planning and hairline assessment at Ryan Clinic.",
    suitabilityImg: "/images/clinic/service-3.jpg",
    suitabilityAlt: "Doctor reviewing scalp health and donor density during consultation",
    suitabilityCaption:
      "Direct clinical evaluation of donor density, scalp health, and long-term suitability.",
  },
  "sapphire-fue-hair-transplant": {
    heroImg: "/images/clinic/service-2.jpg",
    heroAlt: "Sapphire FUE hairline and recipient-channel planning at Ryan Clinic",
    overviewImg: "/images/clinic/team-gallery.jpg",
    overviewAlt: "Ryan Clinic surgical team preparing for Sapphire FUE planning",
    overviewCaption:
      "Sapphire recipient-channel planning led by the Ryan Clinic medical team.",
    suitabilityImg: "/images/clinic/service-1.jpg",
    suitabilityAlt: "Clinician evaluating Sapphire FUE suitability and donor reserves",
    suitabilityCaption:
      "Every procedure is planned around individual hair calibre and donor limits.",
  },
  "male-hair-transplant": {
    heroImg: "/images/clinic/team-gallery.jpg",
    heroAlt: "Ryan Clinic hair restoration team for male hair transplant care",
    overviewImg: "/images/clinic/service-2.jpg",
    overviewAlt: "Individual frontal hairline and crown planning for male pattern loss",
    overviewCaption:
      "Frontal hairline framing and crown planning tailored to long-term pattern progression.",
    suitabilityImg: "/images/clinic/service-3.jpg",
    suitabilityAlt: "Clinician reviewing Norwood pattern and donor density",
    suitabilityCaption:
      "Assessment balances present coverage goals with future donor preservation.",
  },
  "female-hair-transplant": {
    heroImg: "/images/clinic/service-3.jpg",
    heroAlt: "Private clinical consultation for female hair loss evaluation at Ryan Clinic",
    overviewImg: "/images/clinic/service-1.jpg",
    overviewAlt: "Ryan Clinic clinical specialists evaluating female hair restoration options",
    overviewCaption:
      "Private, diagnostic-first consultation for selected female hair-loss patterns.",
    suitabilityImg: "/images/clinic/team-gallery.jpg",
    suitabilityAlt: "Medical team discussing surgical and non-surgical female hair-loss options",
    suitabilityCaption:
      "Medical evaluation distinguishes diffuse thinning from surgically suitable patterns.",
  },
};

const RELATED_TREATMENTS = [
  {
    slug: "fue-hair-transplant",
    label: "FUE Hair Transplant",
    note: "Individual follicular unit harvesting focused on donor conservation.",
    href: "/fue-hair-transplant",
  },
  {
    slug: "sapphire-fue-hair-transplant",
    label: "Sapphire FUE Hair Transplant",
    note: "Sapphire-blade recipient-channel preparation tailored to your pattern.",
    href: "/sapphire-fue-hair-transplant",
  },
  {
    slug: "male-hair-transplant",
    label: "Male Hair Transplant",
    note: "Structured planning for frontal hairline recession and crown thinning.",
    href: "/male-hair-transplant",
  },
  {
    slug: "female-hair-transplant",
    label: "Female Hair Transplant",
    note: "Careful clinical diagnosis and restoration for selected female hair loss.",
    href: "/female-hair-transplant",
  },
];

const PLANNING_GUIDES = [
  { label: "Cost Guide", href: "/hair-transplant-cost" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Patient Results", href: "/hair-transplant-results" },
  { label: "6-Stage Journey", href: "/hair-restoration-journey" },
];

/**
 * Open, borderless-sides architectural table — no card box wrapper.
 */
function EditorialTable({ headers, rows }) {
  return (
    <div className="mt-8 overflow-x-auto border-y border-[#171717]/18">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-[15px]">
        <thead>
          <tr className="border-b border-[#171717]/15">
            {headers.map((h) => (
              <th
                key={h}
                className="py-4 pr-6 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#171717] last:pr-0"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#171717]/10">
          {rows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className="transition-colors hover:bg-[#171717]/[0.02]"
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`py-4 pr-6 align-top leading-relaxed last:pr-0 ${
                    cIdx === 0
                      ? "font-bold text-[#171717]"
                      : "text-[#4A4A4A]"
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

export default function EditorialTreatmentPage({ data, jsonLdSchemas }) {
  const visuals =
    EDITORIAL_VISUALS[data.slug] || EDITORIAL_VISUALS["fue-hair-transplant"];
  const stepsAfterSuitability =
    data.slug === "male-hair-transplant" ||
    data.slug === "female-hair-transplant";

  const stepsSection = (
    <section className="border-b border-[#171717]/10 bg-white py-20 lg:py-28">
      <div className="rc-container">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{data.steps.eyebrow}</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
              {data.steps.h2}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-sm leading-relaxed text-[#525252] sm:text-base">
              A clear, doctor-led sequence from initial scalp assessment through
              implantation and post-procedure aftercare.
            </p>
          </div>
        </div>

        {/* Open Hairline Step Sequence — Zero Boxed Cards */}
        <ol className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {data.steps.items.map((step, idx) => (
            <li
              key={step.h3}
              className="relative border-t border-[#171717]/15 pt-6"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-[2px] w-10 bg-[#E30A17]"
              />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E30A17]">
                Stage 0{idx + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#171717]">
                {step.h3}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.75] text-[#525252] sm:text-[15px]">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );

  const serviceDraftsEnabled = isServiceClinicalDraftEnabled(data.slug);
  const resolvedFaqItems =
    serviceDraftsEnabled && data.clinicalDrafts?.extraFaqs?.length
      ? [...data.faqs.items, ...data.clinicalDrafts.extraFaqs]
      : data.faqs.items;
  const resolvedReferences =
    serviceDraftsEnabled && data.clinicalDrafts?.references?.length
      ? data.clinicalDrafts.references
      : [];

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
          {/* 1. Opening Editorial Hero */}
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

          {/* 2. Treatment Introduction — Open Editorial Split + Unboxed Photography */}
          <section className="border-b border-[#171717]/10 bg-white py-20 lg:py-28">
            <div className="rc-container">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                  <Eyebrow>{data.definition.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                    {data.definition.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-6 w-14" />
                  <div className="mt-7 space-y-5 text-base leading-[1.82] text-[#4A4A4A] sm:text-[17px]">
                    {data.definition.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <figure className="lg:col-span-7">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#171717]">
                    <Image
                      src={visuals.overviewImg}
                      alt={visuals.overviewAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-[#171717]/12 pt-3 text-xs tracking-wide text-[#686868]">
                    <span>{visuals.overviewCaption}</span>
                    <span className="shrink-0 font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                      Ryan Clinic
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>

          {/* 3. Why Consider Ryan Clinic — Open Editorial Numbered Ledger (Zero Cards) */}
          <section className="border-b border-[#171717]/10 bg-[#FAF7F5] py-20 lg:py-28">
            <div className="rc-container">
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:col-span-4">
                  <Eyebrow>{data.whyConsider.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.whyConsider.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-6 w-14" />
                  {data.whyConsider.ctas?.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-3">
                      {data.whyConsider.ctas.map((cta) => (
                        <Link
                          key={cta.label}
                          href={cta.href}
                          className={
                            cta.primary
                              ? "inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812]"
                              : "inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-transparent px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                          }
                        >
                          {cta.label}
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <ol className="divide-y divide-[#171717]/12 border-y border-[#171717]/12 lg:col-span-8">
                  {data.whyConsider.items.map((item, idx) => (
                    <li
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
                        <p className="mt-2.5 max-w-2xl text-base leading-[1.78] text-[#4A4A4A]">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* Optional Condition + Scale (Male / Female) */}
          {(data.conditionBlock || data.scaleTable) && (
            <section className="border-b border-[#171717]/10 bg-white py-20 lg:py-28">
              <div className="rc-container space-y-16">
                {data.conditionBlock && (
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <Eyebrow>{data.conditionBlock.eyebrow}</Eyebrow>
                      <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                        {data.conditionBlock.h2}
                      </h2>
                      <RedLine delay={0.1} className="mt-6 w-14" />
                    </div>
                    <div className="space-y-4 text-base leading-[1.82] text-[#4A4A4A] sm:text-[17px] lg:col-span-7">
                      {data.conditionBlock.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                )}

                {data.scaleTable && (
                  <div className="border-t border-[#171717]/12 pt-14">
                    <div className="max-w-3xl">
                      <Eyebrow>{data.scaleTable.eyebrow}</Eyebrow>
                      <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                        {data.scaleTable.h2}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#525252]">
                        {data.scaleTable.intro}
                      </p>
                    </div>
                    <EditorialTable
                      headers={data.scaleTable.headers}
                      rows={data.scaleTable.rows}
                    />
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Optional Areas Treated (Male) — Full-Bleed Dark Editorial Band */}
          {data.areasBlock && (
            <section className="border-b border-white/10 bg-[#171717] py-20 text-white lg:py-28">
              <div className="rc-container">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                  <div>
                    <Eyebrow light>{data.areasBlock.eyebrow}</Eyebrow>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl">
                      {data.areasBlock.h2}
                    </h2>
                  </div>
                  {data.areasBlock.ctas?.length > 0 && (
                    <div className="flex flex-wrap gap-4">
                      {data.areasBlock.ctas.map((cta) => (
                        <Link
                          key={cta.label}
                          href={cta.href}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-white underline-offset-4 hover:text-[#FF7A82] hover:underline"
                        >
                          {cta.label}
                          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
                  {data.areasBlock.items.map((item, idx) => (
                    <div key={item.h3}>
                      <span className="font-display text-2xl font-light italic text-[#FF7A82]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold text-white">
                        {item.h3}
                      </h3>
                      <p className="mt-3 text-sm leading-[1.78] text-white/75 sm:text-[15px]">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* 4. Procedure Steps (FUE & Sapphire FUE placement) */}
          {!stepsAfterSuitability && stepsSection}

          {/* 5. Technique Comparison — Light White-to-Warm-Blush Editorial Matrix */}
          {data.comparison && (
            <section
              className="relative overflow-hidden border-b border-[#EAEAEA] py-20 text-[#171717] lg:py-28"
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
                  backgroundSize: "52px 52px",
                }}
              />

              <div className="rc-container relative">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-6">
                    <Eyebrow>{data.comparison.eyebrow}</Eyebrow>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]">
                      {data.comparison.h2}
                    </h2>
                    <span
                      aria-hidden="true"
                      className="mt-5 block h-[3px] w-14 rounded-full bg-[#E30A17]"
                    />
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-base leading-[1.8] text-[#525252] sm:text-[17px]">
                      {data.comparison.intro}
                    </p>
                  </div>
                </div>

                {/* High-Contrast Light Architectural Comparison Matrix */}
                <div className="mt-12 overflow-x-auto border-y border-[#171717]/15">
                  <table className="w-full min-w-[600px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#171717]/12">
                        {data.comparison.headers.map((h, idx) => (
                          <th
                            key={h}
                            className={`py-4 pr-6 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#686868] last:pr-0 ${
                              idx === 0 ? "pl-4 sm:pl-5" : ""
                            }`}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#171717]/10">
                      {data.comparison.rows.map((row, rIdx) => {
                        const isFeaturedMethod =
                          (data.slug === "fue-hair-transplant" &&
                            String(row[0]).toLowerCase() === "fue") ||
                          (data.slug === "sapphire-fue-hair-transplant" &&
                            String(row[0]).toLowerCase().includes("sapphire"));

                        return (
                          <tr
                            key={rIdx}
                            className={`transition-colors ${
                              isFeaturedMethod
                                ? "bg-[#E30A17]/[0.07]"
                                : "hover:bg-white/70"
                            }`}
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-5 pr-6 align-top leading-relaxed last:pr-4 ${
                                  cIdx === 0 ? "pl-4 sm:pl-5" : ""
                                }`}
                              >
                                {cIdx === 0 ? (
                                  <div className="flex items-center gap-3">
                                    <span className="font-display text-xs font-extrabold tracking-widest text-[#E30A17]">
                                      0{rIdx + 1}
                                    </span>
                                    <span className="font-display text-base font-extrabold text-[#171717] sm:text-lg">
                                      {cell}
                                    </span>
                                    {isFeaturedMethod && (
                                      <span className="inline-flex items-center rounded-full bg-[#E30A17] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                                        Current Guide
                                      </span>
                                    )}
                                  </div>
                                ) : cIdx === 1 ? (
                                  <span className="text-sm font-medium text-[#171717] sm:text-[15px]">
                                    {cell}
                                  </span>
                                ) : (
                                  <span className="text-sm text-[#525252] sm:text-[15px]">
                                    {cell}
                                  </span>
                                )}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Editorial Footer Bar: Clinical Note + Crimson CTA */}
                <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  {data.comparison.note && (
                    <p className="max-w-3xl text-sm leading-relaxed text-[#525252] sm:text-[15px]">
                      {data.comparison.note}
                    </p>
                  )}
                  {data.comparison.ctas?.length > 0 && (
                    <div className="flex shrink-0 flex-wrap gap-3">
                      {data.comparison.ctas.map((cta) => (
                        <Link
                          key={cta.label}
                          href={cta.href}
                          className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-12px_rgba(227,10,23,0.65)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                        >
                          {cta.label}
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Optional Shaving Note (Female) */}
          {data.shavingNote && (
            <section className="border-b border-[#171717]/10 bg-white py-16">
              <div className="rc-container">
                <div className="grid grid-cols-1 gap-6 border-l-2 border-[#E30A17] pl-6 lg:grid-cols-12 lg:pl-8">
                  <div className="lg:col-span-5">
                    <Eyebrow>{data.shavingNote.eyebrow}</Eyebrow>
                    <h2 className="mt-2 font-display text-2xl font-extrabold text-[#171717]">
                      {data.shavingNote.h2}
                    </h2>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-base leading-[1.8] text-[#4A4A4A]">
                      {data.shavingNote.body}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 6. Suitability — Asymmetric Vertical Portrait + Open Editorial Copy */}
          <section className="border-b border-[#171717]/10 bg-white py-20 lg:py-28">
            <div className="rc-container">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <figure className="order-2 lg:order-1 lg:col-span-5">
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-lg bg-[#171717]">
                    <Image
                      src={visuals.suitabilityImg}
                      alt={visuals.suitabilityAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-4 border-t border-[#171717]/12 pt-3 text-xs leading-relaxed text-[#686868]">
                    {visuals.suitabilityCaption}
                  </figcaption>
                </figure>

                <div className="order-1 lg:order-2 lg:col-span-7">
                  <Eyebrow>{data.suitability.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.suitability.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-6 w-14" />
                  <div className="mt-6 space-y-5 text-base leading-[1.82] text-[#4A4A4A] sm:text-[17px]">
                    {data.suitability.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {data.suitability.unsuitableBlock && (
                    <div className="mt-9 border-l-2 border-[#E30A17] pl-6">
                      <h3 className="font-display text-lg font-extrabold text-[#171717]">
                        {data.suitability.unsuitableBlock.h3}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.78] text-[#525252] sm:text-base">
                        {data.suitability.unsuitableBlock.body}
                      </p>
                      {data.suitability.unsuitableBlock.cta && (
                        <div className="mt-4">
                          <Link
                            href={data.suitability.unsuitableBlock.cta.href}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] underline-offset-4 hover:underline"
                          >
                            {data.suitability.unsuitableBlock.cta.label}
                            <ArrowRight aria-hidden="true" className="h-4 w-4" />
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 6b. Procedure Steps (Male & Female placement) */}
          {stepsAfterSuitability && stepsSection}

          {/* 7. Cost & Illustrative Arithmetic — Open Warm-Blush Editorial Split */}
          <section className="border-b border-[#171717]/10 bg-[#FAF6F4] py-20 lg:py-28">
            <div className="rc-container">
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                  <Eyebrow>{data.cost.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.cost.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-6 w-14" />
                  <div className="mt-6 space-y-4 text-base leading-[1.8] text-[#4A4A4A]">
                    {data.cost.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {data.cost.ctas.map((cta) => (
                      <Link
                        key={cta.label}
                        href={cta.href}
                        className={
                          cta.primary
                            ? "inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812]"
                            : "inline-flex items-center gap-2 rounded-full border border-[#171717]/20 px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                        }
                      >
                        {cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B90812]">
                    Illustrative Arithmetic Only
                  </p>
                  <EditorialTable
                    headers={data.cost.headers}
                    rows={data.cost.rows}
                  />
                  <p className="mt-5 text-xs leading-relaxed text-[#686868] sm:text-sm">
                    {data.cost.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 8. Results, Recovery & Clinical Risks — Open Flowing Editorial Spread */}
          <section className="border-b border-[#171717]/10 bg-white py-20 lg:py-28">
            <div className="rc-container">
              {/* Before & After Editorial Lead */}
              <div className="grid grid-cols-1 items-end gap-8 border-b border-[#171717]/12 pb-16 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <Eyebrow>{data.results.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl">
                    {data.results.h2}
                  </h2>
                  <p className="mt-4 max-w-3xl text-base leading-[1.8] text-[#4A4A4A] sm:text-[17px]">
                    {data.results.body}
                  </p>
                </div>
                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <Link
                    href={data.results.cta.href}
                    className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E30A17]"
                  >
                    {data.results.cta.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Recovery Timeline */}
              <div className="border-b border-[#171717]/12 py-16">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-6">
                    <Eyebrow>{data.recovery.eyebrow}</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                      {data.recovery.h2}
                    </h2>
                  </div>
                  {data.recovery.intro && (
                    <div className="lg:col-span-6">
                      <p className="text-base leading-relaxed text-[#525252]">
                        {data.recovery.intro}
                      </p>
                    </div>
                  )}
                </div>
                <EditorialTable
                  headers={data.recovery.headers}
                  rows={data.recovery.rows}
                />
                <p className="mt-5 max-w-4xl text-sm leading-relaxed text-[#525252]">
                  {data.recovery.note}
                </p>
              </div>

              {/* Risks + Choosing/Travelling — Open 2-Column Hairline Split */}
              <div className="grid grid-cols-1 gap-12 pt-16 lg:grid-cols-12 lg:gap-0 lg:divide-x lg:divide-[#171717]/12">
                <div className="lg:col-span-6 lg:pr-12">
                  <Eyebrow>{data.risks.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                    {data.risks.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-[1.8] text-[#4A4A4A]">
                    {data.risks.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="space-y-10 lg:col-span-6 lg:pl-12">
                  {data.extraSections?.map((sec) => (
                    <div key={sec.h2}>
                      <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                        {sec.h2}
                      </h2>
                      <p className="mt-3 text-base leading-[1.8] text-[#4A4A4A]">
                        {sec.body}
                      </p>
                      {sec.ctas?.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-5">
                          {sec.ctas.map((cta) => (
                            <Link
                              key={cta.label}
                              href={cta.href}
                              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] underline-offset-4 hover:underline"
                            >
                              {cta.label}
                              <ArrowRight
                                aria-hidden="true"
                                className="h-4 w-4"
                              />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {resolvedReferences.length > 0 && (
                    <div className="border-t border-[#EAEAEA] pt-6">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                        Medical References (Educational)
                      </p>
                      <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#525252]">
                        {resolvedReferences.map((ref) => (
                          <li key={ref.url}>
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline decoration-[#EAEAEA] underline-offset-4 transition-colors hover:text-[#E30A17] hover:decoration-[#E30A17]"
                            >
                              {ref.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 8b. Polished Editorial Related Treatments & Clinic Locations Showcase */}
          <section
            aria-label="Related guides and clinic locations"
            className="border-b border-[#EAEAEA] bg-white py-16 lg:py-24"
          >
            <div className="rc-container space-y-10">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <Eyebrow>Continue Exploring</Eyebrow>
                  <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
                    Related Treatments &amp; Clinic Locations
                  </h2>
                  <RedLine delay={0.1} className="mt-4 w-14" />
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#525252]">
                  Explore sibling Ryan Clinic procedures, essential planning
                  guides, and active clinic centres across India.
                </p>
              </div>

              {/* 3 Alternating Blush & Pale Blue-Gray Editorial Treatment Cards */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {RELATED_TREATMENTS.filter((t) => t.slug !== data.slug).map(
                  (item, idx) => {
                    const isBlush = idx % 2 === 0;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17]/45 hover:shadow-[0_20px_44px_-28px_rgba(23,23,23,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                          isBlush
                            ? "border-[#F3E2E2] bg-[#FFF7F7]"
                            : "border-[#E2E8F0] bg-[#F5F8FB]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#E30A17]">
                              0{idx + 1}
                            </span>
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#525252] ring-1 ring-black/5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-[#E30A17] group-hover:text-white">
                              <ArrowRight
                                aria-hidden="true"
                                className="h-4 w-4"
                              />
                            </span>
                          </div>
                          <span className="mt-4 block font-display text-lg font-extrabold text-[#171717] transition-colors group-hover:text-[#E30A17]">
                            {item.label}
                          </span>
                          <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                            {item.note}
                          </p>
                        </div>
                        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-black/[0.06] pt-3.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#171717] transition-colors group-hover:text-[#E30A17]">
                          View treatment guide
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          />
                        </span>
                      </Link>
                    );
                  }
                )}
              </div>

              {/* 12-Col Structured Planning Guides & Active Clinic Locations Bar */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4]/75 p-6 lg:col-span-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                    Essential Planning Guides
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {PLANNING_GUIDES.map((g) => (
                      <Link
                        key={g.href}
                        href={g.href}
                        className="group flex items-center justify-between rounded-xl border border-[#EAEAEA] bg-white px-4 py-3 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                      >
                        <span>{g.label}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-[#E30A17] transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4]/75 p-6 lg:col-span-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                    Book an In-Person Assessment Near You
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
                    Visit any active Ryan Clinic centre across India for a
                    doctor-led scalp evaluation.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {ACTIVE_BRANCHES.map((b) => (
                      <Link
                        key={b.href}
                        href={b.href}
                        className="group inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white px-4 py-2 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                      >
                        <MapPin
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-[#E30A17] transition-colors group-hover:text-white"
                        />
                        <span>{b.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 9. Resolved FAQs (synced with FAQPage JSON-LD) */}
          <CityFaqAccordion
            eyebrow="Patient Questions"
            groups={[{ h2: data.faqs.h2, items: resolvedFaqItems }]}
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
