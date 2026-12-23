export const SITE_CONTACT = {
  brandName: "Ryan Clinic",
  domain: "clinicryan.com",
  siteUrl: "https://www.clinicryan.com",
  phoneDisplay: "+91-9911111247",
  phoneDelhiDisplay: "099111 11247",
  phoneHref: "tel:+919911111247",
  whatsappNumber: "+919217958539",
  email: "clinicryanofficial@gmail.com",
  emailHref: "mailto:clinicryanofficial@gmail.com",
  hoursFooter: "Mon – Sat: 9:00 AM – 7:00 PM",
  hoursDelhi: "9 am – 11 pm (7 days a week)",
  socials: {
    youtube: "https://www.youtube.com/@RyanTranplant",
    youtubeHandle: "@RyanTranplant",
    instagram: "https://www.instagram.com/ryan_clinic?igsh=MTVjbHJja2xpMGxrdg%3D%3D",
    instagramHandle: "@ryan_clinic",
    facebook: "https://www.facebook.com/RyanClinic3210",
    facebookHandle: "RyanClinic3210",
  },
};

export function buildWhatsAppUrl(message) {
  return `https://api.whatsapp.com/send?phone=${encodeURIComponent(
    SITE_CONTACT.whatsappNumber
  )}&text=${encodeURIComponent(message)}`;
}

export const NAV_SERVICES = [
  { name: "Turkey Sapphire FUE", href: "/fue-hair-transplant", category: "Hair Transplant" },
  { name: "FUE Hair Transplant", href: "/fue-hair-transplant", category: "Hair Transplant" },
  { name: "Hairline Transplant", href: "/hairline-transplant", category: "Hair Transplant" },
  { name: "Beard Transplant", href: "/beard-transplant", category: "Hair Transplant" },
  { name: "Female Hair Transplant", href: "/female-hair-transplant", category: "Hair Transplant" },
  { name: "Eyebrow Transplant", href: "/eyebrow-transplant", category: "Hair Transplant" },
  { name: "PRP Treatment", href: "/prp-treatment", category: "Treatments" },
  { name: "Chemical Skin Peels", href: "/chemical-skin-peels", category: "Treatments" },
  { name: "Alopecia Treatment", href: "/alopecia-treatments", category: "Treatments" },
];

export const BRANCHES = [
  {
    name: "Delhi",
    href: "/hair-transplant-in-delhi",
    address: "CD 163, Block CD, Dakshini Pitampura, New Delhi – 110034",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Mumbai",
    href: "/hair-transplant-in-mumbai",
    address: "MHADA 4 Bungalow, 168, Phase D, SV Patel Nagar, Andheri West, Mumbai – 400053",
    image: "/images/branches/mumbai.webp",
  },
  {
    name: "Hyderabad",
    href: "/hair-transplant-in-hyderabad",
    address: "2nd Floor, 8-2, 316/A/6/A, Road No. 14, Above SBI Bank, Banjara Hills, Hyderabad – 500034",
    image: "/images/branches/hyderabad.webp",
  },
  {
    name: "Gurgaon",
    href: "/hair-transplant-in-gurgaon",
    address: "HOUSE NO- 53, MAIN, Market Rd, Residency Green, Jal Vihar Colony, Sector 46, Gurugram, Haryana 122001",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Noida",
    href: "/hair-transplant-in-noida",
    address: "Hazipur, Sector 104, Noida, Uttar Pradesh 201304",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Bangalore",
    href: "/hair-transplant-in-bangalore",
    address: "No. 56/6, First Floor, 6th C Main Road, near Tilaknagar Police Station, 4th T Block East, Jayanagar, Bengaluru, Karnataka 560011",
    image: "/images/branches/hyderabad.webp",
  },
  {
    name: "Chennai",
    href: "/hair-transplant-in-chennai",
    address: "No.1, 3rd Floor, SS Avenue 43, Rajiv Gandhi Salai, Padur, Chennai – 603103",
    image: "/images/branches/hyderabad.webp",
  },
  {
    name: "Pune",
    href: "/hair-transplant-in-pune",
    address: "Baner, Pune – 411045",
    image: "/images/branches/mumbai.webp",
  },
  {
    name: "Kolkata",
    href: "/hair-transplant-in-kolkata",
    address: "Salt Lake, Kolkata – 700091",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Ahmedabad",
    href: "/hair-transplant-in-ahmedabad",
    address: "SG Highway, Ahmedabad – 380054",
    image: "/images/branches/mumbai.webp",
  },
  {
    name: "Lucknow",
    href: "/hair-transplant-in-lucknow",
    address: "Gomti Nagar, Lucknow – 226010",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Jammu",
    href: "/hair-transplant-in-jammu",
    address: "Hall 207 2A, South Block, Bahu Plaza, Jammu – 180012",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Patna",
    href: "/hair-transplant-in-patna",
    address: "Boring Road, Patna – 800001",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Bhopal",
    href: "/hair-transplant-in-bhopal",
    address: "MP Nagar, Bhopal, Madhya Pradesh – 462011",
    image: "/images/branches/mumbai.webp",
  },
  {
    name: "Indore",
    href: "/hair-transplant-in-indore",
    address: "Vijay Nagar, Indore, Madhya Pradesh – 452010",
    image: "/images/branches/mumbai.webp",
  },
  {
    name: "Chandigarh",
    href: "/hair-transplant-in-chandigarh",
    address: "Sector 17, Chandigarh – 160017",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Ranchi",
    href: "/hair-transplant-in-rachi",
    address: "Lalpur, Ranchi, Jharkhand – 834001",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Dehradun",
    href: "/hair-transplant-in-dehradun",
    address: "Rajpur Road, Dehradun, Uttarakhand – 248001",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Jaipur",
    href: "/hair-transplant-in-jaipur",
    address: "C Scheme, Jaipur, Rajasthan – 302001",
    image: "/images/branches/delhi.webp",
  },
  {
    name: "Nagpur",
    href: "/hair-transplant-in-nagpur",
    address: "Dharampeth, Nagpur, Maharashtra – 440010",
    image: "/images/branches/mumbai.webp",
  },
];

