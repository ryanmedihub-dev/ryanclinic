import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import CityFaqAccordion from "@/components/cities/CityFaqAccordion";
import DoctorsDirectorySection from "@/components/doctors/DoctorsDirectorySection";
import {
  DOCTORS_SEO,
  DOCTORS_FAQ_GROUPS,
  getApprovedDoctors,
  buildDoctorsJsonLd,
} from "@/data/doctorsData";

export const metadata = {
  title: DOCTORS_SEO.title,
  description: DOCTORS_SEO.description,
  alternates: { canonical: DOCTORS_SEO.canonicalUrl },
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
    title: DOCTORS_SEO.title,
    description: DOCTORS_SEO.description,
    url: DOCTORS_SEO.canonicalUrl,
    siteName: "Ryan Clinic",
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: DOCTORS_SEO.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DOCTORS_SEO.title,
    description: DOCTORS_SEO.description,
    images: [
      {
        url: "/images/clinic/og-hair-transplant.jpg",
        alt: DOCTORS_SEO.ogImageAlt,
      },
    ],
  },
};

export default function DoctorsPage() {
  const approvedDoctors = getApprovedDoctors();
  const jsonLdSchemas = buildDoctorsJsonLd();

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
            breadcrumbLabel="Doctors"
            eyebrow="Ryan Clinic · Medical Team"
            h1="Hair Transplant Doctors in India – Meet Our Medical Team"
            subhead="Personalised hair restoration begins with the right clinical assessment."
            body="Searching for hair transplant doctors in India? Ryan Clinic invites you to discuss your hair loss, donor hair and treatment goals with an appropriately qualified clinician. A good consultation helps you understand whether surgery is suitable, what coverage is realistic and how to plan for future hair loss."
            primaryCta={{ label: "Explore Our Medical Team", href: "#medical-team" }}
            secondaryCta={{ label: "Book a Consultation", href: "/contact-us" }}
            headingId="doctors-hero-heading"
          />

          {/* Meet Our Hair Transplant Doctors + Approval-Gated Directory */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>National Directory</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  Meet Our Hair Transplant Doctors in India
                </h2>
                <RedLine delay={0.1} className="mt-5 w-16" />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#525252] sm:text-lg">
                  <p>
                    Find the clinician responsible for your assessment and ask who
                    will lead your procedure. Our doctor directory is designed to
                    help you explore individual qualifications, areas of practice,
                    clinic availability and consultation options before choosing
                    treatment.
                  </p>
                  <p>
                    When comparing hair transplant doctors in India, look for a
                    named clinician, verifiable registration and relevant surgical
                    training rather than relying on advertisements or package
                    prices alone.
                  </p>
                </div>
              </div>

              <DoctorsDirectorySection approvedDoctors={approvedDoctors} />
            </div>
          </section>

          {/* Why Choosing Matters */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>Clinical Standards</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  Why Choosing Hair Transplant Doctors in India Matters
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#525252] sm:text-lg">
                  Hair transplantation is surgery that redistributes a limited
                  supply of donor follicles. Hairline design, donor preservation
                  and safe graft handling all influence the achievable outcome.
                  The treatment decision should consider your age, diagnosis,
                  hair characteristics and long-term needs.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {[
                  {
                    h3: "Clinical assessment before surgery",
                    body: "Hair transplant doctors in India should assess the cause and stability of hair loss, scalp health, medical history and donor quality before recommending a procedure.",
                  },
                  {
                    h3: "A realistic plan for future hair loss",
                    body: "Transplantation does not prevent all further thinning of native hair. Discuss how your proposed hairline and donor harvesting plan will account for possible future progression.",
                  },
                  {
                    h3: "Individual treatment and follow-up",
                    body: "Before proceeding, ask how the treatment team will communicate your surgical plan, manage complications and arrange follow-up.",
                  },
                ].map((item, idx) => (
                  <article
                    key={item.h3}
                    className="rounded-2xl border border-[#EAEAEA] bg-white p-6 sm:p-7"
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
            </div>
          </section>

          {/* How to Choose the Best Hair Transplant Doctors */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="max-w-3xl">
                <Eyebrow>Patient Checklist</Eyebrow>
                <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                  How to Choose the Best Hair Transplant Doctors in India
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#525252] sm:text-lg">
                  There is no single doctor who is the best choice for every
                  patient. Consider the clinician’s documented qualifications,
                  current registration, relevant experience and treatment
                  approach. A responsible consultation should leave you with
                  clear answers, not pressure to book immediately.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    h3: "Verify qualifications and registration",
                    body: "Ask hair transplant doctors in India for their full name, recognised qualifications, registration authority and registration number. Check the relevant professional register. Registration alone is not evidence of competence or authority to perform a specific operation.",
                  },
                  {
                    h3: "Understand training and surgical scope",
                    body: "Confirm the clinician’s specific training in hair restoration, current competency, legal scope of practice and privileges at the proposed surgical facility. Do not assume that a general medical or dental qualification automatically permits hair transplant surgery.",
                  },
                  {
                    h3: "Ask who performs each surgical step",
                    body: "When meeting hair transplant doctors in India, ask who is responsible for assessment, anaesthesia, harvesting, recipient-site incisions, implantation and post-operative medical care. Obtain the names and roles of the actual team.",
                  },
                  {
                    h3: "Review comparable patient outcomes",
                    body: "Ask to see consented cases involving a similar hair-loss pattern. Compare the dates, graft counts, lighting and styling rather than judging only a selected final photograph.",
                  },
                  {
                    h3: "Check safety and emergency arrangements",
                    body: "Ask hair transplant doctors in India about infection control, pre-operative checks, emergency equipment and escalation arrangements. Discuss risks and how complications are managed.",
                  },
                  {
                    h3: "Request a written treatment estimate",
                    body: "Confirm the planned technique, graft count, professional fees, included care and any additional charges before making a payment.",
                  },
                ].map((item) => (
                  <article
                    key={item.h3}
                    className="rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-6 sm:p-7"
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

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white hover:bg-[#B90812]"
                >
                  Discuss Your Treatment Plan
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/hair-transplant-cost"
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
                >
                  View Hair Transplant Costs
                </Link>
              </div>
            </div>
          </section>

          {/* Consultation Assessment + Treatment Options + Informed Consent */}
          <section className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div>
                <div className="max-w-3xl">
                  <Eyebrow>During Consultation</Eyebrow>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                    What Hair Transplant Doctors in India Assess During Consultation
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#525252]">
                    The initial visit is an opportunity to understand your
                    diagnosis, not simply to receive a graft count. Share your
                    treatment history, existing conditions, allergies and
                    medications with the clinician.
                  </p>
                </div>

                <div className="mt-6 max-w-4xl overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Assessment
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          What it helps determine
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {[
                        ["Hair loss pattern", "Cause, stability and priority areas"],
                        ["Donor scalp", "Available hair, thickness and safe harvesting limits"],
                        ["Hairline design", "Facial proportions, age and future coverage"],
                        ["Health review", "Medical suitability and need for further tests"],
                        ["Treatment plan", "Options, expected coverage, risks and costs"],
                      ].map(([a, b]) => (
                        <tr key={a}>
                          <td className="px-5 py-4 font-bold text-[#171717]">{a}</td>
                          <td className="px-5 py-4 text-[#525252]">{b}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                  Treatment Options Discussed by Hair Transplant Doctors in India
                </h2>
                <p className="mt-3 max-w-3xl text-base text-[#525252]">
                  Your clinician can explain which methods are appropriate for
                  your condition and which are available at the selected clinic.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                  {[
                    {
                      h3: "FUE hair transplant",
                      body: "Follicular unit extraction harvests individual follicular units. Small donor scars may remain. Ask how your planned extraction pattern will conserve the donor area.",
                      href: "/fue-hair-transplant",
                      cta: "Explore FUE",
                    },
                    {
                      h3: "Sapphire FUE hair transplant",
                      body: "Hair transplant doctors in India may use sapphire blades for recipient-site preparation within an FUE approach. Blade material alone cannot guarantee better growth or a more natural result.",
                      href: "/sapphire-fue-hair-transplant",
                      cta: "Explore Sapphire FUE",
                    },
                    {
                      h3: "Male and female hair restoration",
                      body: "Men and women may have different hair-loss patterns. A diagnosis is particularly important when donor areas are affected by diffuse thinning.",
                      href: "/services",
                      cta: "View All Services",
                    },
                  ].map((item) => (
                    <article
                      key={item.h3}
                      className="flex flex-col justify-between rounded-2xl border border-[#EAEAEA] bg-white p-6"
                    >
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#171717]">
                          {item.h3}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#525252] sm:text-base">
                          {item.body}
                        </p>
                      </div>
                      <Link
                        href={item.href}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                      >
                        {item.cta}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>

              <div className="max-w-3xl rounded-3xl border border-[#EAEAEA] bg-white p-8">
                <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                  Doctor-Led Care and Informed Consent
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  Qualified hair transplant doctors in India should explain the
                  benefits, alternatives and possible complications, including
                  infection, scarring, poor growth and further native hair loss.
                  You should have an opportunity to ask questions before
                  consenting.
                </p>
              </div>
            </div>
          </section>

          {/* Questions to Ask + Cost + Results + Find by City */}
          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container space-y-14">
              <div>
                <h2 className="font-display text-3xl font-extrabold text-[#171717]">
                  Questions to Ask Hair Transplant Doctors in India Before Booking
                </h2>
                <p className="mt-3 max-w-3xl text-base text-[#525252]">
                  Use the consultation to understand who will be responsible for
                  your care and what is included in your treatment plan.
                </p>
                <div className="mt-6 max-w-4xl overflow-x-auto rounded-2xl border border-[#EAEAEA] bg-white">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-[#EAEAEA] bg-[#FFF8F5]">
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          Ask your clinician
                        </th>
                        <th className="px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                          What you should establish
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAEAEA]">
                      {[
                        ["Who is my treating surgeon?", "Full name, registration and relevant training"],
                        ["Who performs the incisions?", "Specific authorised practitioner and responsibilities"],
                        ["Is surgery suitable now?", "Diagnosis, alternatives and donor assessment"],
                        ["What density is realistic?", "Individual coverage goals and limitations"],
                        ["Who will help after surgery?", "Follow-up contact and urgent-care arrangements"],
                        ["What is the total cost?", "Written quotation and inclusions"],
                      ].map(([q, a]) => (
                        <tr key={q}>
                          <td className="px-5 py-4 font-bold text-[#171717]">{q}</td>
                          <td className="px-5 py-4 text-[#525252]">{a}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-7">
                  <h2 className="font-display text-xl font-extrabold text-[#171717]">
                    Hair Transplant Doctors in India: Cost and Consultation
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    Consultation fees and treatment costs vary with the
                    clinician, location, planned technique and graft
                    requirements. Ask for a written estimate instead of assuming
                    a single national price. Confirm whether a consultation fee,
                    tests, medication and follow-up are included.
                  </p>
                  <div className="mt-5">
                    <Link
                      href="/hair-transplant-cost"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                    >
                      Explore Hair Transplant Cost in India
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-7">
                  <h2 className="font-display text-xl font-extrabold text-[#171717]">
                    Results and Follow-Up with Hair Transplant Doctors in India
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    <p>
                      When comparing hair transplant doctors in India, ask
                      whether published results belong to the treating
                      clinician’s own cases. A transplant outcome depends on
                      diagnosis, available donor hair, surgical execution and
                      healing. No clinician can promise identical results for
                      every patient.
                    </p>
                    <p>
                      After treatment, ask for instructions on washing,
                      activity, warning signs and scheduled follow-up. Seek
                      prompt medical attention for increasing pain, fever or
                      spreading redness.
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link
                      href="/hair-transplant-results"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                    >
                      View Patient Results
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-7">
                  <h2 className="font-display text-xl font-extrabold text-[#171717]">
                    Find Hair Transplant Doctors in India by City
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    Choose your preferred city and confirm the current
                    clinician’s availability, the actual surgical facility and
                    any travel arrangements. Consultation and surgery may take
                    place at different sites. Confirm the details before
                    travelling.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {[
                      { label: "Delhi", href: "/hair-transplant-in-delhi" },
                      { label: "Mumbai", href: "/hair-transplant-in-mumbai" },
                      { label: "Hyderabad", href: "/hair-transplant-in-hyderabad" },
                      { label: "Gurgaon", href: "/hair-transplant-in-gurgaon" },
                      { label: "Noida", href: "/hair-transplant-in-noida" },
                    ].map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="rounded-full border border-[#EAEAEA] bg-white px-3 py-1 text-xs font-bold text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* All 11 FAQs (SSR-Complete) */}
          <CityFaqAccordion
            eyebrow="Patient Questions"
            groups={DOCTORS_FAQ_GROUPS}
            citySlug="doctors"
          />

          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Medical Team"
            heading="Consult Hair Transplant Doctors in India"
            body="Meet hair transplant doctors in India and discuss your individual treatment options with Ryan Clinic. Ask about suitability, donor hair, costs and a long-term plan before deciding."
            ctaLabel="Book a Consultation"
            ctaHref="/contact-us"
            secondaryLabel="View All Services"
            secondaryHref="/services"
            disclaimer="Medical disclaimer: This page provides general information, not an individual diagnosis or guarantee of results. Consult a suitably qualified clinician for medical advice."
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
