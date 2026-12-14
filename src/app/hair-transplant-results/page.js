import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";
import ResultsGallerySection from "@/components/results/ResultsGallerySection";
import {
  APPROVED_RESULTS_CASES,
  RESULTS_SEO,
  RESULTS_FAQ_GROUPS,
  buildResultsJsonLd,
} from "@/data/resultsData";

export const metadata = {
  title: RESULTS_SEO.title,
  description: RESULTS_SEO.description,
  alternates: { canonical: RESULTS_SEO.canonicalUrl },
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
    title: RESULTS_SEO.title,
    description: RESULTS_SEO.description,
    url: RESULTS_SEO.canonicalUrl,
    siteName: "Ryan Clinic",
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: RESULTS_SEO.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: RESULTS_SEO.title,
    description: RESULTS_SEO.description,
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        alt: RESULTS_SEO.ogImageAlt,
      },
    ],
  },
};

export default function HairTransplantResultsPage() {
  const jsonLdSchemas = buildResultsJsonLd();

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
          <InnerPageHero
            breadcrumbLabel="Results"
            eyebrow="Ryan Clinic · Patient Outcomes"
            h1="Hair Transplant Before and After Results"
            subhead="See the journey, understand the planning and make an informed decision."
            body="Hair transplant before and after photographs can help you understand how hair restoration may change frontal coverage, crown density and overall hairline appearance. At Ryan Clinic, the focus is on individual assessment and realistic expectations, not a promise that every patient will achieve the same outcome."
            primaryCta={{ label: "Explore Patient Cases", href: "#patient-cases" }}
            secondaryCta={{ label: "Book a Consultation", href: "/contact-us" }}
            headingId="results-hero-heading"
          />

          {/* Treatment Areas & Evidence-Gated Gallery */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>Results by Category</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  Explore Hair Transplant Before and After by Treatment Area
                </h2>
                <RedLine delay={0.1} className="mt-5 w-16" />
                <p className="mt-5 text-base leading-relaxed text-[#525252] sm:text-lg">
                  Choose the category closest to your concerns. A useful
                  comparison considers the original hair-loss pattern, donor
                  supply, hair characteristics and time since surgery.
                </p>
              </div>

              <ResultsGallerySection cases={APPROVED_RESULTS_CASES} />

              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    h3: "Male hair transplant before and after",
                    body: "Explore frontal recession, temple restoration and more extensive pattern baldness. Compare the starting pattern and the coverage planned within the patient’s donor limits.",
                  },
                  {
                    h3: "Female hair transplant before and after",
                    body: "Selected women may be suitable for restoration of permanent hair loss. The underlying diagnosis and stability of the donor area are important before interpreting results.",
                  },
                  {
                    h3: "Hairline restoration",
                    body: "Look at the transition between transplanted and existing hair, the direction of growth and a hairline proportionate to the face and age.",
                  },
                  {
                    h3: "Crown hair transplant before and after",
                    body: "Crown coverage is influenced by the natural whorl and size of the thinning area. A large crown can require substantial donor resources.",
                  },
                  {
                    h3: "Advanced baldness",
                    body: "For extensive loss, the goal may be strategic coverage rather than restoring original density. Donor supply can limit what surgery can achieve.",
                  },
                ].map((item) => (
                  <article
                    key={item.h3}
                    className="rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-6"
                  >
                    <h3 className="font-display text-lg font-bold text-[#171717]">
                      {item.h3}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                      {item.body}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                >
                  Compare Treatment Options
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* FUE & Sapphire FUE + How to Read Photographs */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8">
                  <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                    FUE Hair Transplant Before and After
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    FUE transfers individual follicular units from a suitable
                    donor region to areas of hair loss. Photographs should show
                    not only recipient coverage but also how the donor area
                    looks after healing. Small extraction scars can remain.
                  </p>
                  <div className="mt-5">
                    <Link
                      href="/fue-hair-transplant"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                    >
                      Explore FUE
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-8">
                  <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                    Sapphire FUE Hair Transplant Before and After
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    Sapphire FUE refers to the use of sapphire blades in
                    recipient-site preparation during an FUE-based procedure.
                    Comparing hair transplant before and after results requires
                    more than identifying the blade material: planning, surgical
                    skill, graft handling and healing all matter.
                  </p>
                  <div className="mt-5">
                    <Link
                      href="/sapphire-fue-hair-transplant"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                    >
                      Explore Sapphire FUE
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>

              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Evaluation Guide</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717]">
                    How to Read Hair Transplant Before and After Photographs
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    Compare photographs taken at similar angles, lighting and
                    hair length. A wet scalp, different styling, concealers or a
                    change in lighting may affect how dense the hair appears.
                    Photographs alone cannot establish a graft survival rate.
                  </p>
                  <h3 className="mt-6 font-display text-xl font-bold text-[#171717]">
                    What a useful case should show
                  </h3>
                </div>

                <div className="mt-4 max-w-4xl overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Case detail
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Why it matters
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {[
                        ["Baseline pattern", "Clarifies where thinning or baldness began."],
                        ["Graft count and method", "Explains the recorded surgical plan; not a personal recommendation."],
                        ["Follow-up month", "Distinguishes early growth from later maturation."],
                        ["Comparable views", "Front, top, crown and donor views when relevant."],
                        ["Other treatments", "Helps explain changes from medical therapy or additional procedures."],
                      ].map(([k, v]) => (
                        <tr key={k}>
                          <td className="px-5 py-4 font-bold text-[#171717]">{k}</td>
                          <td className="px-5 py-4 text-[#525252]">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 max-w-3xl text-sm text-[#525252] sm:text-base">
                  When reviewing hair transplant before and after cases, ask
                  whether the same patient is shown and whether any additional
                  sessions or treatments occurred. A selected gallery is not a
                  statistical sample of all outcomes.
                </p>
              </div>

              <div className="max-w-3xl rounded-3xl border border-[#EAEAEA] bg-white p-8">
                <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                  Hair Transplant Before and After: What Is a Natural Result?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  Natural appearance involves hair direction, distribution, the
                  shape of the hairline and the transition into existing hair.
                  Achievable density depends on donor hair quality and the size
                  of the recipient area.
                </p>
              </div>
            </div>
          </section>

          {/* Month-by-Month Timeline + Factors + Grafts/Cost + Risks */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Growth Stages</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold text-[#171717]">
                    Hair Transplant Before and After: Month-by-Month Timeline
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    New growth takes time. Early photographs may reflect healing
                    rather than the final appearance. Hair transplant before and
                    after comparisons are more informative when the follow-up
                    interval is clearly identified.
                  </p>
                </div>

                <div className="mt-6 max-w-4xl overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Follow-up period
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          What may be seen
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {[
                        ["First 1–2 weeks", "Healing, scabbing, temporary swelling or tenderness."],
                        ["Following weeks", "Transplanted hair shafts may shed."],
                        ["Around month 4", "Early visible growth may begin."],
                        ["Months 6–9", "Coverage can improve as surviving follicles grow."],
                        ["Months 10–18", "Results may continue to mature; timing varies."],
                      ].map(([p, d]) => (
                        <tr key={p}>
                          <td className="px-5 py-4 font-bold text-[#171717]">{p}</td>
                          <td className="px-5 py-4 text-[#525252]">{d}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 max-w-3xl text-sm text-[#525252] sm:text-base">
                  Follow your clinician’s individual aftercare instructions.
                  Contact the treating team promptly for worsening pain, fever,
                  spreading redness or other concerning symptoms.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                  What Affects Hair Transplant Before and After Results?
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {[
                    {
                      h3: "Donor hair and baseline hair loss",
                      body: "The amount of suitable donor hair, individual shaft thickness and extent of baldness influence achievable coverage.",
                    },
                    {
                      h3: "Surgical planning and technique",
                      body: "The clinician should plan harvesting, placement and density while protecting donor resources and accounting for future thinning.",
                    },
                    {
                      h3: "Healing and ongoing hair loss",
                      body: "Graft growth varies. Non-transplanted hair may continue to thin, and medical management may be appropriate for some people.",
                    },
                  ].map((item) => (
                    <article
                      key={item.h3}
                      className="rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-6"
                    >
                      <h3 className="font-display text-lg font-bold text-[#171717]">
                        {item.h3}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {item.body}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="max-w-3xl rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-8">
                <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                  Hair Transplant Before and After: Grafts and Cost
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  A graft can contain more than one hair. Two patients with
                  the same graft count can have different coverage. A case
                  photograph cannot determine your required number of grafts
                  or treatment price. Request a personalised assessment and
                  written estimate.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href="/hair-transplant-cost"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                  >
                    View Hair Transplant Cost in India
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/doctors"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#171717] hover:text-[#E30A17]"
                  >
                    Meet Our Doctors
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="max-w-3xl">
                <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                  Compare Hair Transplant Before and After With Your Own Hair Loss
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  A photograph is a starting point for discussion, not a
                  prediction. Bring questions about your hairline, crown or
                  donor area to a consultation. Ask what is achievable in one
                  session, how future loss might change the plan and what
                  non-surgical alternatives are suitable.
                </p>
              </div>

              <div className="max-w-3xl rounded-3xl border border-[#EAEAEA] bg-white p-8 shadow-xs">
                <div className="flex items-center gap-2 text-[#E30A17]">
                  <ShieldAlert aria-hidden="true" className="h-5 w-5" />
                  <Eyebrow>Safety & Limitations</Eyebrow>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717]">
                  Hair Transplant Before and After: Results, Risks and Limitations
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  Hair transplant surgery can improve coverage for suitable
                  patients, but it may also lead to scarring, infection,
                  bleeding, poor graft growth or an unsatisfactory appearance.
                  A qualified clinician should discuss suitability, risks,
                  alternatives and recovery before consent.
                </p>
              </div>
            </div>
          </section>

          {/* All 11 FAQs (SSR-Complete) */}
          <CityFaqAccordion
            eyebrow="Patient Questions"
            groups={RESULTS_FAQ_GROUPS}
            citySlug="results"
          />

          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Personalised Assessment"
            heading="Plan Your Own Hair Restoration Journey"
            body="Use hair transplant before and after results to prepare informed questions. The next step is an individual evaluation of your scalp, donor hair and treatment goals."
            ctaLabel="Book a Consultation"
            ctaHref="/contact-us"
            secondaryLabel="Request a Cost Estimate"
            secondaryHref="/hair-transplant-cost"
            disclaimer="Medical disclaimer: Photographs illustrate individual outcomes and do not guarantee results. This educational information is not a substitute for medical advice."
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