export const HERO_DATA = {
  eyebrow: "Turkey Sapphire FUE · Delhi, Mumbai & Hyderabad",
  headlineTop: "The Turkey Specialist",
  headlineBottom: "Hair Transplant",
  srHeading: "Best Hair Transplant Clinic in Delhi — Ryan Clinic",
  supportingCopy:
    "Doctor-led Sapphire FUE and Turkish Hair Implantation in Delhi, combining precision hairline design, sterile surgical protocols, and 18-month structured follow-up care.",
  primaryCta: {
    label: "Book a Consultation",
    href: buildWhatsAppUrl(
      "Hi, I want to book a hair transplant consultation in Delhi."
    ),
  },
  secondaryCta: {
    label: "View Results",
    href: "#before-after-results",
  },
  trustBadges: [
    { value: "12+ Years", label: "Clinical Experience" },
    { value: "4.7★", label: "Google Rating" },
    { value: "5,000+", label: "Patients Treated" },
    { value: "100%", label: "Doctor-Led Care" },
  ],
  bannerDesktop: "/images/clinic/hero-banner-desktop.jpg",
  bannerMobile: "/images/clinic/hero-banner-mobile.jpg",
  circularCrops: [
    {
      src: "/images/clinic/team-gallery.jpg",
      alt: "Ryan Clinic hair transplant medical team",
      caption: "Certified Surgical Team",
    },
    {
      src: "/images/clinic/turkey-1.jpeg",
      alt: "Ryan Clinic Turkey Sapphire FUE specialist performing procedure",
      caption: "Sapphire FUE Precision",
    },
  ],
  portraitStrip: [
    {
      src: "/images/clinic/dr-pranendra-singh.jpg",
      alt: "Dr. Pranendra Singh — Medical Director & Chief Hair Transplant Surgeon",
      label: "Dr. Pranendra Singh",
      role: "Chief Surgeon",
    },
    {
      src: "/images/results/result-1.jpg",
      alt: "Real Ryan Clinic hair transplant patient result",
      label: "2,800 Grafts",
      role: "Sapphire FUE",
    },
    {
      src: "/images/celebrities/shyam-mashalkar.jpg",
      alt: "Shyam Mashalkar — Actor at Ryan Clinic",
      label: "Shyam Mashalkar",
      role: "Actor",
    },
    {
      src: "/images/results/result-7.jpg",
      alt: "Real Ryan Clinic hair transplant patient outcome",
      label: "4,200 Grafts",
      role: "Verified Result",
    },
  ],
};

export const INTRO_CTA_DATA = {
  eyebrow: "Doctor-Led Hair Restoration in Delhi",
  heading: "Expert Hair Transplant in Delhi with",
  headingAccent: "Doctor-Led Treatment Planning",
  body: "Ryan Clinic offers advanced hair transplant in Delhi with doctor-led treatment planning and modern hair restoration techniques, including Sapphire FUE. Each treatment plan is based on your hair-loss pattern, donor-area quality, required graft count and desired hairline. Book a consultation to understand your suitability, expected graft requirement, recovery plan and estimated hair transplant cost in Delhi.",
  primaryCta: {
    label: "Book Free Consultation",
    href: buildWhatsAppUrl(
      "Hi, I want to book a hair transplant consultation in Delhi."
    ),
  },
  secondaryCta: {
    label: "Check Estimated Cost",
    href: "/cost/fue-hair-transplant-cost-in-delhi",
  },
};

export const WHY_CHOOSE_CARDS = {
  heading: "Why Choose Ryan Clinic for Hair Transplant in Delhi?",
  description:
    "Choosing a hair transplant clinic in Delhi involves more than comparing prices. Important factors include the treating doctor's experience, donor-area assessment, hairline planning, graft handling, hygiene standards, technique and follow-up care. Ryan Clinic combines doctor-led treatment, modern hair restoration methods and structured post-procedure support at its Delhi clinic.",
  items: [
    {
      number: "01",
      title: "Turkey's Best Technique",
      description:
        "We bring Turkey's most advanced hair restoration methods to India, delivering precise, natural-looking results that set us apart.",
      image: "/images/clinic/service-1.jpg",
      alt: "Turkey's Best Technique",
    },
    {
      number: "02",
      title: "97% Graft Survival",
      description:
        "Our graft survival rate reaches 97% — nearly double the industry average — ensuring every follicle grows into permanent, healthy hair.",
      image: "/images/clinic/service-2.jpg",
      alt: "97% Graft Survival",
    },
    {
      number: "03",
      title: "Completely Pain-Free",
      description:
        "Using ultra-fine 1mm instruments in a sterile environment, our procedures are comfortable and safe, performed by certified doctors only.",
      image: "/images/clinic/service-3.jpg",
      alt: "Completely Pain-Free",
    },
    {
      number: "04",
      title: "12 Years Strong",
      description:
        "Trusted by thousands of patients across Delhi, Mumbai, and Hyderabad, Ryan Clinic has built its reputation on consistent, lasting results.",
      image: "/images/clinic/service-1.jpg",
      alt: "12 Years Strong",
    },
  ],
  ctaHref: buildWhatsAppUrl(
    "Hi, I visited your website. Please guide me with the best treatment."
  ),
};

