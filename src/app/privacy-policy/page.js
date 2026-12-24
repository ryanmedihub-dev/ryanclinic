import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import NationalFooter from "@/components/national/NationalFooter";
import { MotionProvider, Eyebrow, RedLine } from "@/components/motion/Reveal";
import { SITE_CONTACT } from "@/data/siteConfig";
import {
  PRIVACY_POLICY_LEGAL_DETAILS,
  getPhaseBApprovalFlags,
} from "@/data/phaseBApprovalConfig";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  const { privacyPolicyEnabled, privacyPolicyDevPreviewEnabled } =
    getPhaseBApprovalFlags();

  if (!privacyPolicyEnabled && !privacyPolicyDevPreviewEnabled) {
    return {
      title: "Page Not Found | Ryan Clinic",
      robots: { index: false, follow: false },
    };
  }

  if (!privacyPolicyEnabled) {
    return {
      title: "Privacy Policy (Draft — Pending Legal Approval) | Ryan Clinic",
      description:
        "Internal legal review draft of the Ryan Clinic privacy policy. Not approved for public publication.",
      robots: { index: false, follow: false },
    };
  }

  return buildPageMetadata({
    title: "Privacy Policy | Ryan Clinic",
    description:
      "Read how Ryan Clinic handles consultation enquiries, CRM processing, telephone and WhatsApp contact, and website privacy practices.",
    canonicalPath: "/privacy-policy",
  });
}

const PENDING_LEGAL_NOTE =
  "[Pending Legal & Management Confirmation before public activation]";

