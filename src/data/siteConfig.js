/**
 * Centralized site configuration for ryanclinic.com.
 * Single source of truth for site metadata, shared navigation, active branches,
 * contact re-exports, and public sitemap entries.
 */

import {
  ARTICLES_DATA,
  BRANCHES,
  SITE_CONTACT,
  buildWhatsAppUrl,
} from "@/data/homeData";

export { SITE_CONTACT, buildWhatsAppUrl };

export const SITE_BASE_URL = "https://www.ryanclinic.com";

export const SITE_META = {
  brandName: "Ryan Clinic",
  domain: "www.ryanclinic.com",
  baseUrl: SITE_BASE_URL,
  locale: "en_IN",
  language: "en-IN",
  defaultOgImage: {
    url: "/images/clinic/og-hair-transplant.jpg",
    width: 1417,
    height: 2200,
    type: "image/jpeg",
    alt: "Ryan Clinic hair restoration consultation",
  },
};

// Active national clinic branches (Delhi, Mumbai, Hyderabad, Gurgaon, Noida)
export const ACTIVE_BRANCHES = BRANCHES.slice(0, 5);

export const SERVICE_MEGA_MENU_CATEGORIES = [
  {
    id: "hair-transplant",
    title: "Hair Transplant Procedures",
    items: [
      {
        label: "FUE Hair Transplant",
        href: "/fue-hair-transplant",
        description:
          "Individual follicular unit extraction planned around donor preservation and natural direction.",
        tone: "blush",
      },
      {
        label: "Sapphire FUE Hair Transplant",
        href: "/sapphire-fue-hair-transplant",
        description:
          "Precision recipient-channel preparation using sapphire blades tailored to your pattern.",
        tone: "slate",
      },
      {
        label: "Male Hair Transplant",
        href: "/male-hair-transplant",
        description:
          "Personalised surgical planning for frontal hairline recession and crown thinning.",
        tone: "slate",
      },
      {
        label: "Female Hair Transplant",
        href: "/female-hair-transplant",
        description:
          "Carefully evaluated restoration options for selected female hair-loss patterns.",
        tone: "blush",
      },
    ],
  },
  {
    id: "planning-and-care",
    title: "Consultation & Restoration Planning",
    items: [
      {
        label: "Hair Restoration Journey",
        href: "/hair-restoration-journey",
        description:
          "Six-stage overview from scalp assessment and written planning through recovery follow-up.",
        tone: "blush",
      },
      {
        label: "Hair Transplant Cost in India",
        href: "/hair-transplant-cost",
        description:
          "Illustrative graft ranges, pricing factors, and transparent written consultation estimates.",
        tone: "slate",
      },
      {
        label: "Patient Results & Outcomes",
        href: "/hair-transplant-results",
        description:
          "How to evaluate clinical outcomes, recovery milestones, and Ryan Clinic patient portraits.",
        tone: "slate",
      },
    ],
  },
];

export const HEADER_SERVICE_ITEMS = SERVICE_MEGA_MENU_CATEGORIES.flatMap(
  (category) => category.items
);

export const HEADER_BRANCH_ITEMS = [
  ...ACTIVE_BRANCHES.map(({ name, address, href }, idx) => ({
    label: `Ryan Clinic — ${name}`,
    href,
    description: address,
    tone: [0, 3, 4].includes(idx) ? "blush" : "slate",
  })),
  {
    label: "Confirm Clinic Availability",
    href: "/contact-us",
    description:
      "Check appointment timings, branch locations, or remote teleconsultation.",
    tone: "slate",
  },
];

export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Cost & Pricing", href: "/hair-transplant-cost" },
  { label: "Our Gallery", href: "/gallery" },
  { label: "Patient Results", href: "/hair-transplant-results" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];

export const FOOTER_SERVICE_ITEMS = [
  { label: "FUE Hair Transplant", href: "/fue-hair-transplant" },
  { label: "Sapphire FUE", href: "/sapphire-fue-hair-transplant" },
  { label: "Male Hair Transplant", href: "/male-hair-transplant" },
  { label: "Female Hair Transplant", href: "/female-hair-transplant" },
  { label: "Hair Restoration Journey", href: "/hair-restoration-journey" },
];

// Confirmed public routes for src/app/sitemap.js (preserves exact existing URLs & priorities)
export const SITEMAP_ROUTES = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/fue-hair-transplant", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/sapphire-fue-hair-transplant",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  { path: "/male-hair-transplant", changeFrequency: "monthly", priority: 0.9 },
  { path: "/female-hair-transplant", changeFrequency: "monthly", priority: 0.9 },
  { path: "/doctors", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/hair-transplant-results",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  { path: "/gallery", changeFrequency: "monthly", priority: 0.8 },
  { path: "/hair-transplant-cost", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/hair-restoration-journey",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/about-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact-us", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  ...ARTICLES_DATA.items.map((article) => ({
    path: article.href.replace(/\/+$/, ""),
    changeFrequency: "monthly",
    priority: 0.7,
  })),
  ...ACTIVE_BRANCHES.map((branch) => ({
    path: branch.href,
    changeFrequency: "monthly",
    priority: 0.9,
  })),
];