export const TECHNIQUES_DATA = {
  eyebrow: "Trusted by 5,000+ Patients",
  heading: "Advanced Hair Transplant",
  headingAccent: "Techniques in Delhi",
  description:
    "Ryan Clinic provides hair restoration solutions based on each patient's pattern of hair loss, donor-area capacity, hairline requirements and expected density. Treatment options may include FUE-based transplantation, Sapphire FUE and specialised hairline restoration. A consultation helps determine which approach is appropriate for the individual case.",
  items: [
    {
      number: "01",
      title: "India's Only Turkey Sapphire FUE Clinic",
      description:
        "The only clinic in India using Turkey's authentic Sapphire FUE with the original Choi Pen. Sharper sapphire blades, less scalp trauma, 97% graft survival — results no other Indian clinic can match.",
    },
    {
      number: "02",
      title: "100% Doctor-Led Surgery — No Technicians",
      description:
        "Every extraction, channel creation, and implantation is performed exclusively by certified doctors — never technicians. This single commitment separates Ryan Clinic from 95% of hair transplant clinics across Delhi, Mumbai, and Hyderabad.",
    },
    {
      number: "03",
      title: "Transparent Pricing & Payment Options",
      description:
        "Hair transplant starts from ₹40,000. Your complete cost is confirmed after free scalp analysis — before you commit to anything. No hidden charges. No surprise bills. Contact our team to discuss available payment options.",
    },
    {
      number: "04",
      title: "97% Graft Survival Rate",
      description:
        "The original Choi Pen minimizes the time grafts spend outside the body during implantation. Combined with our proprietary graft preservation protocol, Ryan Clinic consistently achieves 97% graft survival — far above the Indian industry average of 60–70%.",
    },
    {
      number: "05",
      title: "Completely Pain-Free Procedure",
      description:
        "Ryan Clinic's Sapphire FUE uses micro-instruments of just 0.7–0.9mm under premium local anaesthesia. The procedure is virtually pain-free throughout. Most patients watch movies or nap comfortably during the 6–8 hour surgery. No general anaesthesia. No hospital admission.",
    },
    {
      number: "06",
      title: "Fastest Recovery — Back to Work in 5–7 Days",
      description:
        "Sapphire blades create smaller, more precise recipient channels than traditional steel-blade FUE — resulting in less tissue trauma, less swelling, and significantly faster healing. Most Ryan Clinic patients return to desk work within 5–7 days and see full permanent results at 12–18 months.",
    },
    {
      number: "07",
      title: "Natural-Looking, Undetectable Results",
      description:
        "Every graft is placed with precise control over angle, depth, and direction — mimicking your natural hair growth pattern exactly. The result is hair that grows, waves, and parts the way it always did. After a Ryan Clinic hair transplant in Delhi, Mumbai, or Hyderabad, even your barber won't know.",
    },
    {
      number: "08",
      title: "18-Month Free Follow-Up Support",
      description:
        "Our relationship with you does not end at discharge. Ryan Clinic provides free follow-up consultations for 18 months post-procedure across all branches. Our dedicated WhatsApp support team is available 7 days a week to answer recovery questions and track your hair growth progress.",
    },
    {
      number: "09",
      title: "Trusted by 5,000+ Patients Across India & Abroad",
      description:
        "Ryan Clinic has performed over 10,000 successful hair transplant procedures across Delhi, Mumbai, and Hyderabad. Trusted by Bollywood actors, Instagram influencers, and NRI patients from the UK, Dubai, USA, and Canada — because Turkey-quality results at Indian prices exist only here.",
    },
  ],
};

export const RESULTS_DATA = {
  heading: "Hair Transplant Before & After Results",
  disclaimer:
    "Before-and-after results from real Ryan Clinic patients across Delhi, Mumbai and Hyderabad. Outcomes vary based on donor quality, hair characteristics, graft count and individual healing.",
  galleryHref: "/gallery",
  galleryLabel: "View full gallery",
  whatsappHref: buildWhatsAppUrl(
    "Hi, I want a free hair transplant consultation"
  ),
  whatsappLabel: "Get Results Like These — Free Consult",
  callLabel: "Call +91-9911111247",
  items: [
    { id: 1, src: "/images/results/result-1.jpg", alt: "Hair transplant result 1", featured: true, grafts: "2800 Grafts" },
    { id: 2, src: "/images/results/result-4.jpg", alt: "Hair transplant result 2", featured: false },
    { id: 3, src: "/images/results/result-5.jpg", alt: "Hair transplant result 3", featured: false },
    { id: 4, src: "/images/results/result-6.jpg", alt: "Hair transplant result 4", featured: false },
    { id: 5, src: "/images/results/result-7.jpg", alt: "Hair transplant result 5", featured: true, grafts: "4200 Grafts" },
    { id: 6, src: "/images/results/result-8.jpg", alt: "Hair transplant result 6", featured: false },
    { id: 7, src: "/images/results/result-9.jpg", alt: "Hair transplant result 7", featured: false },
    { id: 8, src: "/images/results/result-10.jpg", alt: "Hair transplant result 8", featured: true, grafts: "3500 Grafts" },
    { id: 9, src: "/images/results/result-11.jpg", alt: "Hair transplant result 9", featured: true, grafts: "3200 Grafts" },
    { id: 10, src: "/images/results/result-12.jpg", alt: "Hair transplant result 10", featured: false },
    { id: 11, src: "/images/results/result-13.jpg", alt: "Hair transplant result 11", featured: false },
    { id: 12, src: "/images/results/result-14.jpg", alt: "Hair transplant result 12", featured: false },
    { id: 13, src: "/images/results/result-15.jpg", alt: "Hair transplant result 13", featured: false },
    { id: 14, src: "/images/results/result-16.jpg", alt: "Hair transplant result 14", featured: false },
    { id: 15, src: "/images/results/result-17.jpg", alt: "Hair transplant result 15", featured: false },
    { id: 16, src: "/images/results/result-2.jpg", alt: "Hair transplant result 16", featured: false },
    { id: 17, src: "/images/results/result-3.jpg", alt: "Hair transplant result 17", featured: false },
  ],
};

