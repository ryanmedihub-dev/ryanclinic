// Educational Hair Restoration Journey data for https://www.ryanclinic.com/hair-restoration-journey
// Independent national website: ryanclinic.com

import { NATIONAL_SITE } from "@/data/nationalHomeData";

export const JOURNEY_SEO = {
  title: "Hair Restoration Journey in India | 6-Stage Guide | Ryan Clinic",
  description:
    "Explore the educational six-stage hair restoration journey at Ryan Clinic in India, from initial hairline planning and preparation to follow-up and recovery.",
  canonicalUrl: "https://www.ryanclinic.com/hair-restoration-journey",
  locale: NATIONAL_SITE.locale,
  language: NATIONAL_SITE.language,
  siteName: NATIONAL_SITE.brandName,
  ogImagePath: NATIONAL_SITE.seo.ogImagePath,
  ogImageAlt: "Ryan Clinic educational hair restoration journey",
};

export const JOURNEY_CONTENT = {
  eyebrow: "Educational Patient Guide",
  h1: "The Hair Restoration Journey",
  intro:
    "Understanding what typically happens before, during, and after a hair transplant helps you ask informed questions at consultation. Every treatment plan, technique, and sequence depends on your individual clinical assessment.",
  clinicalNote:
    "Note: Not every patient requires surgery, and the exact steps depend on diagnosis, donor hair capacity, medical history, and clinician judgement.",
  stages: [
    {
      id: "assessment-hairline-planning",
      number: "01",
      shortLabel: "Assessment & Planning",
      title: "Initial Hair-Loss Assessment & Hairline Planning",
      summary:
        "Hair restoration begins with a medical evaluation of your scalp, pattern of thinning, donor hair availability, and personal goals—not a fixed package.",
      details:
        "During consultation, your treating clinician reviews medical history, assesses donor density, and discusses whether surgical restoration, medical management, or delaying treatment is most appropriate. If surgery is considered, an age-appropriate hairline is planned around facial proportions and potential future thinning.",
      discussPoints: [
        "Cause and stability of your hair loss",
        "Safe donor area capacity and long-term conservation",
        "Realistic coverage expectations and written cost estimate",
      ],
      illustrationCaption:
        "Educational illustration: hairline proportion mapping & donor zone evaluation.",
      phaseTag: "Consultation & Diagnosis",
      stageImage: "/images/clinic/service-3.jpg",
      stageImageAlt:
        "Illustrative clinic atmosphere for hair-loss assessment and hairline planning",
    },
    {
      id: "procedure-preparation",
      number: "02",
      shortLabel: "Procedure Preparation",
      title: "Procedure Preparation",
      summary:
        "Before any surgical step begins, the clinical team confirms informed consent, reviews pre-procedure instructions, and prepares the scalp under sterile protocols.",
      details:
        "Preparation typically includes reviewing your agreed hairline markings, trimming the relevant scalp areas where required by the chosen technique, cleansing the skin, and administering local anaesthesia to keep the scalp comfortable while you remain awake.",
      discussPoints: [
        "Who performs each step of your procedure",
        "Local anaesthesia plan and comfort measures",
        "Informed consent, hygiene protocols, and day-of-surgery guidance",
      ],
      illustrationCaption:
        "Educational illustration: sterile preparation & local anaesthesia planning.",
      phaseTag: "Clinical Readiness",
      stageImage: "/images/clinic/turkey-1.jpeg",
      stageImageAlt:
        "Illustrative sterile clinical preparation environment at Ryan Clinic",
    },
    {
      id: "follicular-extraction",
      number: "03",
      shortLabel: "Follicular Extraction",
      title: "Follicular Extraction",
      summary:
        "In Follicular Unit Extraction (FUE), individual follicular units are harvested carefully from the donor zone with attention to spacing and donor preservation.",
      details:
        "Rather than removing a linear strip, FUE uses micro-punches to extract follicular units one by one. Careful distribution across the safe donor area helps preserve natural donor appearance, though tiny dot scars can still occur and donor supply remains finite.",
      discussPoints: [
        "Estimated graft range suited to your donor area",
        "How extracted follicles are handled and kept hydrated",
        "Expected donor-area healing and visible scarring possibilities",
      ],
      illustrationCaption:
        "Educational illustration: spaced follicular unit harvesting from the donor zone.",
      phaseTag: "Donor Preservation",
      stageImage: "/images/clinic/service-1.jpg",
      stageImageAlt:
        "Illustrative clinical setting for follicular unit extraction planning",
    },
    {
      id: "graft-implantation",
      number: "04",
      shortLabel: "Graft Implantation",
      title: "Graft Implantation",
      summary:
        "Recipient sites are prepared and follicular units are placed with attention to angle, depth, and natural hair growth direction.",
      details:
        "Depending on the clinical plan—such as FUE or Sapphire FUE—recipient channels are created to guide the angle and density of placement. Single-hair grafts are typically used along the leading hairline edge to support a softer transition, while multi-hair units add coverage behind it.",
      discussPoints: [
        "Difference between FUE and Sapphire FUE channel preparation",
        "Natural growth angle, direction, and density distribution",
        "Immediate post-procedure dressing and same-day discharge care",
      ],
      illustrationCaption:
        "Educational illustration: directional recipient channel placement.",
      phaseTag: "Precision Placement",
      stageImage: "/images/clinic/service-2.jpg",
      stageImageAlt:
        "Illustrative clinical setting for directional recipient channel planning",
    },
    {
      id: "recovery-followup-adjunctive",
      number: "05",
      shortLabel: "Recovery & Follow-Up",
      title: "Recovery, Follow-Up & Adjunctive Care",
      summary:
        "Healing unfolds gradually over days and weeks. Written aftercare instructions and scheduled clinical check-ins help monitor your scalp recovery.",
      details:
        "Temporary redness, swelling, and small crusts around graft sites are common early on, followed by a normal shedding phase of transplanted shafts before new growth begins. Adjunctive options such as PRP therapy may be discussed only where clinically applicable—PRP is optional and is neither mandatory nor automatically included for every patient.",
      discussPoints: [
        "Washing, sleeping position, and activity restrictions",
        "Scheduled follow-up checkpoints and how to reach the clinical team",
        "Whether any optional medical or PRP support is clinically relevant for you",
      ],
      illustrationCaption:
        "Educational illustration: structured post-procedure aftercare & follow-up milestones.",
      phaseTag: "Guided Aftercare",
      stageImage: "/images/clinic/turkey-2.jpeg",
      stageImageAlt:
        "Illustrative clinical setting for post-procedure recovery and follow-up guidance",
    },
    {
      id: "longer-term-outcome",
      number: "06",
      shortLabel: "Longer-Term Outcome",
      title: "Longer-Term Outcome",
      summary:
        "Hair growth after transplantation is a gradual biological process. Outcomes vary by individual healing, donor characteristics, and ongoing hair-loss progression.",
      details:
        "Early growth typically emerges slowly over several months and continues to mature in texture and coverage over a longer period. Because untreated native hair can continue to thin over time and not every graft survives, realistic expectations and long-term planning remain essential.",
      discussPoints: [
        "Illustrative growth phases versus individual variation",
        "Ongoing monitoring of non-transplanted native hair",
        "Reviewing documented clinical case records during consultation",
      ],
      illustrationCaption:
        "Educational illustration: illustrative gradual growth progression (not a clinical photograph or guaranteed timeline).",
      phaseTag: "Gradual Maturation",
      stageImage: "/images/clinic/team-gallery.jpg",
      stageImageAlt:
        "Ryan Clinic clinical team representing long-term follow-up and patient care",
    },
  ],
  recoveryMilestones: [
    {
      id: "days-1-14",
      interval: "Weeks 1–2",
      phaseLabel: "Initial Healing",
      progressPct: 14,
      headline: "Protecting freshly placed grafts & early scalp recovery",
      description:
        "Mild swelling, redness, tenderness, and small crusts around graft sites may occur during the early healing window. Written washing, sleeping position, and scalp protection instructions from your treating clinician guide this phase.",
      clinicalGuidance:
        "Follow your clinic’s exact washing timetable and avoid rubbing, scratching, or strenuous strain until cleared.",
    },
    {
      id: "weeks-2-8",
      interval: "Weeks 2–8",
      phaseLabel: "Normal Shedding",
      progressPct: 30,
      headline: "Expected shedding of transplanted hair shafts",
      description:
        "Transplanted hair shafts commonly shed in the weeks following surgery while follicles rest beneath the scalp surface. Temporary shedding of nearby native hair can also occur in some patients.",
      clinicalGuidance:
        "Shedding is a well-recognised biological phase—not immediate proof of graft failure—though unexpected pain, fever, or spreading redness always warrants prompt clinical review.",
    },
    {
      id: "months-3-6",
      interval: "Months 3–6",
      phaseLabel: "Early Regrowth",
      progressPct: 58,
      headline: "Initial fine hair emergence begins gradually",
      description:
        "Around month three to four and onward, early new growth may begin to appear. Initial hairs often emerge finer or lighter before gradually thickening, and growth rates differ noticeably from person to person.",
      clinicalGuidance:
        "Attend scheduled clinic follow-ups to monitor scalp health and discuss whether ongoing medical maintenance for native hair is appropriate.",
    },
    {
      id: "months-6-12",
      interval: "Months 6–12",
      phaseLabel: "Developing Coverage",
      progressPct: 84,
      headline: "Progressive improvement in coverage & hair calibre",
      description:
        "Over the second half of the year, surviving transplanted follicles typically continue thickening and blending with surrounding native hair. Frontal and crown regions can mature at different paces.",
      clinicalGuidance:
        "Compare progress using consistent lighting and angles at clinical review rather than day-to-day mirror checks.",
    },
    {
      id: "months-12-18",
      interval: "Months 12–18",
      phaseLabel: "Continued Maturation",
      progressPct: 100,
      headline: "Longer-term texture refinement & ongoing planning",
      description:
        "Some results continue maturing in texture and visual fullness up to 12–18 months, particularly in the crown. Because untreated native hair may continue thinning over time, long-term management remains individual.",
      clinicalGuidance:
        "Timelines are illustrative only; individual healing, graft survival, donor characteristics, and ongoing hair-loss progression vary.",
    },
  ],
  recoveryDisclaimer:
    "Educational & illustrative timeline only: Recovery intervals and growth milestones vary significantly between individuals and do not constitute a guarantee of growth speed, density, or clinical outcome.",
  modelAttribution:
    "Synthetic educational 3D patient head adapted from the 3D Head Scan by Lee Perry-Smith (Infinite-Realities), licensed under Creative Commons Attribution 3.0 Unported (CC BY 3.0, https://creativecommons.org/licenses/by/3.0/). Modified with procedural scalp hair states, hairline mapping, and medical education overlays. Does not depict a real patient or imply endorsement.",
  chapters: [
    {
      id: "chapter-01-initial-hair-loss",
      number: "01",
      shortLabel: "Assessment",
      eyebrow: "Chapter 01 · Clinical Assessment",
      displayStat: null,
      headline: "Every restoration journey begins with an assessment.",
      summary:
        "A receding frontal hairline, temple thinning, and permanent occipital donor hair form the starting point for an individual clinical evaluation—never a one-size-fits-all graft package.",
      details:
        "During consultation, your clinician evaluates the cause and stability of hair loss, measures safe donor capacity around the sides and back of the scalp, and determines whether surgery or medical care is appropriate.",
      layout: "left",
      badge: "Synthetic 3D Educational Model · Baseline Pattern",
      hotspotLabel: "Frontal recession & intact rear donor reserve",
    },
    {
      id: "chapter-02-hairline-design",
      number: "02",
      shortLabel: "Hairline Design",
      eyebrow: "Chapter 02 · Personalised Mapping",
      displayStat: null,
      headline: "An age-appropriate hairline mapped to your anatomy.",
      summary:
        "No single hairline suits every patient. Proposed frontal contours are planned around facial proportions, natural hair direction, donor reserve, and potential future thinning.",
      details:
        "The projected planning line illustrates how clinicians balance temple symmetry and conservative frontal height before any surgical step is confirmed.",
      layout: "right",
      badge: "Educational Mapping Overlay · Individual Design Varies",
      hotspotLabel: "Forehead-contoured recipient zone design",
    },
    {
      id: "chapter-03-follicular-extraction",
      number: "03",
      shortLabel: "FUE Extraction",
      eyebrow: "Chapter 03 · Follicular Harvesting",
      displayStat: null,
      headline: "Individual follicular units harvested from the donor zone.",
      summary:
        "In Follicular Unit Extraction (FUE), an FUE harvesting micro-punch selectively removes individual follicular units across the safe rear donor zone while preserving surrounding hair.",
      details:
        "Extraction is distinct from implantation. Careful spacing helps protect donor appearance, though tiny extraction marks can remain and donor hair supply is finite.",
      layout: "right",
      badge: "Conceptual 3D FUE Harvesting & Magnified Follicle",
      hotspotLabel: "Safe occipital donor area & 3-hair follicular unit",
    },
    {
      id: "chapter-04-choi-implantation",
      number: "04",
      shortLabel: "Implantation",
      eyebrow: "Chapter 04 · Graft Placement",
      displayStat: null,
      headline: "Directional placement along the planned hairline.",
      summary:
        "Implanter-based placement (such as a Choi implanter pen) or prepared recipient channels guide graft angle, depth, and natural hair direction across the recipient area.",
      details:
        "Placement technique depends on clinical suitability and surgeon planning—no single instrument guarantees superior growth or survival. Confirm available techniques at your Ryan Clinic consultation.",
      layout: "left",
      badge: "Conceptual 3D Choi Implanter Illustration",
      hotspotLabel: "Controlled angle & directional graft placement",
    },
    {
      id: "chapter-05-first-prp",
      number: "05",
      shortLabel: "PRP Session 01",
      eyebrow: "Chapter 05 · Optional Follow-Up Adjunct",
      displayStat: "PRP 01",
      headline: "Early post-procedure review & optional PRP support.",
      summary:
        "Written aftercare and clinical check-ins guide early scalp healing. Where clinically appropriate, a treating doctor may discuss optional Platelet-Rich Plasma (PRP) as an adjunct.",
      details:
        "PRP is strictly optional—not mandatory or included for every patient—and does not produce instant hair growth. Illustrative scenario only.",
      layout: "left",
      badge: "Optional Clinician-Prescribed Adjunct · Illustrative",
      hotspotLabel: "Educational golden-amber plasma visualization",
    },
    {
      id: "chapter-06-second-prp",
      number: "06",
      shortLabel: "PRP Session 02",
      eyebrow: "Chapter 06 · Early Recovery & Shedding",
      displayStat: "PRP 02",
      headline: "Normal early shedding & scalp recovery assessment.",
      summary:
        "During early follow-up weeks, transplanted hair shafts commonly shed while follicles rest beneath the scalp. Recovery patterns and optional session timing vary by individual.",
      details:
        "Clinicians review scalp healing and reassure patients through variable shedding phases. No specific density increase is guaranteed after follow-up sessions.",
      layout: "right",
      badge: "Illustrative Early Recovery · Shedding Varies",
      hotspotLabel: "Resting follicles & progressive scalp healing",
    },
    {
      id: "chapter-07-third-prp",
      number: "07",
      shortLabel: "PRP Session 03",
      eyebrow: "Chapter 07 · Emerging Early Growth",
      displayStat: "PRP 03",
      headline: "Follow-up monitoring as fine early growth begins.",
      summary:
        "Across subsequent months, fine initial hairs may begin emerging gradually while the clinician reviews healing and ongoing care for native hair.",
      details:
        "This illustrative three-session follow-up sequence represents one possible clinician-guided scenario, not a fixed clinic schedule or guaranteed regrowth timeline.",
      layout: "right",
      badge: "Illustrative Follow-Up Scenario · Not a Fixed Protocol",
      hotspotLabel: "Initial fine hair emergence along recipient zone",
    },
    {
      id: "chapter-08-six-months",
      number: "08",
      shortLabel: "06 Months",
      eyebrow: "Chapter 08 · Mid-Term Illustrative Progress",
      displayStat: "06 MONTHS",
      headline: "Illustrative developing hairline & early coverage.",
      summary:
        "Around six months, surviving transplanted follicles often show noticeable length and developing frontal framing, though calibre and density continue evolving.",
      details:
        "Shown on the same synthetic 3D patient model to illustrate one possible biological progression—not a verified clinical result or guaranteed six-month density.",
      layout: "right",
      badge: "Illustrative Possible Progression · Outcomes Vary",
      hotspotLabel: "Developing frontal length & coverage",
    },
    {
      id: "chapter-09-one-year",
      number: "09",
      shortLabel: "01 Year",
      eyebrow: "Chapter 09 · Longer-Term Illustrative Follow-Up",
      displayStat: "01 YEAR",
      headline: "Maturing natural-looking illustrative restoration.",
      summary:
        "Over twelve months and beyond, surviving grafts continue maturing in texture and blend. Untreated native hair may still thin over time, making long-term clinical planning essential.",
      details:
        "Individual healing, donor supply, and graft survival vary for every patient. Book a personal consultation at Ryan Clinic to discuss your actual diagnosis and written plan.",
      layout: "left",
      badge: "Synthetic 3D Educational Illustration · Not a Guaranteed Result",
      hotspotLabel: "Illustrative mature coverage on the same patient model",
    },
  ],
  disclaimer:
    "Medical & illustrative disclaimer: All diagrams and stage summaries on this page are educational illustrations and do not represent actual patient photographs, clinical evidence, or guaranteed outcomes. Hair transplantation is a surgical procedure with risks and variable results. Individual suitability, technique, and follow-up plans are determined only after personal medical assessment.",
};

export const JOURNEY_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.ryanclinic.com/hair-restoration-journey#webpage",
      url: "https://www.ryanclinic.com/hair-restoration-journey",
      name: JOURNEY_SEO.title,
      description: JOURNEY_SEO.description,
      inLanguage: "en-IN",
      isPartOf: { "@id": "https://www.ryanclinic.com/#website" },
      publisher: { "@id": "https://www.ryanclinic.com/#organization" },
      breadcrumb: {
        "@id": "https://www.ryanclinic.com/hair-restoration-journey#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.ryanclinic.com/hair-restoration-journey#breadcrumb",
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
          name: "Hair Restoration Journey",
          item: "https://www.ryanclinic.com/hair-restoration-journey",
        },
      ],
    },
  ],
};
