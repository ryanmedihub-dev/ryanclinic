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