const POLICY_SECTIONS = [
  {
    id: "organization",
    title: "1. Responsible Organization & Contact Details",
    paragraphs: [
      "This Privacy Policy applies to enquiries and interactions submitted through https://www.ryanclinic.com/ (\"Ryan Clinic\").",
      `Legal entity name: ${PRIVACY_POLICY_LEGAL_DETAILS.legalEntityName || PENDING_LEGAL_NOTE}. Registered office address: ${PRIVACY_POLICY_LEGAL_DETAILS.registeredOffice || PENDING_LEGAL_NOTE}.`,
      `General enquiry telephone: ${SITE_CONTACT.phoneDisplay} | WhatsApp desk: ${SITE_CONTACT.whatsappNumber} | Email: ${SITE_CONTACT.email}.`,
    ],
  },
  {
    id: "information-collected",
    title: "2. Information Collected Through Website Forms",
    paragraphs: [
      "When you submit a consultation or callback form on ryanclinic.com, we collect only the contact and enquiry fields you enter: full name, phone number, optional email address, preferred clinic branch, selected consultation topic, and any optional message you choose to provide.",
      "Website enquiry forms are designed for scheduling and consultation coordination. Please avoid sharing detailed medical records or sensitive diagnostic documents through general marketing forms unless requested through an appropriate clinical channel.",
    ],
  },
  {
    id: "purpose-and-crm",
    title: "3. Purpose of Collection & Ryan Medi Hub CRM Processing",
    paragraphs: [
      "Enquiry details are used to respond to your consultation request, confirm doctor and branch availability, provide requested cost-estimate information, and coordinate follow-up communication.",
      "Submitted website enquiries are transmitted over HTTPS from ryanclinic.com to Ryan Medi Hub CRM (ryanmedihub.com) for lead routing and consultation desk follow-up. Authorized third-party hosting and communication providers may process technical transmission data strictly to operate the website and enquiry workflow.",
    ],
  },
  {
    id: "phone-and-whatsapp",
    title: "4. Telephone & WhatsApp Communication",
    paragraphs: [
      "If you choose to call Ryan Clinic (+91-9911111247) or initiate a WhatsApp message (+919217958539), communication is handled through those channels. Website-generated WhatsApp links do not embed your private phone number, email address, or free-text message inside the URL query string.",
      "WhatsApp communications are also subject to WhatsApp’s own terms and privacy practices.",
    ],
  },
  {
    id: "cookies-and-analytics",
    title: "5. Cookies & Website Analytics",
    paragraphs: [
      "External marketing analytics (including Google Analytics 4) are disabled by default on ryanclinic.com unless explicitly enabled by Ryan Clinic management in accordance with applicable privacy requirements. No Meta Pixel, Google Tag Manager, or third-party advertising conversion tags are active on this site.",
      "Essential browser storage (such as sessionStorage for consultation popup dismissal state) is used solely for basic interface functionality and does not track users across third-party websites.",
    ],
  },
  {
    id: "retention-security-rights",
    title: "6. Data Retention, Security Practices & Your Rights",
    paragraphs: [
      `Data retention schedule and security practices: ${PRIVACY_POLICY_LEGAL_DETAILS.retentionSchedule || PENDING_LEGAL_NOTE}.`,
      `Applicable user rights and request procedure: ${PRIVACY_POLICY_LEGAL_DETAILS.userRightsProcedure || PENDING_LEGAL_NOTE}.`,
    ],
  },
  {
    id: "grievance-contact",
    title: "7. Privacy & Grievance Contact",
    paragraphs: [
      `Designated Privacy / Grievance Officer: ${PRIVACY_POLICY_LEGAL_DETAILS.grievanceOfficer || PENDING_LEGAL_NOTE}.`,
      `Interim enquiry contact: ${SITE_CONTACT.email} | Telephone: ${SITE_CONTACT.phoneDisplay}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  const { privacyPolicyEnabled, privacyPolicyDevPreviewEnabled } =
    getPhaseBApprovalFlags();

  if (!privacyPolicyEnabled && !privacyPolicyDevPreviewEnabled) {
    notFound();
  }

  const isDraftPreview = !privacyPolicyEnabled;

  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />

        <main id="main-content" className="flex-1">
          <section className="border-b border-[#EAEAEA] bg-[#FAF6F4] py-14 md:py-20">
            <div className="rc-container max-w-4xl">
              <Eyebrow>Legal &amp; Patient Privacy</Eyebrow>
              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl lg:text-[44px]">
                Privacy Policy
              </h1>
              <RedLine delay={0.1} className="mt-5 w-16" />
              <p className="mt-5 text-base leading-relaxed text-[#525252]">
                How Ryan Clinic collects, uses, and handles consultation enquiry
                information submitted through{" "}
                <span className="font-semibold text-[#171717]">
                  www.ryanclinic.com
                </span>
                .
              </p>
              <p className="mt-2 text-xs font-semibold text-[#686868]">
                Effective Date:{" "}
                {isDraftPreview
                  ? "[Pending Legal Approval — Draft Preview Only]"
                  : PRIVACY_POLICY_LEGAL_DETAILS.effectiveDate}
              </p>

              {isDraftPreview && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950"
                >
                  <strong>DRAFT — PENDING LEGAL &amp; MANAGEMENT APPROVAL:</strong>{" "}
                  This preview is restricted to non-production environments and
                  is excluded from indexing and the public sitemap until
                  bracketed legal fields are confirmed and{" "}
                  <code>RYAN_ENABLE_PRIVACY_POLICY=1</code> is enabled.
                </div>
              )}
            </div>
          </section>

          <section className="py-14 md:py-20">
            <div className="rc-container max-w-4xl space-y-10">
              {POLICY_SECTIONS.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="border-b border-[#EFEFEF] pb-8 last:border-b-0"
                >
                  <h2 className="font-display text-xl font-extrabold text-[#171717] sm:text-2xl">
                    {sec.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-[1.8] text-[#4A4A4A] sm:text-base">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </article>
              ))}

              <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4] p-6 text-sm text-[#525252]">
                <p>
                  Have a question about an enquiry or appointment? Visit our{" "}
                  <Link
                    href="/contact-us"
                    className="font-bold text-[#E30A17] underline underline-offset-4"
                  >
                    Contact Us
                  </Link>{" "}
                  page or call{" "}
                  <a
                    href={SITE_CONTACT.phoneHref}
                    className="font-bold text-[#171717] underline underline-offset-4"
                  >
                    {SITE_CONTACT.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>
        </main>

        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
