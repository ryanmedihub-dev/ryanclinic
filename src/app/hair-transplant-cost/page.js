import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  Info,
  Layers,
  MapPin,
  Microscope,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";
import CostCalculator from "@/components/cost/CostCalculator";
import { buildPageMetadata } from "@/lib/seo";
import {
  COST_SEO,
  GRAFT_COUNT_ROWS,
  TECHNIQUE_COST_ROWS,
  QUOTE_INCLUSIONS_ROWS,
  COST_FAQ_GROUPS,
  buildCostJsonLd,
} from "@/data/costData";

export const metadata = buildPageMetadata({
  title: COST_SEO.title,
  description: COST_SEO.description,
  canonicalPath: COST_SEO.canonicalUrl,
  ogImageAlt: COST_SEO.ogImageAlt,
});

const COST_FACTORS = [
  {
    icon: Layers,
    h3: "Extent and pattern of hair loss",
    body: "Frontal recession, mid-scalp thinning and crown baldness need different coverage plans. A larger area does not automatically mean a larger safe graft count.",
  },
  {
    icon: Microscope,
    h3: "Donor quality and graft requirements",
    body: "Hair calibre, density, follicular distribution and available donor supply influence both coverage and the planned procedure. The hair transplant cost in India should reflect an individually assessed plan.",
  },
  {
    icon: Stethoscope,
    h3: "Surgical method and complexity",
    body: "Revision cases, scarred areas and certain hair characteristics may require extra planning or time.",
  },
  {
    icon: ShieldCheck,
    h3: "Clinician involvement and facility standards",
    body: "Ask who diagnoses hair loss, performs surgical steps, supervises care and manages complications. Compare qualifications, hygiene practices and patient follow-up rather than cost alone.",
  },
  {
    icon: MapPin,
    h3: "Geography and travel expenses",
    body: "Clinic operating expenses and travelling for treatment can affect your overall budget. The hair transplant cost in India is not uniform across cities.",
  },
];

const CITY_LINKS = [
  { label: "Delhi", href: "/hair-transplant-in-delhi" },
  { label: "Mumbai", href: "/hair-transplant-in-mumbai" },
  { label: "Hyderabad", href: "/hair-transplant-in-hyderabad" },
  { label: "Gurgaon", href: "/hair-transplant-in-gurgaon" },
  { label: "Noida", href: "/hair-transplant-in-noida" },
];

