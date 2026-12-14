import Link from "next/link";
import { ArrowRight, Info, ShieldAlert, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";

function DataTable({ headers, rows }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
        <thead>
          <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
            {headers.map((h) => (
              <th
                key={h}
                className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EAEAEA]">
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className="hover:bg-[#FFF8F5]/40">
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
  const stepsAfterSuitability =
    data.slug === "male-hair-transplant" ||
    data.slug === "female-hair-transplant";

  const stepsSection = (
    <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
      <div className="rc-container">
        <div className="max-w-3xl">
          <Eyebrow>{data.steps.eyebrow}</Eyebrow>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
            {data.steps.h2}
          </h2>
          <RedLine delay={0.1} className="mt-5 w-16" />
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.steps.items.map((step, idx) => (
            <li
              key={step.h3}
              className="rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/50 p-6 sm:p-7"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E30A17] text-xs font-extrabold text-white">
                0{idx + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#171717]">
                {step.h3}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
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
          {/* 1. Shared Red-Gradient Editorial Banner */}
          <InnerPageHero
            parentBreadcrumb={{ label: "Services", href: "/services" }}
            breadcrumbLabel={data.breadcrumbLabel}
            eyebrow={data.eyebrow}
            h1={data.hero.h1}
            subhead={data.hero.subhead}
            body={data.hero.body}
            primaryCta={data.hero.primaryCta}
            secondaryCta={data.hero.secondaryCta}
            headingId={`${data.slug}-hero-heading`}
          />

          {/* 2. Definition / Overview */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>{data.definition.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  {data.definition.h2}
                </h2>
                <RedLine delay={0.1} className="mt-5 w-16" />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                  {data.definition.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Why Consider Ryan Clinic */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>{data.whyConsider.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  {data.whyConsider.h2}
                </h2>
                <RedLine delay={0.1} className="mt-5 w-16" />
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.whyConsider.items.map((item, idx) => (
                  <article
                    key={item.h3}
                    className="rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-xs sm:p-7"
                  >
                    <span className="text-xs font-extrabold tracking-[0.2em] text-[#E30A17]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#171717]">
                      {item.h3}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                      {item.body}
                    </p>
                  </article>
                ))}
              </div>

              {data.whyConsider.ctas?.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-3">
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
          </section>

          {/* Optional Condition + Scale (Male Norwood / Female Ludwig) */}
          {(data.conditionBlock || data.scaleTable) && (
            <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
              <div className="rc-container space-y-14">
                {data.conditionBlock && (
                  <div className="max-w-3xl">
                    <Eyebrow>{data.conditionBlock.eyebrow}</Eyebrow>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                      {data.conditionBlock.h2}
                    </h2>
                    <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                      {data.conditionBlock.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                )}

                {data.scaleTable && (
                  <div>
                    <div className="max-w-3xl">
                      <Eyebrow>{data.scaleTable.eyebrow}</Eyebrow>
                      <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                        {data.scaleTable.h2}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-[#525252]">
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

          {/* Optional Areas Treated (Male) */}
          {data.areasBlock && (
            <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-20">
              <div className="rc-container">
                <Eyebrow>{data.areasBlock.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  {data.areasBlock.h2}
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {data.areasBlock.items.map((item) => (
                    <article
                      key={item.h3}
                      className="rounded-2xl border border-[#EAEAEA] bg-white p-6"
                    >
                      <h3 className="font-display text-lg font-bold text-[#171717]">
                        {item.h3}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {item.body}
                      </p>
                    </article>
                  ))}
                </div>
                {data.areasBlock.ctas?.length > 0 && (
                  <div className="mt-7 flex flex-wrap gap-3">
                    {data.areasBlock.ctas.map((cta) => (
                      <Link
                        key={cta.label}
                        href={cta.href}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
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

          {/* 4. Procedure Steps (FUE & Sapphire FUE placement: before Comparison) */}
          {!stepsAfterSuitability && stepsSection}

          {/* 5. Technique Comparison Table */}
          {data.comparison && (
            <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
              <div className="rc-container">
                <div className="max-w-3xl">
                  <Eyebrow>{data.comparison.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    {data.comparison.h2}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                    {data.comparison.intro}
                  </p>
                </div>

                <DataTable
                  headers={data.comparison.headers}
                  rows={data.comparison.rows}
                />

                {data.comparison.note && (
                  <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#525252] sm:text-base">
                    {data.comparison.note}
                  </p>
                )}

                {data.comparison.ctas?.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-4">
                    {data.comparison.ctas.map((cta) => (
                      <Link
                        key={cta.label}
                        href={cta.href}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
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
                <div className="max-w-3xl rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-8">
                  <Eyebrow>{data.shavingNote.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717]">
                    {data.shavingNote.h2}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    {data.shavingNote.body}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* 6. Suitability */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>{data.suitability.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  {data.suitability.h2}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                  {data.suitability.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {data.suitability.unsuitableBlock && (
                  <div className="mt-7 rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5] p-6">
                    <h3 className="font-display text-lg font-bold text-[#171717]">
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
            </div>
          </section>

          {/* 6b. Procedure Steps (Male & Female placement: after Techniques/Shaving/Suitability) */}
          {stepsAfterSuitability && stepsSection}

          {/* 7. Cost & Illustrative Table */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>{data.cost.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  {data.cost.h2}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                  {data.cost.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B90812]">
                  <Info aria-hidden="true" className="h-3.5 w-3.5" />
                  Illustrative Arithmetic Only
                </span>
                <DataTable headers={data.cost.headers} rows={data.cost.rows} />
                <p className="mt-4 text-sm leading-relaxed text-[#686868]">
                  {data.cost.disclaimer}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {data.cost.ctas.map((cta) => (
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
              </div>
            </div>
          </section>

          {/* 8. Results, Recovery & Risks */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container space-y-14">
              {/* Before & After */}
              <div className="max-w-3xl rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-8">
                <Eyebrow>{data.results.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                  {data.results.h2}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  {data.results.body}
                </p>
                <div className="mt-6">
                  <Link
                    href={data.results.cta.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                  >
                    {data.results.cta.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Recovery Table */}
              <div>
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>{data.recovery.eyebrow}</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                    {data.recovery.h2}
                  </h2>
                  {data.recovery.intro && (
                    <p className="mt-4 text-base leading-relaxed text-[#525252]">
                      {data.recovery.intro}
                    </p>
                  )}
                </div>
                <div className="max-w-3xl">
                  <DataTable
                    headers={data.recovery.headers}
                    rows={data.recovery.rows}
                  />
                  <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                    {data.recovery.note}
                  </p>
                </div>
              </div>

              {/* Risks */}
              <div className="max-w-3xl rounded-3xl border border-[#EAEAEA] bg-white p-8 shadow-xs">
                <div className="flex items-center gap-2 text-[#E30A17]">
                  <ShieldAlert aria-hidden="true" className="h-5 w-5" />
                  <Eyebrow>{data.risks.eyebrow}</Eyebrow>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                  {data.risks.h2}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#525252]">
                  {data.risks.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>

              {/* Extra Sections (Choosing a Clinic / Travelling) */}
              {data.extraSections?.map((sec) => (
                <div key={sec.h2} className="max-w-3xl">
                  <h2 className="font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                    {sec.h2}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    {sec.body}
                  </p>
                  {sec.ctas?.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {sec.ctas.map((cta) => (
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
              ))}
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
