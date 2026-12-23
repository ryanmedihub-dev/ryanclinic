import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  Clock,
  Globe,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
} from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import ContactConsultationForm from "@/components/contact/ContactConsultationForm";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import { NATIONAL_SECTIONS, NATIONAL_SITE } from "@/data/nationalHomeData";
import {
  ACTIVE_BRANCHES,
  SITE_BASE_URL,
  SITE_CONTACT,
  buildWhatsAppUrl,
} from "@/data/siteConfig";
import { buildBreadcrumbJsonLd, buildCanonicalUrl } from "@/lib/seo";

export const metadata = {
  title: "Contact Ryan Clinic | Hair Transplant Consultation in India",
  description:
    "Prepare for a hair transplant consultation in India with Ryan Clinic. Learn what to discuss during scalp assessment, travel planning and cost estimation.",
  alternates: {
    canonical: "https://www.ryanclinic.com/contact-us",
  },
  openGraph: {
    locale: NATIONAL_SITE.locale,
    type: "website",
    title: "Contact Ryan Clinic | Hair Transplant Consultation in India",
    description:
      "Prepare for a hair transplant consultation in India with Ryan Clinic. Learn what to discuss during scalp assessment, travel planning and cost estimation.",
    url: "https://www.ryanclinic.com/contact-us",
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
  const pageUrl = buildCanonicalUrl("/contact-us");
  const directWhatsAppHref = buildWhatsAppUrl(
    "Hi, I visited your website. I would like to book a consultation at Ryan Clinic."
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Contact Ryan Clinic | Hair Transplant Consultation in India",
        description:
          "Prepare for a hair transplant consultation in India with Ryan Clinic. Learn what to discuss during scalp assessment, travel planning and cost estimation.",
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_BASE_URL}/#website` },
        about: { "@id": `${SITE_BASE_URL}/#organization` },
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact Us", path: "/contact-us" },
      ]),
    ],
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          {/* 1. Full-Screen Split Red-Left / Clinic-Image-Right Hero */}
          <InnerPageHero
            compact
            breadcrumbLabel="Contact Us"
            eyebrow="Consultation & Contact"
            h1="Contact Ryan Clinic for Hair Transplant Consultation in India"
            body={nextStep.body}
            primaryCta={{
              label: "Book Your Consultation",
              href: "#get-in-touch",
            }}
            secondaryCta={{
              label: "View Cost Guide",
              href: "/hair-transplant-cost",
            }}
            imageSrc="/images/clinic/service-3.jpg"
            imageAlt="Ryan Clinic consultation specialist seated at desk ready to guide patients"
            headingId="contact-hero-heading"
          />

          {/* 2. Primary Get In Touch Section — Our Branches + Consultation Form */}
          <section
            id="get-in-touch"
            className="relative overflow-hidden border-b border-[#EFEFEF] bg-[#FAF9F7] py-10 md:py-14"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.4]"
              style={{
                backgroundImage:
                  "radial-gradient(#E8D6D7 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            <div className="rc-container relative">
              {/* Section Heading matching reference aesthetic */}
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-7 bg-[#E30A17]"
                  />
                  <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E30A17]">
                    Get In Touch
                  </span>
                </div>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
                  Contact <span className="text-[#E30A17]">Ryan Clinic</span>
                </h2>
              </div>

              {/* Two-Column Branches + Consultation Form Cards */}
              <div className="mt-7 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                {/* LEFT CARD: Our Branches + Direct Phone, WhatsApp & Email */}
                <div className="lg:col-span-6">
                  <div className="flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-white p-5 shadow-[0_24px_60px_-34px_rgba(23,23,23,0.14)] sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3 border-b border-[#EFEFEF] pb-4">
                        <h3 className="font-display text-xl font-extrabold text-[#171717] sm:text-2xl">
                          Our Branches
                        </h3>
                        <span className="rounded-full border border-[#F5D2D5] bg-[#FFF6F6] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B90812]">
                          {ACTIVE_BRANCHES.length} Locations
                        </span>
                      </div>

                      {/* 5 Verified Clinic Branches */}
                      <ul className="mt-4 space-y-1">
                        {ACTIVE_BRANCHES.map((branch) => (
                          <li key={branch.href}>
                            <Link
                              href={branch.href}
                              className="group flex items-start gap-3.5 rounded-2xl border border-transparent px-2.5 py-2 transition-all hover:border-[#F5D6D8] hover:bg-[#FFF9F9]"
                            >
                              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0F1] text-[#E30A17] transition-colors group-hover:bg-[#E30A17] group-hover:text-white">
                                <MapPin
                                  aria-hidden="true"
                                  className="h-4 w-4"
                                />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-display text-sm font-extrabold text-[#171717] transition-colors group-hover:text-[#E30A17]">
                                    {branch.name} Clinic
                                  </span>
                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 shrink-0 text-[#A3A3A3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E30A17]"
                                  />
                                </div>
                                <p className="mt-0.5 text-xs leading-snug text-[#686868]">
                                  {branch.address}
                                </p>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Direct Phone, WhatsApp, Email & Hours */}
                    <div className="mt-4 space-y-3 border-t border-[#EFEFEF] pt-4">
                      {/* Phone & WhatsApp Row */}
                      <div className="flex items-start gap-3.5 px-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0F1] text-[#E30A17]">
                          <Phone aria-hidden="true" className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-xs font-extrabold text-[#171717] sm:text-sm">
                            Phone &amp; WhatsApp
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-2.5">
                            <a
                              href={SITE_CONTACT.phoneHref}
                              className="font-display text-sm font-extrabold tracking-tight text-[#B90812] transition-colors hover:text-[#E30A17]"
                            >
                              {SITE_CONTACT.phoneDisplay}
                            </a>
                            <a
                              href={directWhatsAppHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3 py-1 text-xs font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#15803D]"
                            >
                              <MessageCircle
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                              />
                              WhatsApp Us
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Email Row */}
                      <div className="flex items-start gap-3.5 px-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0F1] text-[#E30A17]">
                          <Mail aria-hidden="true" className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-xs font-extrabold text-[#171717] sm:text-sm">
                            Email
                          </p>
                          <a
                            href={SITE_CONTACT.emailHref}
                            className="mt-0.5 inline-block break-all text-xs font-medium text-[#525252] transition-colors hover:text-[#E30A17] sm:text-sm"
                          >
                            {SITE_CONTACT.email}
                          </a>
                        </div>
                      </div>

                      {/* Clinic Hours Row */}
                      <div className="flex items-center gap-3 rounded-xl border border-[#F0EAE8] bg-[#FFF9F9] px-3.5 py-2.5">
                        <Clock
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#E30A17]"
                        />
                        <p className="text-xs leading-snug text-[#525252]">
                          <span className="font-bold text-[#171717]">
                            Consultation Hours:
                          </span>{" "}
                          {SITE_CONTACT.hoursFooter}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT CARD: Interactive Consultation Form */}
                <div className="lg:col-span-6">
                  <ContactConsultationForm />
                </div>
              </div>
            </div>
          </section>

          {/* 3. Preparing for Your Clinical Assessment + Travel Planning */}
          <section className="border-b border-[#EFEFEF] bg-white py-16 md:py-24">
            <div className="rc-container space-y-14">
              {/* Top: 4-Step Clinical Prep Grid */}
              <div>
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                  <div className="max-w-2xl">
                    <Eyebrow>Before Your Visit</Eyebrow>
                    <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl">
                      Preparing for Your Clinical Assessment
                    </h2>
                    <RedLine delay={0.1} className="mt-5 w-16" />
                    <p className="mt-5 text-base leading-relaxed text-[#525252]">
                      A consultation should establish your diagnosis, donor-area
                      capacity, suitability for surgery, and a written estimate
                      before you decide on treatment.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/hair-transplant-cost"
                      className="inline-flex items-center gap-2 rounded-full border border-[#F5D0D3] bg-[#FFF7F7] px-5 py-2.5 text-xs font-bold text-[#B90812] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white"
                    >
                      <Calculator aria-hidden="true" className="h-3.5 w-3.5" />
                      Review Cost Factors
                    </Link>
                    <Link
                      href="/fue-hair-transplant"
                      className="inline-flex items-center gap-2 rounded-full border border-[#DDE5EE] bg-[#F5F8FB] px-5 py-2.5 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
                    >
                      <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[#E30A17]" />
                      Explore Services
                    </Link>
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {CONSULTATION_PREP.map((item, idx) => {
                    const cardTone =
                      idx % 2 === 0
                        ? "border-[#F1DFDF] bg-[#FFF9F9]"
                        : "border-[#E1E8F0] bg-[#F5F8FB]";

                    return (
                      <div
                        key={item}
                        className={`rounded-3xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-28px_rgba(23,23,23,0.18)] ${cardTone}`}
                      >
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white font-mono text-xs font-extrabold text-[#E30A17] shadow-xs ring-1 ring-[#171717]/6">
                          0{idx + 1}
                        </span>
                        <p className="mt-4 text-sm leading-relaxed font-medium text-[#262626]">
                          {item}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom: Travelling from Another City & Overseas Patients */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-3xl border border-[#EAEAEA] bg-gradient-to-br from-white to-[#FFF8F8] p-7 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF0F1] text-[#E30A17]">
                      <Plane aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-extrabold text-[#171717]">
                      {anotherCity.h2}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                    {anotherCity.body}
                  </p>
                </div>

                <div className="rounded-3xl border border-[#DCE5EF] bg-gradient-to-br from-white to-[#F5F8FB] p-7 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#E30A17] ring-1 ring-[#DCE5EF]">
                      <Globe aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-extrabold text-[#171717]">
                      {overseas.h2}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
                    {overseas.body}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Unified Final Consultation CTA */}
          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Personal Consultation"
            heading={nextStep.h2}
            body={nextStep.body}
            ctaLabel={nextStep.primaryCta.label}
            ctaHref={nextStep.primaryCta.href}
            secondaryLabel={nextStep.secondaryCta.label}
            secondaryHref={nextStep.secondaryCta.href}
            disclaimer={nextStep.disclaimer}
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
