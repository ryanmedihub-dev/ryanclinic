"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { SITE_CONTACT } from "@/data/siteConfig";
import { Reveal, Eyebrow, RedLine } from "@/components/motion/Reveal";
import FaqAccordion from "@/components/shared/FaqAccordion";

const QUICK_TOPIC_LINKS = [
  { label: "Cost & Estimates", href: "/hair-transplant-cost" },
  { label: "FUE & Sapphire FUE", href: "/fue-hair-transplant" },
  { label: "6-Stage Journey", href: "/hair-restoration-journey" },
  { label: "Our Doctors", href: "/doctors" },
];

/**
 * Shared sticky 2-column FAQ section matching the Homepage FAQ design
 * (NationalFaqsAndNextStep.js), preserving each page's own approved FAQ groups
 * and verbatim questions/answers in SSR HTML.
 */
export default function CityFaqAccordion({
  eyebrow = "Patient Questions",
  groups = [],
  citySlug = "clinic",
}) {
  const pathname = usePathname();
  const safeGroups = Array.isArray(groups) ? groups : [];
  const primaryHeading =
    safeGroups[0]?.h2 || "Frequently Asked Questions";
  const quickTopicLinks = QUICK_TOPIC_LINKS.map((topic) =>
    topic.href === "/fue-hair-transplant" &&
    (pathname === "/fue-hair-transplant" || citySlug === "fue-hair-transplant")
      ? { label: "Sapphire FUE Guide", href: "/sapphire-fue-hair-transplant" }
      : topic
  );

  return (
    <section
      id="faqs"
      aria-labelledby={`${citySlug}-faqs-heading`}
      className="scroll-mt-24 border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24"
    >
      <div className="rc-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Left Column: Compact Heading + Clinical Help Card + Quick Topic Links */}
          <Reveal className="lg:sticky lg:top-24 lg:col-span-5">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2
              id={`${citySlug}-faqs-heading`}
              className="mt-2.5 font-display text-2xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-3xl lg:text-[36px]"
            >
              {primaryHeading}
            </h2>
            <RedLine delay={0.15} className="mt-4 w-14" />
            <p className="mt-3 text-sm leading-relaxed text-[#686868]">
              Clear, transparent answers covering cost, suitability, pain
              management, scarring, recovery timelines, and booking.
            </p>

            {/* Compact Editorial Consultation Support Card — Matches Homepage FAQ */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_14px_36px_-26px_rgba(23,23,23,0.16)]">
              <div
                aria-hidden="true"
                className="h-1 w-full bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17]"
              />
              <div className="p-5">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#FAF6F4]">
                    <Image
                      src="/images/clinic/service-3.jpg"
                      alt="Ryan Clinic clinician discussing hair restoration questions"
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                      Personalised Guidance
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-extrabold leading-snug text-[#171717]">
                      Still have a specific question?
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#525252]">
                  Discuss your hair-loss pattern, donor capacity, technique
                  options, and a written cost estimate directly with our
                  clinical team.
                </p>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <Link
                    href="/contact-us"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E30A17] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={SITE_CONTACT.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#171717]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    <Phone
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[#E30A17]"
                    />
                    <span>Call Us</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Helpful Topic Links */}
            <div className="mt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#686868]">
                Explore Related Guides
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {quickTopicLinks.map((topic) => (
                  <Link
                    key={topic.href}
                    href={topic.href}
                    className="inline-flex items-center gap-1 rounded-full border border-[#EAEAEA] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    <span>{topic.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3 w-3 text-[#E30A17]"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Shared Accessible Editorial FAQ Accordion */}
          <div className="space-y-8 lg:col-span-7">
            {safeGroups.map((group, gIdx) => (
              <div key={group.h2 || gIdx}>
                {gIdx > 0 && group.h2 && (
                  <h2 className="mb-4 font-display text-xl font-extrabold text-[#171717] sm:text-2xl">
                    {group.h2}
                  </h2>
                )}
                <FaqAccordion
                  variant="editorial"
                  items={group.items || []}
                  idPrefix={`${citySlug}-${gIdx}`}
                  defaultOpenIndex={gIdx === 0 ? 0 : -1}
                  containerClassName="border-[#171717]/20"
                  buttonClassName="px-6 py-5"
                  answerClassName="px-6 pb-6 text-sm leading-relaxed text-[#686868] sm:text-base"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
