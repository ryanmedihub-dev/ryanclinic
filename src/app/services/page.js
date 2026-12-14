import Link from "next/link";
import { ArrowRight, ShieldAlert, MapPin } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";
import {
  SERVICES_SEO,
  SERVICES_TREATMENT_CARDS,
  SERVICES_COMPARISON_ROWS,
  SERVICES_FAQ_ITEMS,
  buildServicesJsonLd,
} from "@/data/servicesData";

export const metadata = {
  title: SERVICES_SEO.title,
  description: SERVICES_SEO.description,
  alternates: {
    canonical: SERVICES_SEO.canonicalUrl,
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
    title: SERVICES_SEO.title,
    description: SERVICES_SEO.description,
    url: SERVICES_SEO.canonicalUrl,
    siteName: "Ryan Clinic",
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: SERVICES_SEO.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SERVICES_SEO.title,
    description: SERVICES_SEO.description,
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        alt: SERVICES_SEO.ogImageAlt,
      },
    ],
  },
};

export default function ServicesPage() {
  const jsonLdSchemas = buildServicesJsonLd();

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
          {/* 1. Shared Editorial InnerPageHero (refined red gradient, no unverified photo) */}
          <InnerPageHero
            breadcrumbLabel="Services"
            eyebrow="Ryan Clinic · National Services Hub"
            h1="Hair Transplant Services in India – Personalised Hair Restoration"
            subhead="Discover a treatment plan designed around your hair-loss pattern, donor hair and restoration goals."
            body="Explore hair transplant services in India at Ryan Clinic, from FUE and Sapphire FUE to hairline and crown restoration. Begin with an individual consultation to understand which treatment options are suitable, what results may be achievable and how to prepare for recovery."
            primaryCta={{ label: "Book a Consultation", href: "/contact-us" }}
            secondaryCta={{
              label: "Explore Treatments",
              href: "#treatment-options",
            }}
            headingId="services-hero-heading"
          />

          {/* 2. Find the Right Hair Transplant Services + Our Approach */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div className="max-w-3xl">
                <Eyebrow>Treatment Discovery</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  Find the Right Hair Transplant Services in India
                </h2>
                <RedLine delay={0.1} className="mt-5 w-16" />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                  <p>
                    Hair restoration is not a single treatment for every
                    patient. The cause of hair loss, its progression, scalp
                    health, available donor hair and personal expectations all
                    influence the choice of procedure.
                  </p>
                  <p>
                    When comparing hair transplant services in India, consider
                    whether your clinician explains the diagnosis, the proposed
                    technique, donor limits and alternatives to surgery. A
                    responsible plan may involve medical management before a
                    transplant.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-3xl">
                  Our Approach to Hair Transplant Services in India
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      h3: "Individual scalp and donor assessment",
                      body: "Understand the areas affected by hair loss and whether the donor region can support the proposed coverage.",
                    },
                    {
                      h3: "Personalised hairline and density planning",
                      body: "Discuss a realistic design based on age, facial proportions, hair characteristics and expected future hair loss.",
                    },
                    {
                      h3: "Clear guidance before treatment",
                      body: "Compare surgical methods, anticipated costs, potential risks and follow-up requirements before giving consent.",
                    },
                    {
                      h3: "Long-term care",
                      body: "Hair transplant services in India should consider continued thinning of existing hair as well as the immediate restoration goals.",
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
            </div>
          </section>

          {/* 3. Explore & Treatment Options Grid */}
          <section
            id="treatment-options"
            className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24"
          >
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>Treatment Categories</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  Explore Our Hair Transplant Services in India
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                  The following treatment categories help you understand the
                  differences between extraction techniques and the areas or
                  patterns of hair loss they may address.
                </p>
              </div>

              <h2 className="mt-10 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                Treatment Options: Hair Transplant Services in India
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {SERVICES_TREATMENT_CARDS.map((card) => (
                  <article
                    key={card.id}
                    id={card.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-white p-7 shadow-xs transition-colors hover:border-[#E30A17]/30"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#171717]">
                        {card.h3}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {card.body}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                      >
                        {card.ctaLabel}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <p className="mt-8 max-w-3xl text-base leading-relaxed text-[#525252]">
                Your choice of hair transplant services in India should be based
                on a clinical assessment rather than a technique name alone.
                Discuss all suitable alternatives before booking a procedure.
              </p>
            </div>
          </section>

          {/* 4. Compare Hair Transplant Services + Who Can Benefit + Cost */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>Side-by-Side Comparison</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    Compare Hair Transplant Services in India
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                    A technique describes how grafts are harvested or implanted;
                    a treatment area describes where restoration is planned. A
                    patient may require more than one treatment area within a
                    single surgical plan.
                  </p>
                </div>

                <div className="mt-6 overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Treatment option
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          What it addresses
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Planning consideration
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {SERVICES_COMPARISON_ROWS.map(([opt, addr, plan]) => (
                        <tr key={opt} className="hover:bg-[#FFF8F5]/40">
                          <td className="px-5 py-4 font-bold text-[#171717]">
                            {opt}
                          </td>
                          <td className="px-5 py-4 text-[#525252]">{addr}</td>
                          <td className="px-5 py-4 text-[#525252]">{plan}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-8">
                  <Eyebrow>Candidacy</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717]">
                    Who Can Benefit from Hair Transplant Services in India?
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-[#525252]">
                    <p>
                      A suitable candidate generally has permanent hair loss,
                      adequate donor hair and realistic expectations. Active
                      scalp disease, unstable hair loss or uncontrolled health
                      conditions may require further evaluation or treatment
                      first.
                    </p>
                    <p>
                      For patients exploring hair transplant services in India,
                      an early consultation can help clarify whether surgery,
                      medical treatment, observation or another approach makes
                      sense.
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-8">
                  <Eyebrow>Cost Guidance</Eyebrow>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#171717]">
                    Cost of Hair Transplant Services in India
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-[#525252]">
                    <p>
                      Your estimate depends on graft requirements, treatment
                      areas, the chosen surgical method, clinical team and
                      included care. Ask for a written quote covering tests,
                      applicable taxes, procedure fees, prescribed medicines and
                      follow-up where relevant.
                    </p>
                    <p>
                      Compare hair transplant services in India by their
                      complete treatment plan rather than graft price alone. A
                      low initial quote may not describe all costs.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href="/hair-transplant-cost"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white hover:bg-[#B90812]"
                    >
                      Request a Personalised Cost Estimate
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Your Journey + Safety + Choosing a Provider + Explore by Location */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div>
                <Eyebrow>Step-by-Step Pathway</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  Your Journey with Hair Transplant Services in India
                </h2>
                <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      h3: "1. Consultation and diagnosis",
                      body: "Review your medical history, hair-loss pattern, scalp condition and available donor hair.",
                    },
                    {
                      h3: "2. Treatment selection",
                      body: "Discuss the appropriate extraction and implantation approach, coverage priorities and expected graft requirements.",
                    },
                    {
                      h3: "3. Surgical planning and consent",
                      body: "Understand the potential benefits, limitations, anaesthesia and possible complications before confirming treatment.",
                    },
                    {
                      h3: "4. Procedure and aftercare",
                      body: "If surgery is suitable, grafts are harvested and placed according to the clinical plan. Receive individual recovery instructions and follow-up guidance.",
                    },
                  ].map((step, idx) => (
                    <li
                      key={step.h3}
                      className="rounded-2xl border border-[#EAEAEA] bg-white p-6"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E30A17] text-xs font-extrabold text-white">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-4 font-display text-lg font-bold text-[#171717]">
                        {step.h3}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525252]">
                        {step.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-7">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <ShieldAlert aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>Safety & Recovery</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-extrabold text-[#171717]">
                    Safety and Recovery for Hair Transplant Services in India
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    <p>
                      Hair transplantation is surgery. Temporary tenderness,
                      swelling and scabbing can occur, and risks include
                      infection, bleeding, scarring and poor graft growth.
                      Review possible complications with the treating clinician.
                    </p>
                    <p>
                      Recovery varies. Initial healing may take one to two
                      weeks; shedding can follow, and visible growth usually
                      develops gradually over subsequent months. Results can
                      continue maturing for a year or longer.
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-7">
                  <Eyebrow>Provider Selection</Eyebrow>
                  <h2 className="mt-3 font-display text-xl font-extrabold text-[#171717]">
                    Choosing a Provider of Hair Transplant Services in India
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    <p>
                      Check the treating doctor’s registration, relevant
                      experience and role during each surgical stage. Ask to see
                      genuine cases with similar hair-loss patterns and
                      understand who will provide your follow-up care.
                    </p>
                    <p>
                      Reliable hair transplant services in India should explain
                      what is achievable without promising guaranteed density,
                      scar-free surgery or a fixed outcome for every patient.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-4">
                    <Link
                      href="/doctors"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                    >
                      Meet Our Doctors
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/hair-transplant-results"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#171717] hover:text-[#E30A17]"
                    >
                      View Patient Results
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-white p-7">
                  <div className="flex items-center gap-2 text-[#E30A17]">
                    <MapPin aria-hidden="true" className="h-5 w-5" />
                    <Eyebrow>Clinic Locations</Eyebrow>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-extrabold text-[#171717]">
                    Explore Hair Transplant Services in India by Location
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    Discuss available appointment locations and the required
                    follow-up schedule with Ryan Clinic before arranging travel.
                    Choose a centre only after confirming treatment availability
                    and clinician details.
                  </p>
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
                  <div className="mt-5">
                    <Link
                      href="/contact-us"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                    >
                      Contact Our Team
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. All 11 FAQs (SSR-Complete) */}
          <CityFaqAccordion
            eyebrow="Patient Questions"
            groups={[
              {
                h2: "Frequently Asked Questions About Hair Transplant Services in India",
                items: SERVICES_FAQ_ITEMS,
              },
            ]}
            citySlug="services"
          />

          {/* 7. Final Consultation CTA */}
          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Hair Restoration Services"
            heading="Start Your Hair Restoration Journey"
            body="If you are researching hair transplant services in India, take the first step with an assessment of your hair loss, donor supply and treatment goals. Discuss the options with Ryan Clinic before making a decision."
            ctaLabel="Book a Consultation"
            ctaHref="/contact-us"
            secondaryLabel="Request a Cost Estimate"
            secondaryHref="/hair-transplant-cost"
            disclaimer="Medical disclaimer: This information is educational and is not a substitute for individual medical advice. Treatment suitability, risks, recovery and outcomes vary. Consult an appropriately qualified medical professional."
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
