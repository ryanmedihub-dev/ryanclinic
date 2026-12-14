"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { DELHI_CLINIC_DATA, SITE_CONTACT } from "@/data/homeData";

export default function DelhiClinicMap() {
  const [mapFailed, setMapFailed] = useState(false);

  return (
    <section
      id="delhi-clinic"
      aria-labelledby="delhi-clinic-heading"
      className="scroll-mt-24 border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-24"
    >
      <div className="rc-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
              {DELHI_CLINIC_DATA.eyebrow}
            </span>

            <h2
              id="delhi-clinic-heading"
              className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl"
            >
              {DELHI_CLINIC_DATA.heading}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#686868] sm:text-base">
              {DELHI_CLINIC_DATA.description}
            </p>

            <dl className="mt-6 space-y-4 rounded-2xl border border-[#EAEAEA] bg-white p-5">
              <div className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#E30A17]"
                />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#686868]">
                    Address
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#171717]">
                    {DELHI_CLINIC_DATA.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#E30A17]"
                />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#686868]">
                    Phone Number
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={SITE_CONTACT.phoneHref}
                      className="text-sm font-bold text-[#171717] hover:text-[#E30A17] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                    >
                      {SITE_CONTACT.phoneDisplay} ({DELHI_CLINIC_DATA.phone})
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#E30A17]"
                />
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#686868]">
                    Opening Hours
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#171717]">
                    {DELHI_CLINIC_DATA.hours} (7 days a week)
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
              >
                Book Clinic Visit
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-[#E30A17]" />
                Call Clinic Now
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEA] px-5 py-4">
                <div>
                  <h3 className="font-display text-base font-bold text-[#171717]">
                    {DELHI_CLINIC_DATA.centreName}
                  </h3>
                  <p className="text-xs text-[#686868]">
                    {DELHI_CLINIC_DATA.address}
                  </p>
                </div>
                <a
                  href={DELHI_CLINIC_DATA.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  Get Directions
                  <ExternalLink
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#E30A17]"
                  />
                </a>
              </div>

              <div className="relative h-[320px] w-full bg-[#FFF8F5] sm:h-[380px]">
                {!mapFailed ? (
                  <iframe
                    title="Ryan Clinic Delhi — Pitampura Location Map"
                    src={DELHI_CLINIC_DATA.mapEmbedSrc}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onError={() => setMapFailed(true)}
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                    <p className="text-sm font-bold text-[#171717]">
                      Unable to load embedded map.
                    </p>
                    <p className="mt-1 text-xs text-[#686868]">
                      {DELHI_CLINIC_DATA.address} · {SITE_CONTACT.phoneDisplay}
                    </p>
                    <a
                      href={DELHI_CLINIC_DATA.mapsHref}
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
