import Link from "next/link";
import { ArrowRight, ShieldAlert, Info } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";
import CostCalculator from "@/components/cost/CostCalculator";
import {
  COST_SEO,
  GRAFT_COUNT_ROWS,
  TECHNIQUE_COST_ROWS,
  QUOTE_INCLUSIONS_ROWS,
  COST_FAQ_GROUPS,
  buildCostJsonLd,
} from "@/data/costData";

export const metadata = {
  title: COST_SEO.title,
  description: COST_SEO.description,
  alternates: {
    canonical: COST_SEO.canonicalUrl,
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
    locale: "en_IN",
    type: "website",
    title: COST_SEO.title,
    description: COST_SEO.description,
    url: COST_SEO.canonicalUrl,
    siteName: "Ryan Clinic",
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: COST_SEO.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: COST_SEO.title,
    description: COST_SEO.description,
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        alt: COST_SEO.ogImageAlt,
      },
    ],
  },
};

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
          {/* 1. Shared Red-Gradient InnerPageHero (no unapproved legacy photo) */}
          <InnerPageHero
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
            headingId="cost-hero-heading"
          />

          {/* 2. How Much + How Calculated + Written Estimate */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div className="max-w-3xl">
                <Eyebrow>Market Reference &amp; Formula</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  How Much Is the Hair Transplant Cost in India?
                </h2>
                <RedLine delay={0.1} className="mt-5 w-16" />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                  <p>
                    As a market reference, the independent directory Cost of
                    Hair Transplant estimates standard FUE at Rs 30–60 per graft
                    in 2026, while TrichoTalk reports commonly published FUE
                    rates of Rs 35–75. Some clinics charge well outside these
                    figures. These are third-party estimates, not a national
                    statistical average or Ryan Clinic rates.
                  </p>
                  <p>
                    For example, 2,000 grafts at Rs 50 per graft would amount to
                    Rs 1,00,000 before additional charges. The hair transplant
                    cost in India cannot be determined accurately from a
                    photograph or a baldness grade alone.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-8">
                  <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                    How Is Hair Transplant Cost in India Calculated?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    When a clinic charges per graft, multiply the planned graft
                    count by the applicable rate and add any excluded services
                    and taxes. For package pricing, ask what graft count and
                    care are included.
                  </p>
                  <div className="mt-5 rounded-2xl border border-[#EAEAEA] bg-white p-5">
                    <h3 className="font-display text-base font-bold text-[#171717]">
                      Graft pricing formula
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                      Base procedure estimate = planned graft count × price per
                      graft. Final payable amount = base estimate + excluded
                      charges + applicable taxes.
                    </p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                    A graft contains one or more hairs. When comparing hair
                    transplant cost in India, check whether the unit is a graft
                    or an individual hair. These units are not interchangeable.
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-3xl border border-[#EAEAEA] bg-[#171717] p-8 text-white">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B73]">
                      Transparent Quotation
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-extrabold">
                      Request a Written Treatment Estimate
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-white/80">
                      Ask for the proposed treatment area, graft count,
                      clinician responsibilities, price inclusions and follow-up
                      schedule. A clear quotation helps you compare like-for-like
                      care.
                    </p>
                  </div>
                  <div className="mt-8">
                    <Link
                      href="/contact-us"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#B90812]"
                    >
                      Discuss Your Graft and Cost Estimate
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 3. By Graft Count Table + By Technique Table + Illustrative Calculator */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container space-y-16">
              {/* 7-Row Graft Count Table */}
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Illustrative Examples</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    Hair Transplant Cost in India by Graft Count
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                    The table below demonstrates how different sample rates
                    change the base surgery amount. Rates are illustrative for
                    budgeting, not advertised Ryan Clinic prices or verified
                    market limits.
                  </p>
                </div>

                <div className="mt-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B90812]">
                    <Info aria-hidden="true" className="h-3.5 w-3.5" />
                    Illustrative Arithmetic Only
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
                  <table className="w-full min-w-[520px] border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Grafts
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Rs 40/graft
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Rs 70/graft
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Rs 100/graft
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {GRAFT_COUNT_ROWS.map((row) => (
                        <tr key={row[0]} className="hover:bg-[#FFF8F5]/40">
                          <td className="px-5 py-3.5 font-bold text-[#171717]">
                            {row[0]}
                          </td>
                          <td className="px-5 py-3.5 text-[#525252]">{row[1]}</td>
                          <td className="px-5 py-3.5 text-[#525252]">{row[2]}</td>
                          <td className="px-5 py-3.5 text-[#525252]">{row[3]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  The final hair transplant cost in India may include additional
                  items. No particular graft count is recommended by this table.
                  Larger sessions may be unsuitable if donor supply is limited.
                </p>
              </div>

              {/* 4-Row Technique Table */}
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Method Comparison</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    Hair Transplant Cost in India by Technique
                  </h2>
                </div>

                <div className="mt-6 overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Method
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          How it differs
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Pricing consideration
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {TECHNIQUE_COST_ROWS.map(([m, d, p]) => (
                        <tr key={m} className="hover:bg-[#FFF8F5]/40">
                          <td className="px-5 py-4 font-bold text-[#171717]">
                            {m}
                          </td>
                          <td className="px-5 py-4 text-[#525252]">{d}</td>
                          <td className="px-5 py-4 text-[#525252]">{p}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  FUE hair transplant cost in India and Sapphire FUE hair
                  transplant cost in India vary across clinics. FUT and
                  implanter-based procedures are shown for general comparison,
                  not as a claim that Ryan Clinic offers them. An expensive
                  instrument or technique alone does not guarantee better
                  outcomes.
                </p>

                <div className="mt-5 flex flex-wrap gap-4">
                  <Link
                    href="/fue-hair-transplant"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                  >
                    Explore FUE
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/sapphire-fue-hair-transplant"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                  >
                    Explore Sapphire FUE
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Estimate Your Budget + Calculator */}
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Budgeting Tool</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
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

          {/* 4. What Affects Cost + What Is Included */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Cost Factors</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    What Affects Hair Transplant Cost in India?
                  </h2>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      h3: "Extent and pattern of hair loss",
                      body: "Frontal recession, mid-scalp thinning and crown baldness need different coverage plans. A larger area does not automatically mean a larger safe graft count.",
                    },
                    {
                      h3: "Donor quality and graft requirements",
                      body: "Hair calibre, density, follicular distribution and available donor supply influence both coverage and the planned procedure. The hair transplant cost in India should reflect an individually assessed plan.",
                    },
                    {
                      h3: "Surgical method and complexity",
                      body: "Revision cases, scarred areas and certain hair characteristics may require extra planning or time.",
                    },
                    {
                      h3: "Clinician involvement and facility standards",
                      body: "Ask who diagnoses hair loss, performs surgical steps, supervises care and manages complications. Compare qualifications, hygiene practices and patient follow-up rather than cost alone.",
                    },
                    {
                      h3: "Geography and travel expenses",
                      body: "Clinic operating expenses and travelling for treatment can affect your overall budget. The hair transplant cost in India is not uniform across cities.",
                    },
                  ].map((item, idx) => (
                    <article
                      key={item.h3}
                      className="rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-6"
                    >
                      <span className="text-xs font-extrabold tracking-[0.2em] text-[#E30A17]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#171717]">
                        {item.h3}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {item.body}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Quote Checklist</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    Hair Transplant Cost in India: What Is Included?
                  </h2>
                </div>

                <div className="mt-6 max-w-4xl overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Quote item
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          What to confirm
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {QUOTE_INCLUSIONS_ROWS.map(([item, confirm]) => (
                        <tr key={item} className="hover:bg-[#FFF8F5]/40">
                          <td className="px-5 py-4 font-bold text-[#171717]">
                            {item}
                          </td>
                          <td className="px-5 py-4 text-[#525252]">
                            {confirm}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#525252] sm:text-base">
                  When comparing the hair transplant cost in India, request a
                  breakdown of every included and excluded item. Do not assume
                  PRP, medicines or future procedures are automatically part of
                  the quote.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Cities + Male/Female + Lower Cost + EMI/Insurance + Before Booking + Why Discuss */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container space-y-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8">
                  <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                    Hair Transplant Cost in India Across Major Cities
                  </h2>
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-[#525252]">
                    <p>
                      When comparing Delhi, Mumbai, Hyderabad, Gurugram or other
                      cities, evaluate the proposed graft plan, medical team,
                      package inclusions and travel requirements. A lower
                      advertised rate may not be the lowest total expense.
                    </p>
                    <p>
                      Ask Ryan Clinic to confirm available treatment locations
                      and appointment arrangements. If you travel, allow for
                      accommodation, transport, time away from work and
                      follow-up.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      { label: "Delhi", href: "/hair-transplant-in-delhi" },
                      { label: "Mumbai", href: "/hair-transplant-in-mumbai" },
                      {
                        label: "Hyderabad",
                        href: "/hair-transplant-in-hyderabad",
                      },
                      { label: "Gurgaon", href: "/hair-transplant-in-gurgaon" },
                      { label: "Noida", href: "/hair-transplant-in-noida" },
                    ].map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="rounded-full border border-[#EAEAEA] bg-[#FFF8F5] px-3 py-1 text-xs font-bold text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8">
                  <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                    Male and Female Hair Transplant Cost in India
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    Pricing for men and women is driven by individual clinical
                    needs rather than gender alone. A diagnosis is particularly
                    important when hair loss is diffuse or unstable. Not
                    everyone needs a hair transplant.
                  </p>
                  <div className="mt-6 border-t border-[#EAEAEA] pt-6">
                    <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                      Is a Lower Hair Transplant Cost in India Always Better?
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#525252]">
                      Compare the quality and suitability of treatment, not just
                      the price. Check medical registration, relevant
                      experience, individual planning, donor preservation,
                      consented results and aftercare. No price guarantees
                      successful growth.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8">
                  <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                    EMI, Insurance and Long-Term Costs
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    Ask whether financing is available and confirm all repayment
                    terms. Elective cosmetic procedures may not be covered by
                    insurance. Long-term hair loss management, follow-up or
                    further treatment can affect the total hair transplant cost
                    in India.
                  </p>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <ShieldAlert aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>Risks &amp; Consent</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717]">
                    What to Expect Before Booking
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    Hair transplantation involves surgical risks such as
                    bleeding, infection, scarring and unsatisfactory growth. An
                    assessment should address alternatives, expected coverage,
                    recovery and future hair loss before consent. Ask about the
                    likely costs of follow-up and possible additional care.
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8 sm:p-10">
                <h2 className="font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                  Why Discuss Hair Transplant Cost in India with Ryan Clinic?
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#525252] sm:text-lg">
                  Start with a consultation to understand your options and the
                  factors that shape your budget. Review comparable patient
                  results, discuss who will carry out treatment and request a
                  written estimate before paying a deposit.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/doctors"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
                  >
                    Meet Our Doctors
                  </Link>
                  <Link
                    href="/hair-transplant-results"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
                  >
                    View Patient Results
                  </Link>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#B90812]"
                  >
                    Book a Consultation
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 6. All 11 Approved Cost FAQs (Both Groups, SSR-Complete) */}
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
            secondaryHref="/services"
            disclaimer="Medical and pricing disclaimer: Information is educational. Sample rates and third-party market estimates are not Ryan Clinic quotations. Suitability, results, charges and recovery vary. Obtain a current written quote and individual clinical advice."
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
