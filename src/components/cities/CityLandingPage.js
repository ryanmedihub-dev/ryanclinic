import Link from "next/link";
import { ArrowRight, MapPin, ShieldAlert, CheckCircle2, Info } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";

function ChoosingClinicBlock({ block }) {
  if (!block) return null;
  return (
    <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-20">
      <div className="rc-container">
        <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8 shadow-sm sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <Eyebrow>{block.eyebrow}</Eyebrow>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
              {block.h2}
            </h2>
            <RedLine delay={0.1} className="mt-4 w-16" />
            <p className="mt-5 text-base leading-relaxed text-[#525252] sm:text-lg">
              {block.body}
            </p>
            {block.ctas?.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {block.ctas.map((cta) => (
                  <Link
                    key={cta.label}
                    href={cta.href}
                    className={
                      cta.primary
                        ? "inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                        : "inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                    }
                  >
                    {cta.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CityLandingPage({ data, jsonLdSchemas }) {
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
          {/* 1. Shared Red-Gradient Editorial Banner (no unverified branch photography) */}
          <InnerPageHero
            breadcrumbLabel={data.breadcrumbLabel}
            eyebrow={data.eyebrow}
            h1={data.hero.h1}
            subhead={data.hero.subhead}
            body={data.hero.body}
            primaryCta={data.hero.primaryCta}
            secondaryCta={data.hero.secondaryCta}
            headingId={`${data.slug}-hero-heading`}
          />

          {/* 2. Overview & At a Glance */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                <div className="lg:col-span-7">
                  <Eyebrow>{data.overview.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    {data.overview.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-16" />
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                    {data.overview.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-6 sm:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                      Key Facts · {data.cityName}
                    </p>
                    <dl className="mt-5 divide-y divide-[#EAEAEA]">
                      {data.overview.highlights.map((item) => (
                        <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                          <dt className="text-xs font-semibold uppercase tracking-wider text-[#686868]">
                            {item.label}
                          </dt>
                          <dd className="mt-1 text-base font-bold text-[#171717]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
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
                {data.whyConsider.intro && (
                  <p className="mt-5 text-base leading-relaxed text-[#525252] sm:text-lg">
                    {data.whyConsider.intro}
                  </p>
                )}
              </div>

              <div
                className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 ${
                  data.whyConsider.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
                }`}
              >
                {data.whyConsider.items.map((item, idx) => (
                  <article
                    key={item.h3}
                    className="flex flex-col rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-xs transition-shadow hover:shadow-md sm:p-7"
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

              {data.whyConsider.cta && (
                <div className="mt-10">
                  <Link
                    href={data.whyConsider.cta.href}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                  >
                    {data.whyConsider.cta.label}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* 4. Treatment Options */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>{data.treatments.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  {data.treatments.h2}
                </h2>
                <RedLine delay={0.1} className="mt-5 w-16" />
                <p className="mt-5 text-base leading-relaxed text-[#525252] sm:text-lg">
                  {data.treatments.intro}
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                {data.treatments.items.map((item) => (
                  <article
                    key={item.h3}
                    className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-7 transition-colors hover:border-[#E30A17]/30"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#171717]">
                        {item.h3}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#525252]">
                        {item.body}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] transition-colors hover:text-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                      >
                        {item.ctaLabel}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Optional Delhi FUT Comparison Block */}
              {data.comparison && (
                <div className="mt-12 rounded-3xl border border-[#EAEAEA] bg-[#171717] p-8 text-white sm:p-10">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B73]">
                    {data.comparison.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                    {data.comparison.h2}
                  </h2>
                  <p className="mt-4 max-w-4xl text-base leading-relaxed text-white/85">
                    {data.comparison.body}
                  </p>
                </div>
              )}

              {/* Suitability */}
              <div className="mt-14 border-t border-[#EAEAEA] pt-12">
                <div className="max-w-3xl">
                  <Eyebrow>{data.suitability.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                    {data.suitability.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                    {data.suitability.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {data.suitability.cta && (
                    <div className="mt-6">
                      <Link
                        href={data.suitability.cta.href}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                      >
                        {data.suitability.cta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* 5. Cost Guidance & Illustrative Examples */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-6">
                  <Eyebrow>{data.cost.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    {data.cost.h2}
                  </h2>
                  <RedLine delay={0.1} className="mt-5 w-16" />
                  <p className="mt-6 text-base leading-relaxed text-[#525252] sm:text-lg">
                    {data.cost.intro}
                  </p>
                  {data.cost.extraBlock && (
                    <div className="mt-6 rounded-2xl border border-[#EAEAEA] bg-white p-6">
                      <h3 className="font-display text-lg font-bold text-[#171717]">
                        {data.cost.extraBlock.h3}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {data.cost.extraBlock.body}
                      </p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-6">
                  <div className="relative overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white p-7 shadow-sm sm:p-9">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1.5 bg-[#E30A17]"
                    />
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B90812]">
                      <Info aria-hidden="true" className="h-3.5 w-3.5" />
                      Illustrative Arithmetic Only
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#171717]">
                      {data.cost.examplesH3}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#525252]">
                      {data.cost.examplesBody}
                    </p>
                    <p className="mt-4 border-t border-[#EAEAEA] pt-4 text-sm leading-relaxed text-[#686868]">
                      {data.cost.examplesNote}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        href={data.cost.primaryCta.href}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                      >
                        {data.cost.primaryCta.label}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                      <Link
                        href={data.cost.secondaryCta.href}
                        className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                      >
                        {data.cost.secondaryCta.label}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Doctors & Before/After Results */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-8 sm:p-10">
                  <Eyebrow>{data.doctors.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                    {data.doctors.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252]">
                    {data.doctors.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div className="mt-7">
                    <Link
                      href={data.doctors.cta.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                    >
                      {data.doctors.cta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-8 sm:p-10">
                  <Eyebrow>{data.results.eyebrow}</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                    {data.results.h2}
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-[#525252]">
                    {data.results.body}
                  </p>
                  <div className="mt-7">
                    <Link
                      href={data.results.cta.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                    >
                      {data.results.cta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Choosing Clinic (Delhi & Mumbai placement: before Journey) */}
          {data.choosingClinic?.placement === "beforeJourney" && (
            <ChoosingClinicBlock block={data.choosingClinic} />
          )}

          {/* 7. Treatment Journey Steps */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>{data.journey.eyebrow}</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  {data.journey.h2}
                </h2>
                <RedLine delay={0.1} className="mt-5 w-16" />
              </div>

              <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.journey.steps.map((step, idx) => (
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

          {/* 8. Recovery & Risks */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8 sm:p-10">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>{data.recovery.eyebrow}</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                    {data.recovery.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252]">
                    {data.recovery.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {data.recovery.subBlock && (
                    <div className="mt-6 rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5] p-5">
                      <h3 className="font-display text-base font-bold text-[#171717]">
                        {data.recovery.subBlock.h3}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                        {data.recovery.subBlock.body}
                      </p>
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8 sm:p-10">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <ShieldAlert aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>{data.risks.eyebrow}</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                    {data.risks.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252]">
                    {data.risks.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 9. Visit Ryan Clinic */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-8 sm:p-10 lg:p-12">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <MapPin aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>{data.visit.eyebrow}</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-4xl">
                    {data.visit.h2}
                  </h2>
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                    {data.visit.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  {data.visit.subBlock && (
                    <div className="mt-6 rounded-2xl border border-[#EAEAEA] bg-white p-6">
                      <h3 className="font-display text-lg font-bold text-[#171717]">
                        {data.visit.subBlock.h3}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {data.visit.subBlock.body}
                      </p>
                    </div>
                  )}

                  {data.visit.notice && (
                    <p className="mt-6 rounded-xl border border-[#E30A17]/20 bg-white px-4 py-3 text-sm font-medium text-[#525252]">
                      {data.visit.notice}
                    </p>
                  )}

                  {data.visit.ctas?.length > 0 && (
                    <div className="mt-7 flex flex-wrap gap-3">
                      {data.visit.ctas.map((cta) => (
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
              </div>
            </div>
          </section>

          {/* Choosing Clinic (Hyderabad, Gurgaon & Noida placement: after Visit) */}
          {data.choosingClinic?.placement === "afterVisit" && (
            <ChoosingClinicBlock block={data.choosingClinic} />
          )}

          {/* Optional Pre-FAQ Consultation Band (Mumbai) */}
          {data.preFaqCta && (
            <section className="border-b border-[#EAEAEA] bg-[#171717] py-14 text-white md:py-20">
              <div className="rc-container">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B73]">
                    {data.preFaqCta.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
                    {data.preFaqCta.h2}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
                    {data.preFaqCta.body}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={data.preFaqCta.primaryCta.href}
                      className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812]"
                    >
                      {data.preFaqCta.primaryCta.label}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <Link
                      href={data.preFaqCta.secondaryCta.href}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-white"
                    >
                      {data.preFaqCta.secondaryCta.label}
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 10. All 13 FAQs (SSR-Complete) */}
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