export const WHY_PATIENTS_CHOOSE = {
  eyebrow: "Why Choose Ryan Clinic",
  headingPrefix: "Why Patients Choose",
  headingAccent: "Ryan Clinic for Hair Transplant",
  headingSuffix: "in Delhi",
  description:
    "When comparing hair transplant clinics in Delhi, patients should consider the medical team, treatment planning, graft handling, hairline design, hygiene, pricing transparency and aftercare. Ryan Clinic focuses on doctor-led treatment planning, personalised graft assessment and structured follow-up support.",
  image: "/images/clinic/team-gallery.jpg",
  imageAlt: "Ryan Clinic Hair Transplant Delhi",
  imageTitle: "Trusted By 5,000+ Patients",
  imageCaption: "Delhi Hair Transplant Specialists",
  stats: [
    { num: "5,000+", label: "Patients Treated" },
    { num: "97%", label: "Graft Survival Rate" },
    { num: "₹40,000", label: "Starting Price" },
    { num: "18 Months", label: "Follow-Up Support" },
  ],
  items: [
    {
      number: "01",
      title: "100% Doctor-Led Surgery — Never Technicians",
      body: "This is the most important thing to verify at any Delhi clinic. At Ryan Clinic, every surgical step — extraction, channel creation, and implantation — is performed by a certified hair transplant doctor in Delhi. We never hand any part of your surgery to a technician. Technician-led surgery is a leading cause of poor survival and unnatural hairlines across India — and it's exactly what we refuse to do.",
    },
    {
      number: "02",
      title: "97% Graft Survival Rate",
      body: "Using the original Choi Pen and a careful graft-preservation protocol, our grafts spend minimal time outside the body. The result is a graft survival rate of 97% — well above the Indian industry average of roughly 60–70%. Higher graft survival means denser, fuller, and more natural-looking hair.",
    },
    {
      number: "03",
      title: "Sterile, Surgical-Grade Operating Theatre",
      body: "Every procedure is performed in a sterile operating theatre with single-use, surgical-grade instruments while following recognised safety standards. Patient safety, hygiene, and precision remain at the heart of every procedure we perform.",
    },
    {
      number: "04",
      title: "Transparent Pricing & Payment Options",
      body: "Your complete cost — based on your exact graft count after a free scalp analysis — is confirmed before you commit. No hidden charges. Hair transplant procedures start from ₹40,000. Contact our team to discuss available payment options.",
    },
    {
      number: "05",
      title: "18-Month Follow-Up Support",
      body: "Ryan Clinic provides free follow-up consultations for 18 months after your procedure. Our WhatsApp support team is available 7 days a week to answer your questions, monitor progress, and help ensure the best possible outcome from your hair transplant.",
    },
    {
      number: "06",
      title: "Fastest Recovery — Back to Work in 5–7 Days",
      body: "Ryan Clinic's Sapphire FUE technique creates smaller, more precise recipient channels than traditional steel-blade FUE. This means significantly less tissue trauma, less swelling, and faster scalp healing. Most patients return to desk work within 5–7 days. Strenuous activity resumes at 3 weeks. Full, permanent results are visible at 12–18 months post-procedure.",
    },
    {
      number: "07",
      title: "Lifetime Follow-Up Support",
      body: "Our relationship with you does not end at discharge. Ryan Clinic provides free follow-up consultations for 18 months post-procedure across all our branches. Our dedicated WhatsApp support team is available 7 days a week to answer every recovery question, track your growth progress, and ensure your results are everything you expected.",
    },
    {
      number: "08",
      title: "Trusted by Celebrities, Influencers & NRI Patients",
      body: "Ryan Clinic has been trusted by Bollywood actors, Instagram influencers, and public figures for their personal hair restoration journeys. Patients from the UK, Dubai, USA, Canada, and Australia choose Ryan Clinic because Turkey-quality Sapphire FUE results at Indian prices is an opportunity available nowhere else. Over 10,000 successful procedures across India speak for themselves.",
    },
    {
      number: "09",
      title: "Sterile OT Standards & NABH-Compliant Facility",
      body: "Every hair transplant at Ryan Clinic is performed in a fully sterile, NABH-compliant operation theatre. All instruments are single-use and surgical-grade. Our clinical protocols meet international OT hygiene standards — the same standards applied in Turkey's leading hair transplant centres. Your safety is not a checkbox at Ryan Clinic. It is the foundation everything else is built on.",
    },
  ],
  ctaHref: buildWhatsAppUrl("Hi, I want a free scalp analysis in Delhi"),
  ctaLabel: "Book Your Free Scalp Analysis",
  ctaNote:
    "Free scalp analysis · Personalized graft count · Transparent pricing · No obligation.",
};

