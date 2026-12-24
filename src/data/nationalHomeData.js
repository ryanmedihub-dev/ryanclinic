// Source of truth: Ryan_Clinic_Homepage.docx (Revised National Strategy, December 2026)
// Independent national website: https://www.ryanclinic.com/
// Primary keyword: Hair Transplant in India

export const NATIONAL_SITE = {
  brandName: "Ryan Clinic",
  domain: "ryanclinic.com",
  canonicalUrl: "https://www.ryanclinic.com/",
  locale: "en_IN",
  language: "en-IN",
  seo: {
    title: "Ryan Clinic: Hair Transplant in India | Hair Transplant Cost in India",
    description:
      "Explore hair transplant in India at Ryan Clinic. Compare FUE and Sapphire FUE, understand graft-based costs, recovery and book a clinical assessment.",
    ogDescription:
      "Explore FUE and Sapphire FUE, graft-based costs, recovery and clinical assessment at Ryan Clinic.",
    ogImageAlt: "Ryan Clinic hair restoration consultation",
    // Verified local asset (actual dimensions: 1417x2200; awaiting 1200x630 landscape OG asset)
    ogImagePath: "/images/clinic/og-hair-transplant.jpg",
    ogImageWidth: 1417,
    ogImageHeight: 2200,
  },
};

export const NATIONAL_LINKS = {
  home: "/",
  services: "/fue-hair-transplant",
  fue: "/fue-hair-transplant",
  sapphireFue: "/sapphire-fue-hair-transplant",
  hairline: "/fue-hair-transplant",
  crown: "/sapphire-fue-hair-transplant",
  male: "/male-hair-transplant",
  female: "/female-hair-transplant",
  cost: "/hair-transplant-cost",
  doctors: "/doctors",
  results: "/hair-transplant-results",
  clinics: "/contact-us",
  delhi: "/hair-transplant-in-delhi",
  mumbai: "/hair-transplant-in-mumbai",
  hyderabad: "/hair-transplant-in-hyderabad",
  gurgaon: "/hair-transplant-in-gurgaon",
  noida: "/hair-transplant-in-noida",
  contact: "/contact-us",
  about: "/about-us",
  international: "/contact-us",
};

export const NATIONAL_NAV = {
  services: [
    { label: "Explore All Services", href: NATIONAL_LINKS.services },
    { label: "FUE Hair Transplant in India", href: NATIONAL_LINKS.fue },
    { label: "Sapphire FUE Hair Transplant in India", href: NATIONAL_LINKS.sapphireFue },
    { label: "Hairline Reconstruction", href: NATIONAL_LINKS.hairline },
    { label: "Crown Hair Restoration", href: NATIONAL_LINKS.crown },
    { label: "Male Hair Transplant in India", href: NATIONAL_LINKS.male },
    { label: "Female Hair Transplant in India", href: NATIONAL_LINKS.female },
  ],
  locations: [
    { label: "Find a Clinic", href: NATIONAL_LINKS.clinics },
    { label: "Hair Transplant in Delhi", href: NATIONAL_LINKS.delhi },
    { label: "Hair Transplant in Mumbai", href: NATIONAL_LINKS.mumbai },
    { label: "Hair Transplant in Hyderabad", href: NATIONAL_LINKS.hyderabad },
    { label: "Hair Transplant in Gurgaon", href: NATIONAL_LINKS.gurgaon },
    { label: "Hair Transplant in Noida", href: NATIONAL_LINKS.noida },
    { label: "International Patients", href: NATIONAL_LINKS.international },
  ],
};

export const NATIONAL_HERO = {
  eyebrow: "Ryan Clinic · National Hair Restoration",
  h1: "Hair Transplant in India – Personalised Hair Restoration at Ryan Clinic",
  subhead: "Restore your hair with a plan built around you.",
  body: "Considering a hair transplant in India? At Ryan Clinic, we believe hair restoration begins with understanding the cause of hair loss, assessing donor hair and setting realistic goals. Explore FUE and Sapphire FUE options, individual hairline planning, treatment costs and recovery guidance before making your decision.",
  primaryCta: {
    label: "Book a Consultation",
    href: NATIONAL_LINKS.contact,
  },
  secondaryCta: {
    label: "Request a Cost Estimate",
    href: NATIONAL_LINKS.cost,
  },
  pillars: [
    { title: "Individual Assessment", note: "Scalp, medical history & donor evaluation" },
    { title: "FUE & Sapphire FUE", note: "Technique matched to clinical suitability" },
    { title: "Transparent Planning", note: "Written graft & cost guidance before booking" },
  ],
};

