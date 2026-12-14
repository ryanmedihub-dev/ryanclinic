import Link from "next/link";
import { ArrowRight, ShieldCheck, MapPin, FileText, User } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import { MotionProvider, Eyebrow } from "@/components/motion/Reveal";

export const metadata = {
  title: "Doctor Profile Template Preview (Non-Public) | Ryan Clinic",
  description:
    "Internal UI preview template for verified Ryan Clinic doctor profiles. Not indexed for public search.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function DoctorProfilePreviewPage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          <InnerPageHero
            breadcrumbLabel="Doctors › Profile Preview"
            eyebrow="Internal UI Preview · Noindex"
            h1="Clinician Profile Template Preview"
            subhead="Non-public design preview for future verified Ryan Clinic doctor profiles."
            body="This temporary route demonstrates the approved layout and verification fields for individual doctor profile pages. No real doctor credentials, registrations, or biographies are published on this preview."
            primaryCta={{ label: "Back to Doctors Directory", href: "/doctors" }}
            secondaryCta={{ label: "Contact Ryan Clinic", href: "/contact-us" }}
            headingId="doctor-preview-heading"
          />

          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="mb-8 rounded-2xl border border-[#E30A17]/30 bg-[#FFF0F1] p-5 text-sm font-semibold text-[#8F0B17]">
                Non-Public Preview Route (`noindex, nofollow`): All fields below
                are structured placeholders awaiting signed CV, council
                registration, scope-of-practice review, and portrait consent.
              </div>

              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Portrait & Quick Identity Card */}
                <div className="lg:col-span-4">
                  <div className="overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]">
                    <div className="flex aspect-[4/4] flex-col items-center justify-center bg-[#171717]/5 p-8 text-center text-[#686868]">
                      <User aria-hidden="true" className="h-14 w-14 text-[#E30A17]/40" />
                      <p className="mt-3 text-xs font-bold uppercase tracking-wider">
                        Approved Portrait Area
                      </p>
                      <p className="mt-1 text-xs">
                        Consented clinical portrait required before publication
                      </p>
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#E30A17]">
                        Verified Role (Pending)
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-extrabold text-[#171717]">
                        Dr. [Verified Legal Name]
                      </h2>
                      <p className="mt-3 flex items-center gap-2 text-sm text-[#525252]">
                        <MapPin aria-hidden="true" className="h-4 w-4 text-[#E30A17]" />
                        Confirmed Clinic City / Availability (Pending)
                      </p>
                      <div className="mt-6">
                        <Link
                          href="/contact-us"
                          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E30A17] px-5 py-3 text-sm font-bold text-white hover:bg-[#B90812]"
                        >
                          Request Consultation
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Structured Verification Fields */}
                <div className="space-y-8 lg:col-span-8">
                  <div className="rounded-3xl border border-[#EAEAEA] bg-white p-7 sm:p-8">
                    <div className="flex items-center gap-2 text-[#E30A17]">
                      <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                      <Eyebrow>Credentials & Registration</Eyebrow>
                    </div>
                    <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {[
                        ["Recognised Qualifications", "Pending verified degree certificates"],
                        ["Issuing Institution(s)", "Pending verification"],
                        ["Registration Authority", "NMC / Applicable State Council (Pending)"],
                        ["Registration Number", "Pending official register check"],
                        ["Verified Scope of Practice", "Pending clinical & legal sign-off"],
                        ["Hair-Restoration Training", "Pending documented training records"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5]/60 p-4"
                        >
                          <dt className="text-xs font-bold uppercase tracking-wider text-[#686868]">
                            {label}
                          </dt>
                          <dd className="mt-1.5 text-sm font-semibold text-[#171717]">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="rounded-3xl border border-[#EAEAEA] bg-white p-7 sm:p-8">
                    <div className="flex items-center gap-2 text-[#E30A17]">
                      <FileText aria-hidden="true" className="h-5 w-5" />
                      <Eyebrow>Clinical Responsibilities & Patient Safety</Eyebrow>
                    </div>
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                      <p>
                        <strong>Documented Surgical Roles:</strong> Pending
                        confirmation of responsibilities for diagnosis,
                        anaesthesia, graft harvesting, recipient-site creation,
                        implantation, and post-operative care.
                      </p>
                      <p>
                        <strong>Consultation & Safety:</strong> Patients receive
                        an individual scalp assessment, informed consent review,
                        and written treatment estimate prior to any procedure.
                      </p>
                      <p>
                        <strong>Approved Cases & Reviewed Articles:</strong>{" "}
                        Displayed only when consented case records or medically
                        reviewed publications are linked to this clinician.
                      </p>
                    </div>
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