export const DOCTORS_DATA = {
  eyebrow: "Our Specialists",
  headingPrefix: "Hair Transplant Doctors",
  headingAccent: "and Specialists",
  headingSuffix: "in Delhi",
  description:
    "A hair transplant should begin with a clinical assessment of the scalp, donor area, hair-loss pattern and treatment suitability. Ryan Clinic's Delhi team provides consultation, treatment planning and follow-up for hair restoration procedures. Patients can review doctor profiles, qualifications and areas of focus before booking a consultation.",
  leadDoctor: {
    name: "Dr. Pranendra Singh",
    role: "Medical Director & Chief Hair Transplant Surgeon",
    qualification: "MDS – Oral & Maxillofacial Surgery",
    experience: "15+ Years Surgical Experience",
    surgeries: "5,000+ Procedures",
    image: "/images/clinic/dr-pranendra-singh.jpg",
    profileHref: "/doctors/hair-transplant-doctor-in-delhi",
  },
  clinicalImages: [
    {
      src: "/images/clinic/turkey-1.jpeg",
      alt: "Ryan Clinic Turkey Specialist",
      title: "Turkey's Original Technique — Now in India",
      subtitle: "Exclusively at Ryan Clinic",
    },
    {
      src: "/images/clinic/turkey-2.jpeg",
      alt: "Ryan Clinic Procedure",
    },
  ],
  highlights: [
    "Original Turkey Choi Pen — exclusively in India",
    "Certified doctors perform every surgical step",
    "97% graft survival rate, far above industry average",
    "Serving Delhi, Mumbai & Hyderabad since 2012",
  ],
  stats: [
    { num: "12+", label: "Years of Excellence" },
    { num: "10K+", label: "Successful Procedures" },
    { num: "97%", label: "Graft Survival Rate" },
    { num: "4.7★", label: "Google Rating" },
  ],
  profileCtaLabel: "Meet Our Hair Transplant Doctor in Delhi",
  profileCtaHref: "/doctors/hair-transplant-doctor-in-delhi",
  consultCtaLabel: "Book Consultation",
  consultCtaHref: buildWhatsAppUrl(
    "Hi, I want to consult with a hair transplant doctor in Delhi."
  ),
  note: "Free scalp analysis · Graft count · Full cost breakdown — zero obligation.",
};

export const PROCEDURE_DATA = {
  overviewEyebrow: "Understanding Hair Restoration",
  overviewHeading: "What Is a Hair Transplant?",
  overviewBody:
    "A hair transplant is a procedure in which hair follicles are moved from a donor area, usually the back or sides of the scalp, to areas affected by thinning or pattern hair loss. FUE-based techniques extract follicular units individually and place them into planned recipient areas. The number of grafts and treatment design depend on the patient's hair-loss pattern, donor density and desired coverage.",
  overviewBadge: "Individual Follicular Unit Extraction (FUE) & Sapphire Precision",
  procedureEyebrow: "Clinical Step-by-Step",
  procedureHeading: "Hair Transplant Procedure at Ryan Clinic",
  procedureIntro:
    "The exact process, session length and recovery guidance vary according to the technique and individual treatment plan.",
  steps: [
    { step: "01", title: "Consultation & Scalp Assessment" },
    { step: "02", title: "Donor-Area & Graft Evaluation" },
    { step: "03", title: "Hairline & Recipient-Area Planning" },
    { step: "04", title: "Individual Graft Extraction" },
    { step: "05", title: "Channel Creation & Implantation" },
    { step: "06", title: "Post-Procedure Care & Follow-Up" },
  ],
  surgeryGuideLabel: "Learn About Hair Transplant Surgery in Delhi",
  surgeryGuideHref: "/surgery/hair-transplant-surgery-in-delhi",
};

export const JOURNEY_AND_COST_DATA = {
  journey: {
    eyebrow: "Ryan Clinic",
    heading: "Start Your Hair Transplant Journey",
    headingAccent: "Today — Free Consult",
    body: "Turkey's exclusive Sapphire FUE, 5,000+ patients, 4.7★ Google rating. Get your free scalp analysis, exact graft count & cost breakdown — zero obligation.",
    stats: [
      { num: "12+", label: "Years" },
      { num: "4.7★", label: "Rating" },
    ],
    whatsappHref: buildWhatsAppUrl(
      "Hi, I want a free hair transplant consultation"
    ),
    featuredResult: {
      badge: "Our Specialist",
      title: "Real Patient Result",
      meta: "3,200 grafts · Sapphire FUE · 14 months · Delhi",
      image: "/images/results/result-11.jpg",
    },
    resultsEyebrow: "Why Ryan Clinic?",
    resultsHeading: "Hair Transplant Before and After Results",
    resultsBody:
      "View hair transplant before-and-after cases from Ryan Clinic to understand how hairline design, graft count and coverage can differ between patients. Results vary based on donor quality, hair characteristics, degree of hair loss, treatment plan and healing. Individual results cannot be guaranteed.",
    bullets: [
      "Natural Hairline Design",
      "Doctor-Led Implantation",
      "Minimal Scalp Trauma",
      "Structured Follow-Up",
    ],
    resultsCtaLabel: "View Hair Transplant Results →",
    resultsCtaHref: "/gallery",
  },
  cost: {
    eyebrow: "Pricing & Graft Estimation",
    heading: "Hair Transplant Cost in Delhi",
    body: "Hair transplant cost in Delhi depends on factors such as the number of grafts required, the extent of hair loss, donor-area quality, the technique used and the complexity of the procedure. Ryan Clinic provides an individual graft and treatment assessment before confirming the final price. For detailed pricing, graft-based estimates and factors that affect cost, visit our Hair Transplant Cost in Delhi guide.",
    ctaLabel: "Check Hair Transplant Cost in Delhi",
    ctaHref: "/cost/fue-hair-transplant-cost-in-delhi",
  },
};