export const NATIONAL_SECTIONS = {
  personalisedApproach: {
    h2: "A Personalised Approach to Hair Transplant in India",
    paragraphs: [
      "No two patients have the same hair-loss pattern. A receding hairline, thinning crown or advanced baldness each presents different challenges. Your consultation should establish what can be achieved safely, how donor hair can be conserved and whether surgery is suitable now.",
      "If you are researching hair transplant in India, compare the proposed treatment plan rather than simply comparing the number of grafts or package prices.",
    ],
  },
  whyConsider: {
    h2: "Why Consider Ryan Clinic for Hair Transplant in India?",
    items: [
      {
        h3: "Individual assessment",
        body: "Start with a review of your scalp, medical history, hair-loss progression and donor area.",
      },
      {
        h3: "Natural-looking hairline design",
        body: "Plan a hairline that complements facial features, age and expected future thinning.",
      },
      {
        h3: "Donor preservation",
        body: "Consider the limited supply of donor follicles before planning extraction or coverage.",
      },
      {
        h3: "Clear treatment and cost guidance",
        body: "Discuss graft estimates, procedure details, potential complications and follow-up before booking surgery.",
      },
      {
        h3: "Long-term restoration planning",
        body: "A hair transplant in India should address your present concerns while recognising that untreated native hair may continue to thin.",
      },
    ],
    cta: {
      label: "Discuss Your Hair Restoration Plan",
      href: NATIONAL_LINKS.contact,
    },
  },
  services: {
    h2: "Explore Hair Transplant Services in India",
    intro:
      "The most appropriate method for a hair transplant in India depends on your diagnosis, donor capacity and goals. Discuss these options with your treating clinician.",
    items: [
      {
        h3: "FUE Hair Transplant in India",
        body: "Follicular unit extraction involves harvesting individual follicular units and transferring them to thinning areas. FUE avoids one long strip incision but may leave small extraction scars.",
        ctaLabel: "Explore FUE Hair Transplant",
        href: NATIONAL_LINKS.fue,
      },
      {
        h3: "Sapphire FUE Hair Transplant in India",
        body: "Sapphire FUE uses sapphire blades for recipient channels within an FUE-based procedure. Results depend on surgical planning, graft handling and patient suitability, not blade material alone.",
        ctaLabel: "Explore Sapphire FUE",
        href: NATIONAL_LINKS.sapphireFue,
      },
      {
        h3: "Hairline Reconstruction",
        body: "Restore frontal coverage through a design that considers hair direction, facial proportions and donor supply.",
        ctaLabel: "Explore Hairline Restoration",
        href: NATIONAL_LINKS.hairline,
      },
      {
        h3: "Crown Hair Restoration",
        body: "Crown treatment requires attention to the natural whorl, the extent of thinning and achievable density.",
        ctaLabel: "Explore Crown Restoration",
        href: NATIONAL_LINKS.crown,
      },
      {
        h3: "Male Hair Transplant in India",
        body: "Men with stable pattern baldness may be suitable for restoration of the frontal scalp, mid-scalp or crown.",
        ctaLabel: "Explore Male Hair Restoration",
        href: NATIONAL_LINKS.male,
      },
      {
        h3: "Female Hair Transplant in India",
        body: "Some women with permanent, stable hair loss may benefit from surgery. A diagnosis is essential because diffuse shedding and other causes may require different treatment.",
        ctaLabel: "Explore Female Hair Restoration",
        href: NATIONAL_LINKS.female,
      },
    ],
  },
  whatIs: {
    h2: "What Is a Hair Transplant?",
    body: "Hair transplantation moves hair-bearing follicular units from a suitable donor region to an area of permanent thinning or baldness. It redistributes existing hair rather than creating unlimited new follicles.",
  },
  choosingTechnique: {
    h2: "Choosing the Right Technique for Hair Transplant in India",
    body: "FUE removes individual units; FUT removes a strip of donor skin for graft preparation. Sapphire FUE describes the recipient-site instrument used with FUE. Ask which approach is appropriate and available, who performs the procedure and what scarring may occur.",
  },
  cost: {
    h2: "Hair Transplant Cost in India: Plan Your Budget",
    intro:
      "The cost of a hair transplant in India varies with the graft count, treatment area, technique, clinical team and package inclusions. A written estimate after assessment is more useful than a universal starting price.",
    items: [
      {
        h3: "What determines the cost of hair transplant in India?",
        body: "Ask about the planned graft count, consultation fees, tests, surgery, applicable taxes, prescribed medicines and follow-up. Clarify what is included and what may cost extra.",
      },
      {
        h3: "How many grafts do you need?",
        body: "A graft may contain more than one hair. The required number depends on coverage goals, existing hair, donor quality and safe harvesting limits.",
      },
    ],
    cta: {
      label: "Compare Graft-Based Costs & Calculator",
      href: "/hair-transplant-cost#budget-calculator",
    },
  },
  doctors: {
    h2: "Meet Your Hair Restoration Team",
    body: "Find out which clinician will assess your hair loss, explain treatment options and lead each stage of your proposed procedure. Individual qualifications, registration details and clinic schedules must be confirmed before undergoing treatment. Our directory is being updated; contact Ryan Clinic to confirm availability in your preferred city.",
    cta: {
      label: "View Doctor Directory",
      href: NATIONAL_LINKS.doctors,
    },
  },
  howPerformed: {
    h2: "How Is a Hair Transplant Performed?",
    steps: [
      {
        h3: "1. Clinical assessment",
        body: "Discuss health history, diagnosis, donor capacity and treatment expectations.",
      },
      {
        h3: "2. Hairline and graft planning",
        body: "Agree on the proposed treatment areas, coverage priorities and a realistic density plan.",
      },
      {
        h3: "3. Surgical preparation",
        body: "Complete indicated medical checks and discuss anaesthesia and consent.",
      },
      {
        h3: "4. Extraction and placement",
        body: "Suitable grafts are harvested and implanted according to the selected method and surgical plan.",
      },
      {
        h3: "5. Recovery and follow-up",
        body: "Receive individual instructions for scalp care, washing, activity and follow-up.",
      },
    ],
  },
  suitability: {
    h2: "Who Is Suitable for a Hair Transplant?",
    body: "Suitable candidates generally have permanent hair loss, adequate donor hair and realistic expectations. Active scalp disease, unstable hair loss or certain medical conditions can require treatment or further evaluation first.",
  },
  results: {
    h2: "Patient Gallery and Hair Restoration Journey",
    body: "Explore illustrative gallery portraits. These standalone images are for visual presentation only and should not be interpreted as verified clinical photographs or paired before-and-after evidence. Clinician-verified case records will include comparable photographs, the treatment approach, the graft count where recorded and the follow-up interval. Individual outcomes vary.",
    cta: {
      label: "Learn How to Compare Results",
      href: NATIONAL_LINKS.results,
    },
    galleryCta: {
      label: "View Gallery",
      href: "/gallery",
    },
  },
  recovery: {
    h2: "Recovery and Hair Growth Timeline",
    body: "Recovery and regrowth follow a gradual process. Temporary swelling, redness and scabbing may occur initially. Transplanted hair shafts can shed during the early weeks, with new growth often becoming visible in the following months.",
    timelineH3: "Your hair growth timeline",
    timelineBody:
      "First 1–2 weeks: initial healing and scalp care. Weeks 2–8: shedding may occur. Months 3–6: early growth may develop. Months 6–12: coverage can improve. Months 12–18: some results continue to mature. Timing varies by patient.",
  },
  safety: {
    h2: "Is Hair Transplant in India Safe?",
    body: "Hair transplantation is surgery and carries risks, including bleeding, infection, scarring, poor graft growth and an unsatisfactory appearance. A qualified clinical team, appropriate assessment and follow-up are important. Seek medical attention for worsening pain, fever or signs of infection.",
  },
  howToChoose: {
    h2: "How to Choose the Best Clinic for Hair Transplant in India",
    body: "Compare documented qualifications, surgeon involvement, hygiene practices, donor planning, realistic results and written pricing. Avoid promises of guaranteed density, zero scarring or universal suitability.",
  },
  anotherCity: {
    h2: "Planning Your Consultation from Another City",
    body: "Before travelling, confirm the clinic location, consultation arrangements, expected procedure duration and follow-up requirements. Ask whether remote assessment is available and what must be checked in person.",
    primaryCta: { label: "Find a Clinic", href: NATIONAL_LINKS.clinics },
    secondaryCta: { label: "Contact Our Team", href: NATIONAL_LINKS.contact },
  },
  overseas: {
    h2: "Planning Your Visit from Overseas",
    body: "International patients should clarify appointment availability, travel timing, local stay requirements and follow-up arrangements before booking flights. Obtain individual medical advice on when it is appropriate to travel after surgery.",
    cta: { label: "Discuss Your Visit", href: NATIONAL_LINKS.international },
  },
  faqs: {
    h2: "Frequently Asked Questions About Hair Transplant in India",
    items: [
      {
        q: "How much does a hair transplant in India cost?",
        a: "Pricing depends on graft requirements, procedure type, clinical assessment and package inclusions. Request a personalised written estimate.",
      },
      {
        q: "Which is the best hair transplant in India?",
        a: "There is no universally best clinic or technique. Compare qualifications, safety, donor planning and documented outcomes relevant to your case.",
      },
      {
        q: "Is hair transplant in India permanent?",
        a: "Surviving transplanted follicles can grow for many years, but existing hair can continue thinning. No procedure guarantees lifelong density.",
      },
      {
        q: "Is hair transplant in India painful?",
        a: "Local anaesthesia is typically used to reduce discomfort during surgery. Tenderness or soreness can occur afterwards.",
      },
      {
        q: "How long does a hair transplant in India take?",
        a: "Surgery can take several hours depending on graft count and complexity; larger procedures may require more than one session.",
      },
      {
        q: "Can women undergo hair transplant in India?",
        a: "Yes, selected women with suitable donor hair and stable permanent hair loss may benefit after medical assessment.",
      },
      {
        q: "When will I see results after hair transplant in India?",
        a: "New growth often appears after several months. Further improvement may continue for 12–18 months.",
      },
      {
        q: "Does a hair transplant leave scars?",
        a: "Yes. FUE may leave small extraction scars, while FUT typically leaves a linear donor scar.",
      },
      {
        q: "Can I undergo hair transplant in India with advanced baldness?",
        a: "Suitability depends on the remaining donor supply and achievable coverage. Some patients may not be suitable for surgery.",
      },
      {
        q: "Is Sapphire FUE better than conventional FUE?",
        a: "The blade material alone does not establish better outcomes. Clinical planning and surgical skill remain important.",
      },
      {
        q: "Can I return to work after hair transplant in India?",
        a: "Return to work depends on healing and job demands. Follow your clinician's advice about activity and scalp protection.",
      },
      {
        q: "How do I book a hair transplant in India with Ryan Clinic?",
        a: "Contact our team to discuss consultation availability, location, treatment options and the next steps.",
      },
    ],
  },
  nextStep: {
    h2: "Take the Next Step Towards Hair Restoration",
    body: "If you are considering hair transplant in India, begin with a consultation to understand your suitability, possible coverage, expected recovery and estimated costs.",
    primaryCta: { label: "Book a Consultation", href: NATIONAL_LINKS.contact },
    secondaryCta: { label: "Contact Ryan Clinic", href: NATIONAL_LINKS.contact },
    disclaimer:
      "Medical disclaimer: This information is educational and does not replace individual medical advice. Treatment suitability, risks and results vary.",
  },
};

