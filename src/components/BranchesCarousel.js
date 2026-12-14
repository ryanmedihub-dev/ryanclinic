"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Phone,
  ArrowRight,
} from "lucide-react";
import { BRANCHES, SITE_CONTACT, buildWhatsAppUrl } from "@/data/homeData";

export default function BranchesCarousel() {
  const trackRef = useRef(null);

  function scrollByCard(direction) {
    if (!trackRef.current) return;
    const distance = Math.min(trackRef.current.clientWidth * 0.85, 340);
    trackRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="locations-india"
      aria-labelledby="branches-heading"
      className="relative overflow-hidden bg-[#1A1A1A] py-16 text-white md:py-24 border-y-4 border-[#E30A17]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4A937]">
              Pan-India Presence
            </span>

            <h2
              id="branches-heading"
              className="mt-2.5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            >
              Ryan Clinic{" "}
              <span className="text-[#E30A17]">Locations</span> Across India
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              Ryan Clinic leads India&apos;s hair transplant space with branches
              equipped for advanced Turkey Sapphire FUE. Skilled doctors, modern
              OT infrastructure and per-graft transparent pricing — available
              across India.
            </p>
            <p className="mt-2 text-sm text-white/60">
              The best hair restoration clinic is closer than you think.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 border-y border-white/15 py-5">
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  {BRANCHES.length}
                </p>
                <p className="text-xs text-white/65">Cities</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  5K+
                </p>
                <p className="text-xs text-white/65">Patients</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-white">
                  97%
                </p>
                <p className="text-xs text-white/65">Graft Survival</p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(
                  "Hi, I visited your website. Please guide me with the best treatment."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B90812]"
              >
                Visit a Branch Near You
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Phone className="h-4 w-4 text-[#E30A17]" />
                Call Now
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wider text-white/60">
                Browse all {BRANCHES.length} cities
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Scroll branches left"
                  onClick={() => scrollByCard(-1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#E30A17] hover:bg-[#E30A17]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll branches right"
                  onClick={() => scrollByCard(1)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#E30A17] hover:bg-[#E30A17]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              tabIndex={0}
              aria-label="Ryan Clinic Pan-India Branches"
              className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] rounded-2xl"
            >
              {BRANCHES.map((branch) => (
                <Link
                  key={branch.name}
                  href={branch.href}
                  className="group relative w-[240px] sm:w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/15 bg-[#242424] aspect-[4/4.4] transition-transform duration-300 hover:-translate-y-1"
                >
                  <Image
                    src={branch.image}
                    alt={`Ryan Clinic ${branch.name} Branch`}
                    fill
                    sizes="260px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                    <div className="min-w-0">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4A937]">
                        Ryan Clinic
                      </span>
                      <h3 className="text-lg font-bold text-white">
                        {branch.name}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E30A17] text-white transition-transform group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