export const TESTIMONIALS_DATA = {
  eyebrow: "Patient Stories",
  heading: "Hair Transplant Celebrity Results &",
  headingAccent: "Reviews",
  description:
    "Explore celebrity experiences and documented treatment results from Ryan Clinic. Reviews can help prospective patients understand the consultation, procedure, recovery and follow-up experience, while before-and-after cases show how outcomes can vary from person to person.",
  celebrities: [
    { name: "Instagram Influencer", image: "/images/celebrities/influencer-1.jpg" },
    { name: "Dil Se Paneer — Instagram Influencer", image: "/images/celebrities/dil-se-paneer.jpg" },
    { name: "Deepak Sharma — Jailor", image: "/images/celebrities/deepak-sharma.jpg" },
    { name: "Puneet — Instagram Influencer", image: "/images/celebrities/puneet.jpg" },
    { name: "Joginder — Instagram Influencer", image: "/images/celebrities/joginder.jpg" },
    { name: "Shyam Mashalkar — Actor", image: "/images/celebrities/shyam-mashalkar.jpg" },
    { name: "Mahesh Thakur — Actor", image: "/images/celebrities/mahesh-thakur.jpg" },
  ],
  googleSummary: {
    rating: "4.7",
    reviewCountText: "Based on 500+ Google Reviews",
    patients: "5K+",
    satisfaction: "98%",
  },
  googleReviews: [
    {
      name: "Rahul Sharma",
      initials: "RS",
      rating: 5,
      date: "2 weeks ago",
      review:
        "Absolutely amazing experience! The Turkey hair transplant results exceeded all my expectations. The team at Ryan Clinic is highly professional and made me feel comfortable throughout the process.",
    },
    {
      name: "Amit Verma",
      initials: "AV",
      rating: 5,
      date: "1 month ago",
      review:
        "Best decision of my life. 8 months post-op and my hair looks completely natural. Nobody can tell I had a transplant. Ryan Clinic's Turkey package was seamless from start to finish.",
    },
    {
      name: "Vikram Singh",
      initials: "VS",
      rating: 5,
      date: "3 weeks ago",
      review:
        "I was skeptical at first but the before/after photos on the website convinced me. Now I'm one of those success stories! Excellent doctors, great facilities, and wonderful aftercare.",
    },
    {
      name: "Suresh Patel",
      initials: "SP",
      rating: 5,
      date: "2 months ago",
      review:
        "Ryan Clinic handled everything — flights, hotel, hospital. The Sapphire FUE technique gave me a completely natural hairline. Worth every rupee. Highly recommend!",
    },
    {
      name: "Manish Gupta",
      initials: "MG",
      rating: 5,
      date: "6 weeks ago",
      review:
        "From consultation to aftercare, the experience was flawless. The doctors in Turkey are world-class. My confidence is completely restored. Thank you Ryan Clinic!",
    },
    {
      name: "Deepak Joshi",
      initials: "DJ",
      rating: 5,
      date: "1 month ago",
      review:
        "I've been recommending Ryan Clinic to all my friends. The results at 10 months are incredible. Natural density, great hairline design. The team is always available for follow-up queries.",
    },
  ],
  ctaHref: buildWhatsAppUrl(
    "Hi, I visited your website. I want a free consultation."
  ),
};

export const DELHI_CLINIC_DATA = {
  eyebrow: "Pitampura Centre",
  heading: "Our Hair Transplant Clinic in Delhi",
  description:
    "Ryan Clinic's Delhi centre is located in Pitampura, New Delhi. Patients can book a consultation for scalp assessment, graft estimation, treatment planning and cost guidance.",
  centreName: "Ryan Clinic Delhi — Pitampura",
  address: "CD - 163, Block CD, Dakshini Pitampura, Pitampura, Delhi, 110034",
  phone: "099111 11247",
  hours: "9 am – 11 pm",
  mapsHref:
    "https://maps.google.com/?q=Ryan+Clinic+CD+163+Block+CD+Dakshini+Pitampura+Delhi+110034",
  mapEmbedSrc:
    "https://maps.google.com/maps?q=Ryan+Clinic+CD+163+Block+CD+Dakshini+Pitampura+Delhi+110034&t=&z=15&ie=UTF8&iwloc=&output=embed",
  visitWhatsappHref: buildWhatsAppUrl(
    "Hi, I want to visit Ryan Clinic in Pitampura, Delhi."
  ),
};

