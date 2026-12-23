"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { DOCTOR_PROFILES, DOCTOR_FIELD_LABELS } from "@/data/doctorProfiles";
import { getHomepageDoctorProfiles } from "@/data/doctorsData";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Compact, Editorial Scroll-Driven Doctor Showcase.
 * Shared across the Homepage (/) and Doctors page (/doctors).
 *
 * Desktop (>= 1024px, motion allowed): Short, bounded GSAP ScrollTrigger pin
 * progresses smoothly through profiles 01 -> 03 while direct number/arrow
 * controls remain immediately clickable and synchronized.
 * Mobile / Tablet / Reduced Motion: Normal-flow interactive profile switcher.
 */
export default function DoctorShowcase({
  heading,
  body,
  ctaLabel,
  ctaHref,
  eyebrow = "Clinical Accountability",
  profiles = getHomepageDoctorProfiles(DOCTOR_PROFILES),
  showHeader = true,
  sectionBg = "bg-[#FAF6F4]",
}) {
  const [active, setActive] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const triggerRef = useRef(null);

  const total = profiles.length;
  const current = profiles[active] || profiles[0];

  useGSAP(
    () => {
      if (total <= 1 || !pinRef.current) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const st = ScrollTrigger.create({
            trigger: pinRef.current,
            start: "top 80px",
            end: () => `+=${Math.round((total - 1) * 460)}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                total - 1,
                Math.floor(self.progress * total)
              );
              setActive((prev) => (prev === nextIdx ? prev : nextIdx));
            },
          });

          triggerRef.current = st;

          return () => {
            triggerRef.current = null;
            st.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [total] }
  );

  if (!current) return null;

  function selectProfile(targetIdx) {
    const safeIdx = ((targetIdx % total) + total) % total;
    setActive(safeIdx);

    // Keep desktop scroll position synchronized when user clicks a tab/arrow
    const st = triggerRef.current;
    if (st && st.isActive && total > 1) {
      const targetProgress = (safeIdx + 0.15) / total;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({
        top: targetY,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby={showHeader ? "doctors-india-heading" : undefined}
      aria-label={!showHeader ? "Featured clinical team profiles" : undefined}
      className={`border-b border-[#EAEAEA] ${sectionBg}`}
    >
      <div
        ref={pinRef}
        className="py-10 md:py-12 lg:flex lg:min-h-[calc(100svh-80px)] lg:items-center lg:py-10"
      >
        <div className="rc-container w-full">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Column: Heading, Active Profile Details & Navigation */}
            <div className="lg:col-span-6">
              {showHeader && (
                <div>
                  <Eyebrow>{eyebrow}</Eyebrow>
                  <h2
                    id="doctors-india-heading"
                    className="mt-2 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl lg:text-[36px]"
                  >
                    {heading}
                  </h2>
                  <RedLine delay={0.1} className="mt-2.5 w-14" />
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#525252]">
                    {body}
                  </p>
                </div>
              )}

              {/* Compact Profile Selector + Progress Rail */}
              {total > 1 && (
                <div className={showHeader ? "mt-4" : ""}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Select clinician profile"
                      className="flex items-center gap-2"
                    >
                      {profiles.map((profile, idx) => {
                        const isSelected = idx === active;
                        return (
                          <button
                            key={profile.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => selectProfile(idx)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 ${
                              isSelected
                                ? "bg-[#E30A17] text-white"
                                : "border border-[#EAEAEA] bg-white text-[#525252] hover:border-[#171717]/30 hover:text-[#171717]"
                            }`}
                          >
                            0{idx + 1}
                          </button>
                        );
                      })}
                      <span className="ml-2 font-display text-xs font-bold tracking-[0.18em] text-[#686868]">
                        {String(active + 1).padStart(2, "0")} /{" "}
                        {String(total).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous clinician profile"
                        onClick={() => selectProfile(active - 1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                      >
                        <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next clinician profile"
                        onClick={() => selectProfile(active + 1)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                      >
                        <ChevronRight aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Slim single progress track */}
                  <div
                    aria-hidden="true"
                    className="relative mt-3.5 h-[2px] w-full overflow-hidden rounded-full bg-[#EAEAEA]"
                  >
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-[#E30A17] transition-[width] duration-500 ease-out"
                      style={{ width: `${((active + 1) / total) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Active Profile Details — elevated editorial card with fixed min-height */}
              <div className="mt-4 min-h-[200px] overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_18px_44px_-30px_rgba(23,23,23,0.16)]">
                <div className="p-4 sm:p-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.24,
                        ease: EASE,
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-extrabold text-[#171717] sm:text-xl">
                          {current.name}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E30A17]/20 bg-[#FFF8F5] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#B90812]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                          />
                          {current.isPlaceholder
                            ? "Details verified at consultation"
                            : "Verified clinician profile"}
                        </span>
                      </div>

                      <dl className="mt-3 divide-y divide-[#F0ECEA] border-t border-[#F0ECEA]">
                        {DOCTOR_FIELD_LABELS.filter(([key]) =>
                          Boolean(current[key])
                        ).map(([key, label]) => (
                          <div
                            key={key}
                            className="grid grid-cols-1 gap-0.5 py-2 sm:grid-cols-[150px_1fr] sm:gap-4"
                          >
                            <dt className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#686868]">
                              {label}
                            </dt>
                            <dd className="text-sm leading-snug text-[#171717]">
                              {current[key]}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {current.profileUrl && !current.isPlaceholder && (
                        <div className="mt-2.5">
                          <Link
                            href={current.profileUrl}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E30A17] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                          >
                            <span>View Clinician Profile</span>
                            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {ctaLabel && ctaHref && (
                <div className="mt-4">
                  <Link
                    href={ctaHref}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(227,10,23,0.6)] transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171717] focus-visible:ring-offset-2"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              )}
            </div>

            {/* Right Column: Balanced Editorial Clinical Portrait */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4] shadow-[0_24px_56px_-36px_rgba(23,23,23,0.22)]">
                <div className="relative aspect-[4/3.4] w-full overflow-hidden lg:aspect-[5/4.1] lg:max-h-[min(420px,52svh)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0.3, scale: 1.02 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.34,
                        ease: EASE,
                      }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={current.portrait}
                        alt={current.portraitAlt || current.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Clean light editorial caption footer — never obscures portrait faces */}
                <div className="flex items-center justify-between gap-4 border-t border-[#EAEAEA] bg-white px-5 py-3.5">
                  <p className="font-display text-sm font-bold text-[#171717]">
                    {current.name}
                  </p>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                    Profile {String(active + 1).padStart(2, "0")} of{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
