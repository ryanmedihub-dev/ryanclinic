// Source of truth: Ryan_Clinic_About_Us.docx (Page 10 / Content & SEO Specification / 8 December 2026)
// Independent national website: https://www.ryanclinic.com/about-us
// Primary keyword: Hair Restoration Brand in India

import { NATIONAL_SITE } from "@/data/nationalHomeData";

export const ABOUT_US_SEO = {
  title: "Ryan Clinic: Premium Hair Restoration Brand in India",
  description:
    "Discover Ryan Clinic, a hair restoration brand in India focused on personalised FUE and Sapphire FUE planning, medical expertise and patient-centred care.",
  canonicalUrl: "https://www.ryanclinic.com/about-us",
  locale: NATIONAL_SITE.locale,
  language: NATIONAL_SITE.language,
  siteName: NATIONAL_SITE.brandName,
  // Using existing verified local asset until approved ryan-clinic-about-og.jpg (1200x630) is supplied
  ogImagePath: NATIONAL_SITE.seo.ogImagePath,
  ogImageAlt: "Ryan Clinic hair restoration team and brand",
};

export const ABOUT_US_CONTENT = {
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
  ],
  hero: {
    h1: "Ryan Clinic – A Hair Restoration Brand in India",
    subhead:
      "Medical expertise. Individual planning. A more informed path to hair restoration.",
    body: "Ryan Clinic is a hair restoration brand in India with a focus on personalised hair transplantation and patient education. We believe the decision to restore your hair deserves thoughtful medical assessment, a clear understanding of your options and realistic expectations about the outcome.",
    primaryCta: {
      label: "Meet Our Doctors",
      href: "/contact-us",
    },
    secondaryCta: {
      label: "Explore Our Services",
      href: "/fue-hair-transplant",
    },
  },
  story: {
    h2: "Our Story: A Hair Restoration Brand in India With a Purpose",
    paragraphs: [
      "Hair loss is a personal concern, not simply a cosmetic problem. It can change the way people feel about their appearance and daily life. Ryan Clinic was built around the belief that patients deserve respectful guidance and a treatment plan shaped by their individual needs.",
      "Our focus on FUE and Sapphire FUE reflects an interest in modern follicular hair restoration. As a hair restoration brand in India, we aim to make the science of hair transplantation easier to understand, from donor assessment to the final stages of recovery.",
    ],
  },
  vision: {
    h2: "Our Vision: To Become India’s No. 1 Hair Restoration Brand",
    body: "Our vision is to become the No. 1 hair restoration brand in India by earning patient trust through medical expertise, clear communication, responsible care and continual improvement. We see leadership as something to earn, not a title to assume.",
  },
  mission: {
    h2: "Our Mission as a Hair Restoration Brand in India",
    body: "To help people make informed decisions about hair loss by prioritising accurate assessment, clinically appropriate treatment, transparent pricing and supportive follow-up. We aim to put long-term patient interests ahead of short-term promises.",
  },
  values: {
    h2: "Values of a Patient-Focused Hair Restoration Brand in India",
    items: [
      {
        h3: "Integrity before promises",
        body: "We believe honest advice includes explaining what surgery cannot achieve. The right plan may involve medical management, delaying surgery or choosing no treatment.",
      },
      {
        h3: "Respect for every patient",
        body: "Each person deserves privacy, dignity and a chance to ask questions without pressure. Hair restoration is a personal choice, not an obligation.",
      },
    ],
  },
  principles: {
    h2: "What Defines Ryan Clinic as a Hair Restoration Brand in India?",
    intro:
      "Choosing a provider involves more than comparing prices or looking at a result photograph. Our brand philosophy is built on the following principles.",
    items: [
      {
        id: "doctor-led-assessment",
        h3: "Doctor-led assessment",
        body: "A hair restoration brand in India should help patients identify the clinician responsible for their assessment and procedure. Medical history, pattern of loss, donor quality and expectations guide the treatment discussion.",
      },
      {
        id: "hairline-design",
        h3: "Hairline design with a long-term perspective",
        body: "A hairline should complement age, facial proportions and natural growth direction. Future thinning and limited donor supply need to be considered before planning a new hairline.",
      },
      {
        id: "donor-preservation",
        h3: "Donor preservation and clinical accountability",
        body: "Hair transplantation redistributes existing follicles. Responsible planning must consider safe harvesting limits, potential scarring and the need to retain donor resources for the future.",
      },
      {
        id: "transparent-costs",
        h3: "Clear information and transparent costs",
        body: "A responsible hair restoration brand in India should explain what a quotation includes, who will perform the procedure and what risks may occur. The lowest price is not necessarily the most suitable plan.",
      },
      {
        id: "recovery-follow-up",
        h3: "Recovery and follow-up",
        body: "Healing and growth take time. Patients should receive individual aftercare instructions, a clear follow-up plan and a way to contact their treating team when concerns arise.",
      },
    ],
  },
  approach: {
    h2: "Our Approach as a Modern Hair Restoration Brand in India",
    intro:
      "The technique is selected around your needs, not just its name. As a hair restoration brand in India, Ryan Clinic focuses on explaining treatment choices and their limitations before you decide.",
    fueBlock: {
      h3: "FUE and Sapphire FUE",
      body: "FUE harvests individual follicular units. Sapphire FUE uses sapphire instruments to prepare recipient channels. Both require careful planning and skilled surgical care; neither guarantees results or scar-free surgery.",
      ctas: [
        { label: "Explore FUE", href: "/fue-hair-transplant" },
        { label: "Explore Sapphire FUE", href: "/sapphire-fue-hair-transplant" },
      ],
    },
    patternsBlock: {
      h3: "Restoration for different hair-loss patterns",
      body: "Discuss frontal hairline recession, crown thinning, male pattern baldness or selected female hair-loss conditions. Some causes of hair loss require treatment other than surgery.",
      cta: {
        label: "Explore All Treatment Options",
        href: "/fue-hair-transplant",
      },
    },
  },
  medicalExpertise: {
    h2: "Medical Expertise Behind Our Hair Restoration Brand in India",
    body: "The people responsible for treatment matter as much as the technology. Meet the clinicians associated with Ryan Clinic and ask about their qualifications, registrations, relevant training and roles in your procedure.",
    cta: {
      label: "Meet Our Medical Team",
      href: "/contact-us",
    },
  },
  quality: {
    h2: "Our Commitment to Quality as a Hair Restoration Brand in India",
    body: "Quality begins before surgery and continues afterwards. Discuss facility hygiene, anaesthesia planning, informed consent, emergency arrangements and follow-up with the clinical team before treatment. We aim for clear responsibilities and consistent patient communication.",
  },
  results: {
    h2: "Patient Results: Building a Hair Restoration Brand in India Through Evidence",
    body: "Before-and-after photographs can be useful when they include comparable views, recorded follow-up and accurate case details. Each patient’s results depend on donor capacity, the extent of hair loss, healing and other clinical factors. Individual outcomes vary.",
    cta: {
      label: "Explore Hair Transplant Before and After Results",
      href: "/contact-us",
    },
  },
  transparency: {
    h2: "A Hair Restoration Brand in India That Values Transparency",
    body: "We encourage patients to ask what they can reasonably expect, what their treatment may cost and which alternatives are available. A written treatment estimate and a clear explanation of responsibilities can make decisions easier.",
    cta: {
      label: "Understand Hair Transplant Cost in India",
      href: "/hair-transplant-cost",
    },
  },
  access: {
    h2: "Accessing Our Hair Restoration Brand in India",
    paragraphs: [
      "Our national brand vision is to make reliable information and individual treatment guidance accessible to people researching hair restoration. Contact Ryan Clinic to confirm the current centre, appointment availability and the clinician responsible for your care.",
      "When choosing a hair restoration brand in India, check whether the location you intend to visit actually offers the service you need.",
    ],
    ctas: [
      { label: "Find a Clinic", href: "/contact-us" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  journey: {
    h2: "Your Journey With Our Hair Restoration Brand in India",
    body: "Start with an enquiry, discuss your hair loss at a consultation, consider a treatment plan and written estimate, then decide whether to proceed. As a hair restoration brand in India, our aim is to support an informed decision at every stage.",
    stages: [
      {
        step: "01",
        label: "Enquiry",
        summary: "Start with an enquiry",
      },
      {
        step: "02",
        label: "Consultation",
        summary: "Discuss your hair loss at a consultation",
      },
      {
        step: "03",
        label: "Treatment Plan & Written Estimate",
        summary: "Consider a treatment plan and written estimate",
      },
      {
        step: "04",
        label: "Informed Decision",
        summary: "Decide whether to proceed",
      },
    ],
  },
  faqs: {
    h2: "Frequently Asked Questions",
    items: [
      {
        q: "What is Ryan Clinic’s vision as a hair restoration brand in India?",
        a: "Our ambition is to become India’s No. 1 hair restoration brand by putting individual care, medical accountability, transparency and patient education first. This is a goal, not an independently established ranking.",
      },
      {
        q: "What should I look for in a hair restoration brand in India?",
        a: "Check clinician qualifications, registration, treatment suitability, documented outcomes, costs, facility safety and follow-up arrangements. Do not rely only on advertisements or rankings.",
      },
      {
        q: "What treatments does Ryan Clinic offer as a hair restoration brand in India?",
        a: "Our core focus is hair transplantation and individual restoration planning, including FUE and Sapphire FUE. Ask which options are available and suitable for your condition.",
      },
      {
        q: "Can men and women consult a hair restoration brand in India?",
        a: "Yes, men and women can seek an assessment. Surgery is not suitable for everyone; diagnosis, donor stability and individual health determine which treatment may be appropriate.",
      },
      {
        q: "How does a hair restoration brand in India establish medical credibility?",
        a: "Transparent clinician profiles, valid registrations, genuine patient records and evidence-based explanations help patients evaluate a provider. Check any accreditation or award against the issuing organisation.",
      },
      {
        q: "How should a hair restoration brand in India explain treatment costs?",
        a: "Ask for a written estimate covering the planned procedure, graft requirements, inclusions, exclusions and any applicable taxes. Final costs depend on your own assessment.",
      },
      {
        q: "Can a hair restoration brand in India guarantee permanent results?",
        a: "No. Hair transplantation involves surgical risks and variable outcomes. Existing non-transplanted hair can continue to thin, and not every graft will survive.",
      },
      {
        q: "How can I assess results from a hair restoration brand in India?",
        a: "Visit the results section to review approved patient case records when available. Consider the original hair-loss pattern, follow-up duration and treatment details rather than photographs alone.",
      },
      {
        q: "Should I meet a doctor when choosing a hair restoration brand in India?",
        a: "Request a consultation with an appropriately qualified clinician to discuss your diagnosis, alternatives, donor capacity and expectations before agreeing to treatment.",
      },
      {
        q: "How do I verify the location of a hair restoration brand in India?",
        a: "Contact our team for the current clinic address, available clinician and appointment schedule. Confirm that your intended treatment is offered at that location.",
      },
      {
        q: "How do I start my hair restoration journey?",
        a: "Contact Ryan Clinic to arrange a consultation. Bring your medical history, concerns and questions about treatment options, cost, recovery and expected outcomes.",
      },
    ],
  },
  finalCta: {
    h2: "Choose a Hair Restoration Brand in India That Puts You First",
    body: "Your hair restoration journey should begin with a conversation, not a commitment to surgery. At Ryan Clinic, our ambition is to earn your confidence through clear information and a personalised approach.",
    primaryCta: {
      label: "Book a Consultation",
      href: "/contact-us",
    },
    secondaryCta: {
      label: "Speak With Our Team",
      href: "/contact-us",
    },
    disclaimer:
      "Medical disclaimer: Hair transplantation is a surgical procedure with risks and variable results. This information is educational and does not replace an individual medical assessment.",
  },
};

export const ABOUT_US_JSON_LD_SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalOrganization",
        "@id": "https://www.ryanclinic.com/#organization",
        name: "Ryan Clinic",
        url: "https://www.ryanclinic.com/",
        description:
          "Hair restoration brand in India focused on personalised hair transplantation and patient education.",
      },
      {
        "@type": "WebSite",
        "@id": "https://www.ryanclinic.com/#website",
        url: "https://www.ryanclinic.com/",
        name: "Ryan Clinic",
        publisher: { "@id": "https://www.ryanclinic.com/#organization" },
        inLanguage: "en-IN",
      },
      {
        "@type": "AboutPage",
        "@id": "https://www.ryanclinic.com/about-us#webpage",
        url: "https://www.ryanclinic.com/about-us",
        name: ABOUT_US_SEO.title,
        description: ABOUT_US_SEO.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://www.ryanclinic.com/#website" },
        publisher: { "@id": "https://www.ryanclinic.com/#organization" },
        mainEntity: { "@id": "https://www.ryanclinic.com/#organization" },
        breadcrumb: { "@id": "https://www.ryanclinic.com/about-us#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.ryanclinic.com/about-us#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.ryanclinic.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: "https://www.ryanclinic.com/about-us",
          },
        ],
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.ryanclinic.com/about-us#faq",
    isPartOf: { "@id": "https://www.ryanclinic.com/about-us#webpage" },
    mainEntity: ABOUT_US_CONTENT.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  },
];
