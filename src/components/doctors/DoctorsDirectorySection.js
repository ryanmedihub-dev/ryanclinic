"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, UserCheck } from "lucide-react";
import { DOCTOR_FILTER_CITIES } from "@/data/doctorsData";
import { openConsultationPopup } from "@/lib/whatsappConsultation";

export default function DoctorsDirectorySection({ approvedDoctors = [] }) {
  const [selectedCity, setSelectedCity] = useState("All Cities");

  const visibleDoctors =
    selectedCity === "All Cities"
      ? approvedDoctors
      : approvedDoctors.filter((doc) => doc.cities.includes(selectedCity));

  return (
    <div id="medical-team" className="mt-10">
      {/* Accessible City Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter medical team by city"
        className="flex flex-wrap gap-2"
      >
        {DOCTOR_FILTER_CITIES.map((city) => {
          const isSelected = selectedCity === city;
          return (
            <button
              key={city}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCity(city)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                isSelected
                  ? "bg-[#E30A17] text-white"
                  : "border border-[#EAEAEA] bg-white text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
              }`}
            >
              {city}
            </button>
          );
        })}
      </div>

      {/* Approval-Gated Directory Grid or Honest Empty State */}
      {visibleDoctors.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleDoctors.map((doc) => (
            <article
              key={doc.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#EAEAEA] bg-white shadow-xs"
            >
              {doc.portraitSrc && (
                <div className="relative aspect-[4/3] w-full bg-[#FFF8F5]">
                  <Image
                    src={doc.portraitSrc}
                    alt={`${doc.fullName}, ${doc.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-[#171717]">
                  {doc.fullName}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#E30A17]">
                  {doc.role}
                </p>
                <p className="mt-2 text-sm text-[#525252]">
                  {doc.qualifications}
                </p>
                {doc.specialization && (
                  <p className="mt-1 text-xs font-medium text-[#686868]">
                    {doc.specialization}
                  </p>
                )}
                <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#686868]">
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[#E30A17]" />
                  {doc.cities.join(" · ")}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#EAEAEA] pt-4">
                  <Link
                    href={`/doctors/${doc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#171717] transition-colors hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    View Profile
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openConsultationPopup()}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#E30A17] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5] p-8 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E30A17]/10 text-[#E30A17]">
              <ShieldCheck aria-hidden="true" className="h-6 w-6" />
            </div>
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-bold text-[#171717]">
                Medical Team Directory Update in Progress
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#525252]">
                Our national clinician directory is currently being updated with
                verified qualifications, council registration details, and
                confirmed clinic schedules
                {selectedCity !== "All Cities" ? ` for ${selectedCity}` : ""}.
                To confirm the treating clinician and appointment availability
                for your preferred city, please contact our team directly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openConsultationPopup()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                >
                  <UserCheck aria-hidden="true" className="h-4 w-4" />
                  Request a Consultation
                </button>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  Confirm Clinician Availability
                </Link>
                <Link
                  href="/fue-hair-transplant"
                  className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                >
                  Explore Treatment Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
