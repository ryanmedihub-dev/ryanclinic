import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import { buildPageMetadata } from "@/lib/seo";
import {
  getApprovedDoctorBySlug,
  buildDoctorProfileJsonLd,
} from "@/data/doctorsData";

const DEFAULT_TREATMENT_LINKS = [
  { label: "FUE Hair Transplant", href: "/fue-hair-transplant" },
  { label: "Sapphire FUE Hair Transplant", href: "/sapphire-fue-hair-transplant" },
  { label: "Hair Transplant Cost in India", href: "/hair-transplant-cost" },
];

// Rendered dynamically on demand while DOCTOR_RECORDS has 0 approved entries
// (Next.js 16 cacheComponents disallows empty generateStaticParams()).
export const instant = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doctor = getApprovedDoctorBySlug(slug);

  if (!doctor) {
    return {
      title: "Doctor Profile Not Found | Ryan Clinic",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: doctor.seo?.title || `${doctor.fullName} — ${doctor.role} | Ryan Clinic`,
    description:
      doctor.seo?.description ||
      `Meet ${doctor.fullName}, ${doctor.role} at Ryan Clinic (${doctor.cities.join(", ")}). Verified qualifications, registration details, and consultation options.`,
    canonicalPath: `/doctors/${doctor.slug}`,
    ogImagePath: doctor.portraitSrc || "/images/clinic/og-hair-transplant.jpg",
    ogImageAlt: doctor.portraitAlt || `${doctor.fullName}, ${doctor.role}`,
  });
}

export default async function DoctorProfilePage({ params }) {
  const { slug } = await params;
  const doctor = getApprovedDoctorBySlug(slug);

  if (!doctor) {
    notFound();
  }

  const jsonLdSchemas = buildDoctorProfileJsonLd(doctor);
  const treatmentLinks =
    doctor.relatedServices?.length > 0
      ? doctor.relatedServices
      : DEFAULT_TREATMENT_LINKS;

  const credentialRows = [
    { label: "Qualifications", value: doctor.qualifications },
    {
      label: "Medical Registration",
      value: `${doctor.registrationAuthority} · ${doctor.registrationNumber}`,
    },
    doctor.specialization
      ? { label: "Specialization", value: doctor.specialization }
      : null,
    doctor.experience
      ? { label: "Clinical Experience", value: doctor.experience }
      : null,
    { label: "Clinic Locations", value: doctor.cities.join(" · ") },
  ].filter(Boolean);

  return (
    <MotionProvider>
      {jsonLdSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          <InnerPageHero
            parentBreadcrumb={{ label: "Doctors", href: "/doctors" }}
            breadcrumbLabel={doctor.fullName}
            eyebrow={`Ryan Clinic · ${doctor.role}`}
            h1={doctor.fullName}
            subhead={doctor.qualifications}
            body={
              doctor.bio?.[0] ||
              `${doctor.fullName} practices at Ryan Clinic (${doctor.cities.join(", ")}).`
            }
            primaryCta={{ label: "Book a Consultation", href: "/contact-us" }}
            secondaryCta={{ label: "All Doctors", href: "/doctors" }}
            headingId="doctor-profile-heading"
          />

          <section className="border-b border-[#EAEAEA] bg-white py-14 md:py-20">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                {/* Portrait & Quick Credentials */}
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4]">
                    {doctor.portraitSrc ? (
                      <div className="relative aspect-[4/4.2] w-full overflow-hidden">
                        <Image
                          src={doctor.portraitSrc}
                          alt={doctor.portraitAlt || `${doctor.fullName}, ${doctor.role}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[4/3] items-center justify-center p-8 text-center text-sm text-[#686868]">
                        Approved clinical portrait pending publication
                      </div>
                    )}
                    <div className="border-t border-[#EAEAEA] bg-white p-5">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#E30A17]">
                        <ShieldCheck aria-hidden="true" className="h-4 w-4" />
                        Verified Clinician Profile
                      </p>
                      <dl className="mt-4 divide-y divide-[#EAEAEA] border-t border-[#EAEAEA]">
                        {credentialRows.map((row) => (
                          <div key={row.label} className="py-3">
                            <dt className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#686868]">
                              {row.label}
                            </dt>
                            <dd className="mt-1 text-sm font-medium text-[#171717]">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>

                {/* Biography, Approach & Related Treatments */}
                <div className="space-y-8 lg:col-span-7">
                  {doctor.bio?.length > 0 && (
                    <div>
                      <Eyebrow>Clinical Biography</Eyebrow>
                      <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                        About {doctor.fullName}
                      </h2>
                      <RedLine delay={0.1} className="mt-4 w-14" />
                      <div className="mt-5 space-y-4 text-base leading-relaxed text-[#525252]">
                        {doctor.bio.map((paragraph, idx) => (
                          <p key={idx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  )}

                  {doctor.treatmentApproach && (
                    <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4] p-6 sm:p-8">
                      <h3 className="font-display text-xl font-bold text-[#171717]">
                        Clinical &amp; Treatment Approach
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                        {doctor.treatmentApproach}
                      </p>
                    </div>
                  )}

                  {doctor.clinicalInterests?.length > 0 && (
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#171717]">
                        Clinical Focus Areas
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {doctor.clinicalInterests.map((interest) => (
                          <li
                            key={interest}
                            className="rounded-full border border-[#EAEAEA] bg-[#FAF6F4] px-4 py-1.5 text-xs font-semibold text-[#171717]"
                          >
                            {interest}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="border-t border-[#EAEAEA] pt-6">
                    <h3 className="font-display text-lg font-bold text-[#171717]">
                      Related Hair Restoration Services
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {treatmentLinks.map((svc) => (
                        <Link
                          key={svc.href}
                          href={svc.href}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white px-4 py-2 text-xs font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                        >
                          <span>{svc.label}</span>
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#E30A17]" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/doctors"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:underline"
                    >
                      <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                      <span>Back to Medical Team Directory</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Personal Consultation"
            heading={`Consult with ${doctor.fullName}`}
            body="Discuss your hair-loss pattern, donor capacity, surgical options, and written cost estimate during an individual clinical assessment."
            ctaLabel="Book a Consultation"
            secondaryLabel="Contact Ryan Clinic"
            secondaryHref="/contact-us"
            disclaimer="Medical disclaimer: This information is educational and does not replace individual medical advice. Treatment suitability, risks and results vary."
            headingId="doctor-profile-cta-heading"
          />
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