export const ARTICLES_DATA = {
  eyebrow: "Hair Transplant Insights",
  heading: "Latest",
  headingAccent: "Articles",
  description:
    "Expert advice on hair restoration, Sapphire FUE, aftercare and everything you need to know before your procedure.",
  viewAllHref: "/blog",
  items: [
    {
      title:
        "How Many Hair Grafts Do You Really Need? Why Online Estimates Often Differ",
      date: "Nov 6, 2026",
      href: "/blog/how-many-hair-grafts-do-you-need",
      image:
        "https://res.cloudinary.com/dq1tzl5ir/image/upload/v1793960006/admin-uploads/afcgrzrbbrbvzm1xcklf.png",
    },
    {
      title:
        "How Many Grafts Are Needed for Hairline Restoration? A Complete Guide to Hair Density & Coverage",
      date: "Nov 4, 2026",
      href: "/blog/how-many-grafts-needed-for-hairline-restoration",
      image:
        "https://res.cloudinary.com/dq1tzl5ir/image/upload/v1793789844/admin-uploads/fjh1ilo2b50rj9y0zoax.png",
    },
    {
      title:
        "Pre-Hair Transplant Medical Tests: What You Should Know Before Surgery",
      date: "Nov 2, 2026",
      href: "/blog/medical-tests-before-hair-transplant-surgery",
      image:
        "https://res.cloudinary.com/dq1tzl5ir/image/upload/v1793613126/admin-uploads/xkf7ypkva5pgn6txzfds.png",
    },
    {
      title:
        "Doctor-Led vs Technician-Led Hair Transplant: Why It Decides Your Result",
      date: "Sep 18, 2026",
      href: "/blog/doctor-led-vs-technician-hair-transplant",
      image:
        "https://res.cloudinary.com/dq1tzl5ir/image/upload/v1789712638/doctor-led-vs-technician-hair-transplant_hpilw8.webp",
    },
    {
      title: "Hair Transplant for Curly & Coarse Indian Hair: What Changes",
      date: "Sep 18, 2026",
      href: "/blog/curly-coarse-hair-transplant-india",
      image:
        "https://res.cloudinary.com/dq1tzl5ir/image/upload/v1789710893/curly-coarse-hair-transplant-india_lhmn1q.avif",
    },
    {
      title: "Pre-Surgery Blood Tests Required Before a Hair Transplant",
      date: "Sep 18, 2026",
      href: "/blog/hair-transplant-blood-tests-india",
      image:
        "https://res.cloudinary.com/dq1tzl5ir/image/upload/v1789709500/hair-transplant-blood-tests-india_fnqugh.jpg",
    },
  ],
};

export const FAQS_DATA = {
  eyebrow: "Got Questions?",
  headingPrefix: "Hair Transplant in",
  headingAccent: "Delhi – FAQs",
  description:
    "Everything you need to know about hair transplant at Ryan Clinic — costs, procedure, recovery and results. Still have a question? Our doctors answer within 24 hours.",
  stats: [
    { num: "97%", label: "Graft Survival Rate" },
    { num: "4.7★", label: "Google Rating" },
    { num: "5K+", label: "Happy Patients" },
    { num: "0%", label: "EMI Available" },
  ],
  askDoctorHref: buildWhatsAppUrl(
    "Hi, I have a question about hair transplant at Ryan Clinic."
  ),
  chatDoctorHref: buildWhatsAppUrl(
    "Hi, I have a question about hair transplant."
  ),
  items: [
    {
      number: "01",
      q: "What is the cost of a hair transplant in Delhi?",
      a: "The cost of a hair transplant in Delhi varies according to the number of grafts required, the extent of hair loss, donor-area quality, technique and treatment complexity. A scalp and graft assessment is the best way to obtain an individual estimate. For detailed pricing, see the Hair Transplant Cost in Delhi page.",
    },
    {
      number: "02",
      q: "How many grafts do I need for a hair transplant?",
      a: "The required graft count depends on the size of the thinning or bald area, donor density, hair characteristics, hairline design and desired coverage. A doctor can estimate the graft requirement after examining the scalp and donor area.",
    },
    {
      number: "03",
      q: "What is Sapphire FUE hair transplant?",
      a: "Sapphire FUE is an FUE-based hair transplant approach in which sapphire blades are used to create recipient channels for transplanted follicular units. Suitability depends on the individual treatment plan and should be assessed by a qualified clinician.",
    },
    {
      number: "04",
      q: "Is a hair transplant permanent?",
      a: "Transplanted follicles are generally selected from donor areas that are more resistant to pattern hair loss. Long-term growth can be durable, but individual outcomes vary and existing non-transplanted hair may continue to thin over time.",
    },
    {
      number: "05",
      q: "Is a hair transplant painful?",
      a: "Hair transplant procedures are usually performed under local anaesthesia. Patients may experience pressure, mild discomfort or temporary soreness, and individual experiences vary. Your doctor can explain pain control and aftercare before treatment.",
    },
    {
      number: "06",
      q: "How long does a hair transplant procedure take?",
      a: "Procedure time depends on the number of grafts, technique and complexity of the case. Larger sessions generally take longer. The clinic should provide an estimated session duration after graft planning.",
    },
    {
      number: "07",
      q: "How long is the recovery after a hair transplant?",
      a: "Early redness, swelling, scabbing or tenderness can occur after a hair transplant. Many patients resume routine non-strenuous activities within several days, but recovery varies. Follow the treating doctor's aftercare instructions for washing, exercise, sun exposure and medication.",
    },
    {
      number: "08",
      q: "When will I see hair transplant results?",
      a: "Transplanted hair commonly goes through shedding and regrowth phases. Visible growth develops gradually over several months, while maturation can continue for a year or longer. Timelines vary between patients.",
    },
    {
      number: "09",
      q: "How do I choose a hair transplant clinic in Delhi?",
      a: "Compare the treating doctor's qualifications and role in the procedure, donor assessment, hairline planning, hygiene standards, technique, transparent pricing, documented results and follow-up care. Ask who performs each surgical step before booking.",
    },
    {
      number: "10",
      q: "Can women get a hair transplant?",
      a: "Some women with suitable donor hair and specific patterns of hair loss may be candidates for hair transplantation. Because female hair loss has multiple possible causes, clinical assessment is important before deciding on surgery.",
    },
    {
      number: "11",
      q: "What is the difference between FUE and Sapphire FUE?",
      a: "FUE describes the individual extraction of follicular units from the donor area. Sapphire FUE commonly refers to using sapphire blades during recipient-channel creation. The appropriate technique depends on the treatment plan and the clinician's assessment.",
    },
    {
      number: "12",
      q: "Where is Ryan Clinic located in Delhi?",
      a: "Ryan Clinic's Delhi centre is located at CD - 163, Block CD, Dakshini Pitampura, Pitampura, New Delhi - 110034. Phone: 099111 11247. Opening hours: 9 am – 11 pm, 7 days a week.",
    },
  ],
};

