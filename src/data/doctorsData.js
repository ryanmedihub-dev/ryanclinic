import { buildBreadcrumbJsonLd, buildCanonicalUrl } from "@/lib/seo";
import { SITE_BASE_URL } from "@/data/siteConfig";

/**
 * National Doctors Directory data from Ryan_Clinic_Doctors.docx.
 * Approval gate: only doctors with status === "approved" and all required
 * verified fields (id, slug, fullName, role, qualifications,
 * registrationAuthority, registrationNumber, cities) may be rendered publicly.
 *
 * Complete supported record shape (populate only with verified clinic data):
 * {
 *   id: "dr-example",
 *   slug: "dr-example",
 *   status: "approved", // "draft" | "approved"
 *   fullName: "Dr. ...",
 *   role: "Hair Transplant Surgeon",
 *   portraitSrc: "/images/clinic/...",
 *   portraitAlt: "...",
 *   qualifications: "MBBS, ...",
 *   registrationAuthority: "NMC / State Medical Council",
 *   registrationNumber: "...",
 *   specialization: "FUE & Sapphire FUE Hair Restoration",
 *   clinicalInterests: ["Hairline design", "Donor preservation"],
 *   experience: "Verified clinical experience",
 *   cities: ["Delhi"],
 *   bio: ["Clinic-approved biography paragraph..."],
 *   treatmentApproach: "Clinic-approved clinical approach...",
 *   relatedServices: [{ label: "FUE Hair Transplant", href: "/fue-hair-transplant" }],
 *   profileLinks: [{ label: "LinkedIn", href: "https://..." }],
 *   seo: { title: "...", description: "..." },
 * }
 */

export const DOCTOR_FILTER_CITIES = [
  "All Cities",
  "Delhi",
  "Mumbai",
  "Hyderabad",
  "Gurgaon",
  "Noida",
];

// Approval-gated roster. Populated only after signed CV, NMC/council verification,
// scope-of-practice review, and portrait consent are completed.
export const DOCTOR_RECORDS = [];

export function getApprovedDoctors() {
  return DOCTOR_RECORDS.filter(
    (doc) =>
      doc.status === "approved" &&
      Boolean(doc.slug) &&
      Boolean(doc.fullName) &&
      Boolean(doc.role) &&
      Boolean(doc.qualifications) &&
      Boolean(doc.registrationAuthority) &&
      Boolean(doc.registrationNumber) &&
      Array.isArray(doc.cities) &&
      doc.cities.length > 0
  );
}

export function getApprovedDoctorBySlug(slug) {
  if (!slug) return null;
  return getApprovedDoctors().find((doc) => doc.slug === slug) || null;
}

/**
 * Maps approved doctors from DOCTOR_RECORDS into the DoctorShowcase format.
 * Falls back to the honest clinical-team overview when 0 individual doctors
 * are published yet.
 */
export function getHomepageDoctorProfiles(fallbackProfiles = []) {
  const approved = getApprovedDoctors();
  if (approved.length === 0) return fallbackProfiles;

  return approved.map((doc) => ({
    id: doc.id || doc.slug,
    isPlaceholder: false,
    portrait: doc.portraitSrc || "/images/clinic/team-gallery.jpg",
    portraitAlt: doc.portraitAlt || `${doc.fullName}, ${doc.role}`,
    name: doc.fullName,
    qualifications: doc.qualifications,
    registration: `${doc.registrationAuthority} · ${doc.registrationNumber}`,
    specialization: doc.specialization || null,
    experience: doc.experience || null,
    branch: doc.cities.join(" · "),
    expertise: doc.clinicalInterests?.join(", ") || null,
    responsibilities: doc.treatmentApproach || null,
    profileUrl: `/doctors/${doc.slug}`,
  }));
}

export function buildDoctorProfileJsonLd(doc) {
  const pageUrl = buildCanonicalUrl(`/doctors/${doc.slug}`);
  const personNode = {
    "@type": "Person",
    "@id": `${pageUrl}#person`,
    name: doc.fullName,
    jobTitle: doc.role,
    url: pageUrl,
    worksFor: { "@id": `${SITE_BASE_URL}/#organization` },
  };
  if (doc.portraitSrc) {
    personNode.image = doc.portraitSrc.startsWith("http")
      ? doc.portraitSrc
      : `${SITE_BASE_URL}${doc.portraitSrc}`;
  }
  if (doc.specialization) {
    personNode.knowsAbout = doc.specialization;
  }

  return [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfilePage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: doc.seo?.title || `${doc.fullName} | Ryan Clinic`,
          description:
            doc.seo?.description ||
            `${doc.fullName}, ${doc.role} at Ryan Clinic (${doc.cities.join(", ")}).`,
          inLanguage: "en-IN",
          isPartOf: { "@id": `${SITE_BASE_URL}/#website` },
          mainEntity: { "@id": `${pageUrl}#person` },
          breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        },
        personNode,
        buildBreadcrumbJsonLd(
          [
            { name: "Home", path: "/" },
            { name: "Doctors", path: "/doctors" },
            { name: doc.fullName, path: `/doctors/${doc.slug}` },
          ],
          `${pageUrl}#breadcrumb`
        ),
      ],
    },
  ];
}