// Exact two JSON-LD scripts specified on Pages 10–11 of Ryan_Clinic_Homepage.docx
export const NATIONAL_JSON_LD_SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalOrganization",
        "@id": "https://www.ryanclinic.com/#organization",
        name: "Ryan Clinic",
        url: "https://www.ryanclinic.com/",
        telephone: "+91-9911111247",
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
        "@type": "Service",
        "@id": "https://www.ryanclinic.com/#hair-restoration",
        name: "Hair Transplant in India",
        serviceType: "Hair transplant and hair restoration consultation",
        provider: { "@id": "https://www.ryanclinic.com/#organization" },
        areaServed: { "@type": "Country", name: "India" },
        url: "https://www.ryanclinic.com/",
      },
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.ryanclinic.com/#webpage",
        url: "https://www.ryanclinic.com/",
        name: "Ryan Clinic: Hair Transplant in India | Hair Transplant Cost in India",
        description:
          "Explore hair transplant in India at Ryan Clinic. Compare FUE and Sapphire FUE, understand graft-based costs, recovery and book a clinical assessment.",
        isPartOf: { "@id": "https://www.ryanclinic.com/#website" },
        publisher: { "@id": "https://www.ryanclinic.com/#organization" },
        about: { "@id": "https://www.ryanclinic.com/#hair-restoration" },
        mainEntity: { "@id": "https://www.ryanclinic.com/#hair-restoration" },
        inLanguage: "en-IN",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.ryanclinic.com/#faq",
    isPartOf: { "@id": "https://www.ryanclinic.com/#webpage" },
    mainEntity: NATIONAL_SECTIONS.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  },
];