export const FOOTER_DATA = {
  ratingSummary: "4.7 Google Rating · Based on 1,000+ Reviews",
  aboutText:
    "Ryan Clinic is India's premier hair transplant centre, exclusively specialising in Turkey Sapphire FUE — the same technique that made Turkey the world's hair transplant capital. Certified doctors, 97% graft survival, and transparent pricing across Delhi, Mumbai, Hyderabad, Gurgaon, Noida and major cities of India.",
  stats: [
    { num: "97%", label: "Graft Survival" },
    { num: "5K+", label: "Patients" },
    { num: "12+", label: "Years" },
    { num: "4.7★", label: "Google Rating" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Doctors", href: "/doctors" },
    { label: "Surgeon Pages", href: "/surgeon" },
    { label: "Surgery Guides", href: "/surgery" },
    { label: "Cost & Pricing", href: "/cost" },
    { label: "Our Gallery", href: "/gallery" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  featuredBranches: [
    { label: "Delhi", href: "/hair-transplant-in-delhi" },
    { label: "Mumbai", href: "/hair-transplant-in-mumbai" },
    { label: "Hyderabad", href: "/hair-transplant-in-hyderabad" },
    { label: "Noida", href: "/hair-transplant-in-noida" },
    { label: "Gurgaon", href: "/hair-transplant-in-gurgaon" },
  ],
  addresses: [
    {
      city: "Delhi",
      address:
        "CD 163, Block CD, Dakshini Pitampura, Pitampura, New Delhi – 110034",
      phone: "+91-9911111247",
    },
    {
      city: "Mumbai",
      address:
        "MHADA 4 Bungalow, 168, Phase D, SV Patel Nagar, Andheri West, Mumbai – 400053",
      phone: "+91-9911111247",
    },
    {
      city: "Hyderabad",
      address:
        "2nd Floor, 8-2, 316/A/6/A, Road No. 14, Above SBI Bank, Banjara Hills, Hyderabad – 500034",
      phone: "+91-9911111247",
    },
  ],
  disclaimer:
    "This page is for general information and does not replace a personal medical consultation. Results vary between individuals. Please consult a qualified hair transplant surgeon to assess your suitability.",
  copyright: "© 2025 Ryan Clinic — All Rights Reserved.",
  tagline: "India's only Turkey Sapphire FUE Hair Transplant Clinic",
};

export const JSON_LD_SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.clinicryan.com/#organization",
    name: "Ryan Clinic",
    legalName: "Ryan Clinic",
    url: "https://www.clinicryan.com",
    logo: {
      "@type": "ImageObject",
      url: "https://www.clinicryan.com/uploads/logo-2.png",
      width: 512,
      height: 512,
    },
    description:
      "Doctor-led Sapphire FUE & Turkish Technique Hair Restoration Clinic with centers across Delhi, Mumbai & Hyderabad. Transparent pricing & verified medical expertise.",
    foundingDate: "2012",
    telephone: "+91-9911111247",
    email: "clinicryanofficial@gmail.com",
    sameAs: [
      "https://www.youtube.com/@RyanTranplant",
      "https://www.instagram.com/ryan_clinic",
      "https://www.facebook.com/RyanClinic3210",
    ],
  },
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": "https://www.clinicryan.com/#medicalclinic",
        name: "Ryan Clinic",
        url: "https://www.clinicryan.com/",
        description:
          "Ryan Clinic is a hair transplant clinic in Delhi offering hair restoration treatments including FUE hair transplant, hairline restoration, beard transplant, female hair transplant and PRP treatment.",
        medicalSpecialty: "Dermatology",
        areaServed: { "@type": "City", name: "Delhi" },
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.clinicryan.com/#localbusiness",
        name: "Ryan Clinic",
        url: "https://www.clinicryan.com/",
        telephone: "+919911111247",
        openingHours: "Mo-Su 09:00-23:00",
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: "CD - 163, Block CD, Dakshini Pitampura",
          addressLocality: "Pitampura",
          addressRegion: "Delhi",
          postalCode: "110034",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "28.7037",
          longitude: "77.1376",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.7",
          reviewCount: "1000",
          bestRating: "5",
          worstRating: "1",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.clinicryan.com/#faq",
        mainEntity: FAQS_DATA.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  },
];