export default function HairTransplantCostPage() {
  const jsonLdSchemas = buildCostJsonLd();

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
          {/* 1. Full-Screen Split Red-Left / Clinic-Image-Right Hero */}
          <InnerPageHero
            compact
            breadcrumbLabel="Hair Transplant Cost"
            eyebrow="Ryan Clinic · Pricing Guide"
            h1="Hair Transplant Cost in India"
            subhead="Understand your treatment budget before making a decision."
            body="Planning a hair transplant? The hair transplant cost in India depends on the graft count, surgical approach, clinician involvement and what the quoted package includes. Ryan Clinic helps you explore a personalised treatment plan and understand the expenses to discuss before booking."
            primaryCta={{
              label: "Request a Personalised Cost Estimate",
              href: "/contact-us",
            }}
            secondaryCta={{
              label: "Book a Consultation",
              href: "/contact-us",
            }}
            imageSrc="/images/clinic/service-3.jpg"
            imageAlt="Ryan Clinic hair transplant consultation and cost planning"
            headingId="cost-hero-heading"
          />

          {/* 2. Market Reference, Visual Formula & Transparent Written Estimate */}
          <section className="relative overflow-hidden border-b border-[#EFEFEF] bg-white py-16 md:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(#E5D5D6 1px, transparent 1px)",
                backgroundSize: "26px 26px",
              }}
            />

            <div className="rc-container relative space-y-14">
              {/* Top Asymmetric Spread: Narrative + Visual Market Snapshot */}
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <Eyebrow>Market Reference &amp; Formula</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl">
                    How Much Is the Hair Transplant Cost in India?
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-16" />
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                    <p>
                      As a market reference, the independent directory Cost of
                      Hair Transplant estimates standard FUE at Rs 30–60 per
                      graft in 2026, while TrichoTalk reports commonly published
                      FUE rates of Rs 35–75. Some clinics charge well outside
                      these figures. These are third-party estimates, not a
                      national statistical average or Ryan Clinic rates.
                    </p>
                    <p>
                      For example, 2,000 grafts at Rs 50 per graft would amount
                      to Rs 1,00,000 before additional charges. The hair
                      transplant cost in India cannot be determined accurately
                      from a photograph or a baldness grade alone.
                    </p>
                  </div>
                </div>

                {/* Visual At-a-Glance Reference Card (Strictly reflecting approved numbers above) */}
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-3xl border border-[#F3D5D7] bg-gradient-to-br from-[#FFF8F8] via-white to-[#F5F8FB] p-6 shadow-[0_18px_48px_-32px_rgba(227,10,23,0.22)] sm:p-7">
                    <div className="flex items-center justify-between gap-2 border-b border-[#EFE2E3] pb-4">
                      <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E30A17]">
                        Third-Party Market Benchmarks
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#686868] ring-1 ring-[#EAEAEA]">
                        Reference Only
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div className="rounded-2xl border border-[#EFE6E6] bg-white p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                          Cost of Hair Transplant (2026)
                        </p>
                        <p className="mt-2 font-display text-2xl font-extrabold tabular-nums text-[#171717]">
                          Rs 30–60
                        </p>
                        <p className="mt-0.5 text-xs text-[#686868]">
                          per graft · standard FUE
                        </p>
                      </div>
                      <div className="rounded-2xl border border-[#E3EAF2] bg-[#F5F8FB] p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                          TrichoTalk Published
                        </p>
                        <p className="mt-2 font-display text-2xl font-extrabold tabular-nums text-[#171717]">
                          Rs 35–75
                        </p>
                        <p className="mt-0.5 text-xs text-[#686868]">
                          per graft · commonly published
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-[#F5D0D3] bg-[#FFF4F4]/90 p-4">
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#B90812]">
                        Worked Arithmetic Example
                      </p>
                      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold tabular-nums text-[#404040]">
                          2,000 grafts × Rs 50 / graft
                        </span>
                        <span className="font-display text-xl font-extrabold tabular-nums text-[#171717]">
                          = Rs 1,00,000
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#686868]">
                        Before additional charges · Not Ryan Clinic rates
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Split: Visual Formula Architecture + Light Written Estimate Card */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left: How Calculated + Visual Formula */}
                <div className="rounded-3xl border border-[#EFE6E6] bg-[#FFF9F9] p-7 sm:p-9 lg:col-span-7">
                  <div className="flex items-center gap-2.5 text-[#E30A17]">
                    <Scale aria-hidden="true" className="h-5 w-5" />
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em]">
                      Pricing Structure
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-[28px]">
                    How Is Hair Transplant Cost in India Calculated?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    When a clinic charges per graft, multiply the planned graft
                    count by the applicable rate and add any excluded services
                    and taxes. For package pricing, ask what graft count and
                    care are included.
                  </p>

                  {/* Visual Equation Card */}
                  <div className="mt-6 rounded-2xl border border-[#F1D9DB] bg-white p-5 shadow-xs sm:p-6">
                    <h3 className="font-display text-base font-extrabold text-[#171717]">
                      Graft pricing formula
                    </h3>

                    <div className="mt-4 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold sm:text-sm">
                        <span className="rounded-lg bg-[#FFF4F4] px-3 py-1.5 text-[#B90812]">
                          Planned graft count
                        </span>
                        <span className="font-extrabold text-[#737373]">×</span>
                        <span className="rounded-lg bg-[#F5F8FB] px-3 py-1.5 text-[#171717]">
                          Price per graft
                        </span>
                        <span className="font-extrabold text-[#737373]">=</span>
                        <span className="rounded-lg border border-[#EAEAEA] bg-white px-3 py-1.5 text-[#171717]">
                          Base procedure estimate
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold sm:text-sm">
                        <span className="rounded-lg border border-[#EAEAEA] bg-white px-3 py-1.5 text-[#171717]">
                          Base estimate
                        </span>
                        <span className="font-extrabold text-[#737373]">+</span>
                        <span className="rounded-lg bg-[#F5F8FB] px-3 py-1.5 text-[#171717]">
                          Excluded charges
                        </span>
                        <span className="font-extrabold text-[#737373]">+</span>
                        <span className="rounded-lg bg-[#F5F8FB] px-3 py-1.5 text-[#171717]">
                          Applicable taxes
                        </span>
                        <span className="font-extrabold text-[#737373]">=</span>
                        <span className="rounded-lg bg-[#E30A17] px-3 py-1.5 text-white">
                          Final payable amount
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 border-t border-[#F2F2F2] pt-3.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                      Base procedure estimate = planned graft count × price per
                      graft. Final payable amount = base estimate + excluded
                      charges + applicable taxes.
                    </p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#525252] sm:text-base">
                    A graft contains one or more hairs. When comparing hair
                    transplant cost in India, check whether the unit is a graft
                    or an individual hair. These units are not interchangeable.
                  </p>
                </div>

                {/* Right: Pure Light Luminous Written Estimate Card (NO dark theme) */}
                <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#F3C8CB] bg-gradient-to-br from-white via-[#FFF7F7] to-[#FFF0F1] p-7 shadow-[0_20px_50px_-34px_rgba(227,10,23,0.28)] sm:p-9 lg:col-span-5">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#E30A17] via-[#FF5A65] to-[#F8D8DA]"
                  />

                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F8D8DA] bg-white text-[#E30A17] shadow-xs">
                      <FileCheck2 aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                      Transparent Quotation
                    </p>
                    <h2 className="mt-2.5 font-display text-2xl font-extrabold leading-tight text-[#171717] sm:text-[28px]">
                      Request a Written Treatment Estimate
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#525252]">
                      Ask for the proposed treatment area, graft count,
                      clinician responsibilities, price inclusions and follow-up
                      schedule. A clear quotation helps you compare like-for-like
                      care.
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#F2DADB] pt-5">
                      {[
                        "Proposed treatment area & graft count",
                        "Clinician responsibilities",
                        "Price inclusions & follow-up schedule",
                      ].map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2.5 text-sm font-semibold text-[#2B2B2B]"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-[#E30A17]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/contact-us"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-14px_rgba(227,10,23,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#B90812] sm:w-auto"
                    >
                      Discuss Your Graft and Cost Estimate
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. By Graft Count Matrix + By Technique Matrix + Interactive Budget Calculator */}
          <section className="border-b border-[#EFEFEF] bg-gradient-to-b from-[#FFF9F9] via-[#FFFDFD] to-white py-16 md:py-24">
            <div className="rc-container space-y-20">
              {/* 7-Row Graft Count Matrix */}
              <div>
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-3xl">
                    <Eyebrow>Illustrative Examples</Eyebrow>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl">
                      Hair Transplant Cost in India by Graft Count
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                      The table below demonstrates how different sample rates
                      change the base surgery amount. Rates are illustrative for
                      budgeting, not advertised Ryan Clinic prices or verified
                      market limits.
                    </p>
                  </div>

                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F8D8DA] bg-[#FFF2F3] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#B90812]">
                      <Info aria-hidden="true" className="h-3.5 w-3.5" />
                      Illustrative Arithmetic Only
                    </span>
                  </div>
                </div>

                <div className="mt-7 overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white shadow-[0_18px_50px_-34px_rgba(23,23,23,0.16)]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:text-base">
                      <thead>
                        <tr className="border-b border-[#EAEAEA] bg-[#FAFAFA]">
                          <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#525252]">
                            Grafts
                          </th>
                          <th className="bg-[#F5F8FB] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717]">
                            Rs 40/graft
                          </th>
                          <th className="bg-[#FFF4F4] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#B90812]">
                            Rs 70/graft
                          </th>
                          <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717]">
                            Rs 100/graft
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0F0F0]">
                        {GRAFT_COUNT_ROWS.map((row) => (
                          <tr
                            key={row[0]}
                            className="group transition-colors hover:bg-[#FFF9F9]"
                          >
                            <td className="px-6 py-4 font-display font-extrabold tabular-nums text-[#171717]">
                              <span className="inline-flex items-center gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="h-2 w-2 rounded-full bg-[#E30A17]/30 transition-colors group-hover:bg-[#E30A17]"
                                />
                                {row[0]}
                              </span>
                            </td>
                            <td className="bg-[#F5F8FB]/55 px-6 py-4 font-semibold tabular-nums text-[#404040]">
                              {row[1]}
                            </td>
                            <td className="bg-[#FFF4F4]/55 px-6 py-4 font-bold tabular-nums text-[#171717]">
                              {row[2]}
                            </td>
                            <td className="px-6 py-4 font-semibold tabular-nums text-[#404040]">
                              {row[3]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  The final hair transplant cost in India may include additional
                  items. No particular graft count is recommended by this table.
                  Larger sessions may be unsuitable if donor supply is limited.
                </p>
              </div>

              {/* 4-Row Technique Comparison Matrix */}
              <div>
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-3xl">
                    <Eyebrow>Method Comparison</Eyebrow>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl">
                      Hair Transplant Cost in India by Technique
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/fue-hair-transplant"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D0D3] bg-[#FFF7F7] px-4 py-2 text-xs font-bold text-[#B90812] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                    >
                      Explore FUE
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/sapphire-fue-hair-transplant"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE5EE] bg-[#F5F8FB] px-4 py-2 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#FFF7F7] hover:text-[#E30A17]"
                    >
                      Explore Sapphire FUE
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="mt-7 overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white shadow-[0_18px_50px_-34px_rgba(23,23,23,0.14)]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] border-collapse text-left text-sm sm:text-base">
                      <thead>
                        <tr className="border-b border-[#EAEAEA] bg-[#FFF8F8]">
                          <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717]">
                            Method
                          </th>
                          <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717]">
                            How it differs
                          </th>
                          <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717]">
                            Pricing consideration
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0F0F0]">
                        {TECHNIQUE_COST_ROWS.map(([m, d, p], idx) => (
                          <tr
                            key={m}
                            className="transition-colors hover:bg-[#FFF9F9]"
                          >
                            <td className="px-6 py-4.5">
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs font-extrabold text-[#E30A17]">
                                  0{idx + 1}
                                </span>
                                <span className="font-display font-extrabold text-[#171717]">
                                  {m}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4.5 text-[#525252]">{d}</td>
                            <td className="px-6 py-4.5 text-[#525252]">{p}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  FUE hair transplant cost in India and Sapphire FUE hair
                  transplant cost in India vary across clinics. FUT and
                  implanter-based procedures are shown for general comparison,
                  not as a claim that Ryan Clinic offers them. An expensive
                  instrument or technique alone does not guarantee better
                  outcomes.
                </p>
              </div>

              {/* Estimate Your Budget + Interactive CostCalculator */}
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Budgeting Tool</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl">
                    Estimate Your Budget
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                    Use the graft-count and sample-rate calculator to understand
                    the possible base cost. A clinical consultation is required
                    to establish the actual hair transplant cost in India and
                    whether surgery is appropriate.
                  </p>
                </div>

                <CostCalculator />
              </div>
            </div>
          </section>

          {/* 4. What Affects Cost (Sticky Editorial Ledger — Zero Grid Orphans) + Quote Inclusions */}
          <section className="border-b border-[#EFEFEF] bg-white py-16 md:py-24">
            <div className="rc-container space-y-20">
              {/* 5 Cost Factors — Balanced 12-Col Sticky Split */}
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:sticky lg:top-28 lg:col-span-5">
                  <Eyebrow>Cost Factors</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl">
                    What Affects Hair Transplant Cost in India?
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-16" />

                  <div className="mt-8 overflow-hidden rounded-3xl border border-[#EFE6E6] bg-[#FFF9F9] p-3 shadow-[0_18px_46px_-34px_rgba(23,23,23,0.2)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                      <Image
                        src="/images/clinic/service-1.jpg"
                        alt="Clinical scalp evaluation and treatment planning at Ryan Clinic"
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  {COST_FACTORS.map((item, idx) => {
                    const Icon = item.icon;
                    const tintClass =
                      idx % 2 === 0
                        ? "border-[#F1E2E3] bg-[#FFF9F9]"
                        : "border-[#E3EAF2] bg-[#F5F8FB]";

                    return (
                      <article
                        key={item.h3}
                        className={`group rounded-3xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17]/35 hover:shadow-[0_16px_38px_-28px_rgba(23,23,23,0.18)] sm:p-7 ${tintClass}`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#171717]/8 bg-white text-[#E30A17] shadow-xs">
                            <Icon aria-hidden="true" className="h-5 w-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-display text-lg font-extrabold text-[#171717] sm:text-xl">
                                {item.h3}
                              </h3>
                              <span className="font-mono text-xs font-extrabold tracking-[0.18em] text-[#E30A17]">
                                0{idx + 1}
                              </span>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                              {item.body}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* Quote Inclusions Checklist Ledger */}
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Quote Checklist</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl">
                    Hair Transplant Cost in India: What Is Included?
                  </h2>
                </div>

                <div className="mt-7 overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white shadow-[0_18px_50px_-34px_rgba(23,23,23,0.14)]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[500px] border-collapse text-left text-sm sm:text-base">
                      <thead>
                        <tr className="border-b border-[#EAEAEA] bg-[#FFF8F8]">
                          <th className="w-[34%] px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717]">
                            Quote item
                          </th>
                          <th className="px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#171717]">
                            What to confirm
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0F0F0]">
                        {QUOTE_INCLUSIONS_ROWS.map(([item, confirm], idx) => (
                          <tr
                            key={item}
                            className={`transition-colors hover:bg-[#FFF9F9] ${
                              idx % 2 === 1 ? "bg-[#FAFAFA]/60" : "bg-white"
                            }`}
                          >
                            <td className="px-6 py-4 font-display font-bold text-[#171717]">
                              <span className="inline-flex items-center gap-2.5">
                                <CheckCircle2
                                  aria-hidden="true"
                                  className="h-4 w-4 shrink-0 text-[#E30A17]"
                                />
                                {item}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-[#525252]">
                              {confirm}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  When comparing the hair transplant cost in India, request a
                  breakdown of every included and excluded item. Do not assume
                  PRP, medicines or future procedures are automatically part of
                  the quote.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Cities, Male/Female, Lower Cost, EMI/Insurance, Before Booking, Why Discuss */}
          <section className="border-b border-[#EFEFEF] bg-[#FFF9F9] py-16 md:py-24">
            <div className="rc-container space-y-8">
              {/* Row 1: Asymmetric 7/5 Spread */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Cities Card — Pure White */}
                <div className="flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-white p-7 shadow-[0_14px_38px_-30px_rgba(23,23,23,0.16)] sm:p-9 lg:col-span-7">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#F5D0D3] bg-[#FFF6F6] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E30A17]">
                      <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                      Active Locations
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-extrabold text-[#171717] sm:text-[28px]">
                      Hair Transplant Cost in India Across Major Cities
                    </h2>
                    <div className="mt-4 space-y-3.5 text-base leading-relaxed text-[#525252]">
                      <p>
                        When comparing Delhi, Mumbai, Hyderabad, Gurugram or
                        other cities, evaluate the proposed graft plan, medical
                        team, package inclusions and travel requirements. A
                        lower advertised rate may not be the lowest total
                        expense.
                      </p>
                      <p>
                        Ask Ryan Clinic to confirm available treatment locations
                        and appointment arrangements. If you travel, allow for
                        accommodation, transport, time away from work and
                        follow-up.
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#F0F0F0] pt-5">
                    <div className="flex flex-wrap gap-2.5">
                      {CITY_LINKS.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D8DA] bg-[#FFF7F7] px-4 py-2 text-xs font-bold text-[#171717] transition-all hover:-translate-y-0.5 hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                        >
                          {c.label}
                          <ArrowRight
                            aria-hidden="true"
                            className="h-3 w-3 opacity-70"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Male/Female + Lower Cost — Pale Blue-Gray Editorial Surface */}
                <div className="rounded-3xl border border-[#DCE5EF] bg-[#F5F8FB] p-7 sm:p-9 lg:col-span-5">
                  <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                    Male and Female Hair Transplant Cost in India
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-[#525252]">
                    Pricing for men and women is driven by individual clinical
                    needs rather than gender alone. A diagnosis is particularly
                    important when hair loss is diffuse or unstable. Not
                    everyone needs a hair transplant.
                  </p>

                  <div className="mt-6 border-t border-[#DCE5EF] pt-6">
                    <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                      Is a Lower Hair Transplant Cost in India Always Better?
                    </h2>
                    <p className="mt-3.5 text-base leading-relaxed text-[#525252]">
                      Compare the quality and suitability of treatment, not just
                      the price. Check medical registration, relevant
                      experience, individual planning, donor preservation,
                      consented results and aftercare. No price guarantees
                      successful growth.
                    </p>
                  </div>
                </div>
              </div>

              {/* Row 2: EMI/Insurance + Risks & Consent */}
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="rounded-3xl border border-[#F1DADB] bg-white p-7 shadow-[0_14px_38px_-30px_rgba(23,23,23,0.14)] sm:p-9">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF4F4] text-[#E30A17]">
                    <CreditCard aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-extrabold text-[#171717]">
                    EMI, Insurance and Long-Term Costs
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-[#525252]">
                    Ask whether financing is available and confirm all repayment
                    terms. Elective cosmetic procedures may not be covered by
                    insurance. Long-term hair loss management, follow-up or
                    further treatment can affect the total hair transplant cost
                    in India.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] border-l-4 border-l-[#E30A17] bg-white p-7 shadow-[0_14px_38px_-30px_rgba(23,23,23,0.14)] sm:p-9">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <ShieldAlert aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>Risks &amp; Consent</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717]">
                    What to Expect Before Booking
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-[#525252]">
                    Hair transplantation involves surgical risks such as
                    bleeding, infection, scarring and unsatisfactory growth. An
                    assessment should address alternatives, expected coverage,
                    recovery and future hair loss before consent. Ask about the
                    likely costs of follow-up and possible additional care.
                  </p>
                </div>
              </div>

              {/* Row 3: Why Discuss with Ryan Clinic — Full-Width Luminous White-to-Blush Banner */}
              <div className="relative overflow-hidden rounded-3xl border border-[#F2CFD2] bg-gradient-to-br from-white via-[#FFF7F7] to-[#F5F8FB] p-8 shadow-[0_20px_50px_-34px_rgba(227,10,23,0.22)] sm:p-10 lg:p-12">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-2xl">
                    <Eyebrow>Next Step</Eyebrow>
                    <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#171717] sm:text-3xl">
                      Why Discuss Hair Transplant Cost in India with Ryan
                      Clinic?
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                      Start with a consultation to understand your options and
                      the factors that shape your budget. Review comparable
                      patient results, discuss who will carry out treatment and
                      request a written estimate before paying a deposit.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 lg:shrink-0">
                    <Link
                      href="/doctors"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D8D8D8] bg-white px-5 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                    >
                      Meet Our Doctors
                    </Link>
                    <Link
                      href="/hair-transplant-results"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D8D8D8] bg-white px-5 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                    >
                      View Patient Results
                    </Link>
                    <Link
                      href="/contact-us"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white shadow-[0_12px_28px_-14px_rgba(227,10,23,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#B90812]"
                    >
                      Book a Consultation
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. All 11 Approved Cost FAQs (Unified Sticky 2-Column Layout) */}
          <CityFaqAccordion
            eyebrow="Pricing Questions"
            groups={COST_FAQ_GROUPS}
            citySlug="cost"
          />

          {/* 7. Unified Final Consultation CTA */}
          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Personalised Cost Estimate"
            heading="Get Your Personalised Hair Transplant Cost in India"
            body="A realistic estimate begins with understanding your hair loss and the available donor area. Discuss options, costs and follow-up with the treating clinician."
            ctaLabel="Request a Cost Estimate"
            ctaHref="/contact-us"
            secondaryLabel="View All Services"
            secondaryHref="/fue-hair-transplant"
            disclaimer="Medical and pricing disclaimer: Information is educational. Sample rates and third-party market estimates are not Ryan Clinic quotations. Suitability, results, charges and recovery vary. Obtain a current written quote and individual clinical advice."
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
