import Link from "next/link";
import { ArrowRight, ClipboardList, ShieldAlert, Calculator, Layers } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import { MotionProvider, Eyebrow } from "@/components/motion/Reveal";
import { NATIONAL_SECTIONS, NATIONAL_SITE } from "@/data/nationalHomeData";

export const metadata = {
  title: "Contact Ryan Clinic | Hair Transplant Consultation in India",
  description:
    "Prepare for a hair transplant consultation in India with Ryan Clinic. Learn what to discuss during scalp assessment, travel planning and cost estimation.",
  alternates: {
    canonical: "https://ryanclinic.com/contact-us",
  },
  openGraph: {
    locale: NATIONAL_SITE.locale,
    type: "website",
    title: "Contact Ryan Clinic | Hair Transplant Consultation in India",
    description:
      "Prepare for a hair transplant consultation in India with Ryan Clinic. Learn what to discuss during scalp assessment, travel planning and cost estimation.",
    url: "https://ryanclinic.com/contact-us",
    siteName: NATIONAL_SITE.brandName,
    images: [
      {
        url: NATIONAL_SITE.seo.ogImagePath,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: NATIONAL_SITE.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Ryan Clinic | Hair Transplant Consultation in India",
    description:
      "Prepare for a hair transplant consultation in India with Ryan Clinic. Learn what to discuss during scalp assessment, travel planning and cost estimation.",
    images: [NATIONAL_SITE.seo.ogImagePath],
  },
};

const CONSULTATION_PREP = [
  "Your hair-loss progression, duration, and any previous treatments or medications.",
  "Your coverage priorities, hairline expectations, and long-term restoration goals.",
  "Questions about who performs extraction, recipient-site preparation, and implantation.",
  "Travel dates and follow-up timing if you are visiting from another city or overseas.",
];

export default function ContactUsPage() {
  const { anotherCity, overseas, nextStep } = NATIONAL_SECTIONS;

  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          {/* Shared Editorial InnerPageHero */}
          <InnerPageHero
            breadcrumbLabel="Contact Us"
            eyebrow="Consultation & Contact"
            h1="Contact Ryan Clinic for Hair Transplant Consultation in India"
            body={nextStep.body}
            imageSrc="/images/clinic/service-3.jpg"
            imageAlt="Ryan Clinic consultation specialist seated at desk ready to guide patients"
            headingId="contact-hero-heading"
          />

          {/* Two-Column Consultation Guidance + Honest Integration Status */}
          <section className="bg-white py-16 md:py-24 border-b border-[#EAEAEA]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
                {/* Left: What to Prepare */}
                <div className="lg:col-span-6 space-y-8">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#171717] sm:text-3xl">
                      Preparing for Your Clinical Assessment
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#686868] sm:text-base">
                      A consultation should establish your diagnosis, donor-area
                      capacity, suitability for surgery, and a written estimate
                      before you decide on treatment.
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {CONSULTATION_PREP.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-3.5 rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/70 p-4"
                      >
                        <span className="font-display text-sm font-extrabold text-[#E30A17]">
                          0{idx + 1}
                        </span>
                        <span className="text-sm leading-relaxed text-[#171717]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Travel Context from Approved DOCX */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#EAEAEA] bg-white p-5">
                      <h3 className="text-base font-bold text-[#171717]">
                        {anotherCity.h2}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#686868]">
                        {anotherCity.body}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#EAEAEA] bg-white p-5">
                      <h3 className="text-base font-bold text-[#171717]">
                        {overseas.h2}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#686868]">
                        {overseas.body}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Honest Form / Contact Integration Boundary */}
                <div className="lg:col-span-6">
                  <div className="rounded-3xl border border-[#171717]/15 bg-[#FFF8F5] p-7 sm:p-9">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E30A17] text-white">
                        <ClipboardList className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                          Publication Gate Notice
                        </p>
                        <h2 className="font-display text-xl font-bold text-[#171717] sm:text-2xl">
                          Online Booking Form Pending Configuration
                        </h2>
                      </div>
                    </div>

                    <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-300/80 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <p>
                        Direct online consultation submission is intentionally
                        disabled on this national build until official{" "}
                        <strong>ryanclinic.com</strong> contact channels
                        (verified phone, email, clinic addresses, opening hours,
                        privacy policy URL, and a persisted booking/CRM
                        endpoint) are confirmed. No enquiry is submitted or
                        stored from this page yet.
                      </p>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-[#EAEAEA] pt-6">
                      <h3 className="text-sm font-bold text-[#171717]">
                        Explore Available Guides Meanwhile
                      </h3>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <Link
                          href="/hair-transplant-cost"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B90812]"
                        >
                          <Calculator className="h-4 w-4" />
                          Review Cost Factors
                        </Link>
                        <Link
                          href="/services"
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                        >
                          <Layers className="h-4 w-4 text-[#E30A17]" />
                          Explore Services
                        </Link>
                      </div>
                    </div>

                    <p className="mt-6 border-t border-[#EAEAEA] pt-4 text-xs leading-relaxed text-[#686868]">
                      {nextStep.disclaimer}
                    </p>
                  </div>

                  <div className="mt-6 text-right">
                    <Link
                      href="/"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] hover:text-[#E30A17]"
                    >
                      Return to National Homepage
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
