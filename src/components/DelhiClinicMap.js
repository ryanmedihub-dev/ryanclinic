"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { ACTIVE_BRANCHES, SITE_CONTACT } from "@/data/siteConfig";
import { DELHI_CLINIC_DATA } from "@/data/homeData";
import { openConsultationPopup } from "@/lib/whatsappConsultation";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";

function getBranchMapData(branch) {
  const isDelhi = branch.name.toLowerCase() === "delhi";
  if (isDelhi) {
    return {
      centreName: DELHI_CLINIC_DATA.centreName,
      mapsHref: DELHI_CLINIC_DATA.mapsHref,
      mapEmbedSrc: DELHI_CLINIC_DATA.mapEmbedSrc,
      hours: `${DELHI_CLINIC_DATA.hours} (7 days a week)`,
    };
  }

  const query = encodeURIComponent(`Ryan Clinic ${branch.address}`);
  return {
    centreName: `Ryan Clinic — ${branch.name}`,
    mapsHref: `https://maps.google.com/?q=${query}`,
    mapEmbedSrc: `https://maps.google.com/maps?q=${query}&t=&z=14&ie=UTF8&iwloc=&output=embed`,
    hours: null,
  };
}

export default function DelhiClinicMap() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedEmbeds, setFailedEmbeds] = useState({});

  const activeBranch = ACTIVE_BRANCHES[selectedIndex] || ACTIVE_BRANCHES[0];
  const mapData = getBranchMapData(activeBranch);
  const isMapFailed = Boolean(failedEmbeds[activeBranch.name]);

  return (
    <section
      id="delhi-clinic"
      aria-labelledby="clinic-locations-heading"
      className="scroll-mt-24 border-b border-[#EAEAEA] bg-[#FAF6F4] py-14 md:py-20 lg:py-24"
    >
      <div className="rc-container">
        {/* Section Header */}
        <div className="max-w-2xl">
          <Eyebrow>Ryan Clinic Locations</Eyebrow>
          <h2
            id="clinic-locations-heading"
            className="mt-2.5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]"
          >
            Find Your Nearest Ryan Clinic
          </h2>
          <RedLine delay={0.1} className="mt-4 w-14" />
          <p className="mt-4 text-sm leading-relaxed text-[#525252] sm:text-base">
            Select a Ryan Clinic branch across India to view its clinic address,
            interactive map, and directions for an in-person consultation.
          </p>
        </div>

        {/* Two-Column Selector + Map Layout */}
        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left Column: Compact Branch Selector */}
          <div className="lg:col-span-5">
            {/* Mobile Horizontal Branch Pills (< 1024px) */}
            <div
              role="tablist"
              aria-label="Select Ryan Clinic city branch"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:hidden"
            >
              {ACTIVE_BRANCHES.map((branch, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={branch.name}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(idx)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                      isSelected
                        ? "bg-[#E30A17] text-white shadow-sm"
                        : "border border-[#EAEAEA] bg-white text-[#171717] hover:border-[#E30A17]/40"
                    }`}
                  >
                    {branch.name}
                  </button>
                );
              })}
            </div>

            {/* Mobile Active Branch Summary Card (< 1024px) */}
            <div className="mt-3 rounded-2xl border border-[#EAEAEA] bg-white p-5 lg:hidden">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                    Selected Centre
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#171717]">
                    {mapData.centreName}
                  </h3>
                </div>
                <Link
                  href={activeBranch.href}
                  className="shrink-0 text-xs font-bold text-[#E30A17] hover:underline"
                >
                  Branch page →
                </Link>
              </div>
              <p className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-[#525252]">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E30A17]"
                />
                <span>{activeBranch.address}</span>
              </p>
              {mapData.hours && (
                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-[#686868]">
                  <Clock
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-[#E30A17]"
                  />
                  <span>{mapData.hours}</span>
                </p>
              )}
            </div>

            {/* Desktop Compact Scrollable Branch List (>= 1024px) */}
            <div
              role="tablist"
              aria-label="Ryan Clinic branches"
              className="hidden max-h-[480px] space-y-2 overflow-y-auto pr-1 lg:block"
            >
              {ACTIVE_BRANCHES.map((branch, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={branch.name}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(idx)}
                    className={`group relative w-full overflow-hidden rounded-xl border px-4 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                      isSelected
                        ? "border-[#E30A17]/40 bg-white shadow-[0_12px_30px_-22px_rgba(23,23,23,0.28)]"
                        : "border-[#EAEAEA] bg-white/70 hover:border-[#171717]/20 hover:bg-white"
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1 bg-[#E30A17]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-2 pl-1">
                      <span className="font-display text-sm font-extrabold text-[#171717]">
                        Ryan Clinic — {branch.name}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                          isSelected ? "text-[#E30A17]" : "text-[#686868]"
                        }`}
                      >
                        {isSelected ? "Selected" : "View map"}
                      </span>
                    </div>
                    <p className="mt-1 pl-1 text-xs leading-relaxed text-[#525252]">
                      {branch.address}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Shared Verified Contact & Action Row */}
            <div className="mt-4 rounded-xl border border-[#EAEAEA] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#171717] transition-colors hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  <Phone
                    aria-hidden="true"
                    className="h-4 w-4 text-[#E30A17]"
                  />
                  <span>{SITE_CONTACT.phoneDisplay}</span>
                </a>
                <Link
                  href={activeBranch.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#E30A17] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  <span>Explore {activeBranch.name} clinic</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => openConsultationPopup()}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#E30A17] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 sm:text-sm"
                >
                  <span>Book Clinic Visit</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
                <a
                  href={mapData.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#171717]/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] sm:text-sm"
                >
                  <Navigation
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#E30A17]"
                  />
                  <span>Get Directions</span>
                </a>
              </div>

              <p className="mt-3 border-t border-[#EAEAEA] pt-3 text-[11px] leading-relaxed text-[#686868]">
                <strong className="font-semibold text-[#171717]">
                  Teleconsultation available:
                </strong>{" "}
                Visiting from another city or overseas? Arrange a remote
                consultation via{" "}
                <Link
                  href="/contact-us"
                  className="font-semibold text-[#E30A17] hover:underline"
                >
                  Contact Us
                </Link>{" "}
                before planning travel.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Map Panel */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_20px_50px_-36px_rgba(23,23,23,0.18)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEA] px-5 py-4">
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-[#171717]">
                    {mapData.centreName}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#525252]">
                    {activeBranch.address}
                  </p>
                </div>
                <a
                  href={mapData.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FAF6F4] px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  <span>Get Directions</span>
                  <ExternalLink
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#E30A17]"
                  />
                </a>
              </div>

              <div className="relative aspect-[16/11] w-full bg-[#FAF6F4] sm:aspect-[16/10] lg:min-h-[430px] lg:flex-1 lg:aspect-auto">
                {!isMapFailed ? (
                  <iframe
                    key={activeBranch.name}
                    title={`${mapData.centreName} Location Map`}
                    src={mapData.mapEmbedSrc}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onError={() =>
                      setFailedEmbeds((prev) => ({
                        ...prev,
                        [activeBranch.name]: true,
                      }))
                    }
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <p className="text-sm font-bold text-[#171717]">
                      Unable to load embedded map.
                    </p>
                    <p className="mt-1 max-w-md text-xs text-[#686868]">
                      {activeBranch.address} · {SITE_CONTACT.phoneDisplay}
                    </p>
                    <a
                      href={mapData.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#E30A17] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B90812]"
                    >
                      Open in Google Maps
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