export const DOCTORS_SEO = {
  title: "Ryan Clinic: Hair Transplant Doctors in India",
  description:
    "Meet Ryan Clinic’s hair transplant doctors in India. Explore medical team profiles, qualifications, consultation options, treatment planning and follow-up care.",
  canonicalUrl: "https://www.ryanclinic.com/doctors",
  ogImageAlt: "Ryan Clinic medical team",
};

export const DOCTORS_FAQ_GROUPS = [
  {
    h2: "Frequently Asked Questions",
    items: [
      {
        question: "Who are the hair transplant doctors in India at Ryan Clinic?",
        answer:
          "Use the medical team directory to find the clinician listed for your preferred location. Confirm their current availability, professional registration and role before booking surgery.",
      },
      {
        question: "How do I choose the best hair transplant doctors in India?",
        answer:
          "Check recognised qualifications, registration, relevant training, comparable patient results, individual assessment and clear surgical responsibilities. Avoid choosing solely on price.",
      },
      {
        question:
          "Which qualifications should hair transplant doctors in India have?",
        answer:
          "The treating surgeon must have appropriate professional registration, training, current competency and legal authority for the planned procedure. Check the applicable professional council and local requirements.",
      },
      {
        question: "How can I verify hair transplant doctors in India?",
        answer:
          "Request the full name, registration number and issuing council. Check the relevant official register and confirm the individual’s scope of practice and surgical training.",
      },
      {
        question:
          "Do all hair transplant doctors in India perform every surgical step?",
        answer:
          "Roles can vary. Ask who makes surgical incisions, harvests grafts, administers anaesthesia, assists with placement and manages complications. Confirm that each role complies with applicable requirements.",
      },
      {
        question:
          "Can hair transplant doctors in India recommend non-surgical options?",
        answer:
          "Yes, an appropriate clinician may advise medical treatment, further investigation or observation instead of surgery, depending on the diagnosis and donor hair.",
      },
    ],
  },
  {
    h2: "Frequently Asked Questions – Continued",
    items: [
      {
        question:
          "Do hair transplant doctors in India offer both FUE and Sapphire FUE?",
        answer:
          "Availability varies. Sapphire FUE is an FUE-based approach using sapphire blades for recipient-site preparation. Discuss suitability and technique availability with the treating clinician.",
      },
      {
        question: "How much do hair transplant doctors in India charge?",
        answer:
          "Consultation fees and surgery costs vary. Ask for an itemised quote that specifies the clinician, graft count, technique and included follow-up.",
      },
      {
        question: "Can hair transplant doctors in India guarantee results?",
        answer:
          "No. Surgical results and graft growth vary with donor characteristics, diagnosis, clinical factors and healing. Discuss realistic expectations before treatment.",
      },
      {
        question:
          "Can I consult hair transplant doctors in India for female hair loss?",
        answer:
          "Yes, seek a clinician able to assess female hair loss. Surgery is appropriate only for selected patients with suitable donor hair and a stable condition.",
      },
      {
        question:
          "How do I book an appointment with Ryan Clinic’s hair transplant doctors in India?",
        answer:
          "Contact Ryan Clinic, choose your preferred location and confirm the treating clinician, appointment date and consultation terms.",
      },
    ],
  },
];

export function buildDoctorsJsonLd() {
  const pageUrl = DOCTORS_SEO.canonicalUrl;

  const mainGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["CollectionPage", "MedicalWebPage"],
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: DOCTORS_SEO.title,
        description: DOCTORS_SEO.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://www.ryanclinic.com/#website" },
        publisher: { "@id": "https://www.ryanclinic.com/#organization" },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.ryanclinic.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Doctors",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    isPartOf: { "@id": `${pageUrl}#webpage` },
    mainEntity: DOCTORS_FAQ_GROUPS.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }))
    ),
  };

  return [mainGraph, faqSchema];
}
