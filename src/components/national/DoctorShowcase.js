"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { DOCTOR_PROFILES, DOCTOR_FIELD_LABELS } from "@/data/doctorProfiles";
import { Eyebrow } from "@/components/motion/Reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Portrait({ profile }) {
  return (
    <Image
      src={profile.portrait}
      alt={profile.portraitAlt || profile.name}
      fill
      sizes="(max-width: 1024px) 100vw, 46vw"
      className="object-cover object-top"
    />
  );
}

function ProfileDetails({ profile, index, total }) {
  return (
    <div>
      <div className="doc-stagger flex flex-wrap items-center gap-3">
        <span className="font-display text-sm font-extrabold tracking-wider text-[#E30A17]">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <span className="rounded-full bg-[#FFF8F5] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#686868] ring-1 ring-[#EAEAEA]">
          Verified at consultation
        </span>
      </div>
      <h3 className="doc-stagger mt-4 font-display text-2xl font-extrabold leading-tight text-[#171717] sm:text-3xl lg:text-[32px]">
        {profile.name}
      </h3>
      <dl className="mt-6 divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
        {DOCTOR_FIELD_LABELS.map(([key, label]) => (
          <div
            key={key}
            className="doc-stagger grid grid-cols-1 gap-1 py-4 sm:grid-cols-[170px_1fr] sm:gap-6"
          >
            <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#686868]">
              {label}
            </dt>
            <dd className="text-sm leading-relaxed text-[#171717]">
              {profile[key]}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * GSAP + ScrollTrigger Doctors section:
 * - Section entrance (staggered heading, copy, CTA + subtle scale/y reveal on showcase).
 * - Desktop (>= 1024px, motion allowed): pinned 3-chapter scrubbed timeline (01 -> 02 -> 03)
 *   with outgoing-before-incoming transitions, masked portrait reveals, staggered text rows,
 *   and red progress rail.
 * - Mobile/tablet (< 1024px) & prefers-reduced-motion: non-pinned accessible stacked profiles.
 */
export default function DoctorShowcase({ heading, body, ctaLabel, ctaHref }) {
  const profiles = DOCTOR_PROFILES;
  const total = profiles.length;
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const progressRef = useRef(null);
  const pinTriggerRef = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // 1. Section entrance (all viewports when motion is allowed)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const introEls = gsap.utils.toArray(".doc-section-intro");
        const ruleEl = sectionRef.current?.querySelector(".doc-section-rule");

        const entranceTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        entranceTl.from(introEls, {
          opacity: 0,
          y: 24,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
        });

        if (ruleEl) {
          entranceTl.fromTo(
            ruleEl,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.75, ease: "power2.out" },
            0.15
          );
        }

        if (frameRef.current) {
          entranceTl.from(
            frameRef.current,
            {
              opacity: 0,
              y: 28,
              scale: 0.985,
              duration: 0.75,
              ease: "power2.out",
            },
            0.18
          );
        }
      });

      // 2. Desktop (>= 1024px) pinned 3-profile scrubbed sequence
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const frame = frameRef.current;
          if (!frame || total < 2) return;

          const portraitEls = gsap.utils.toArray(".doc-portrait-slide");
          const detailEls = gsap.utils.toArray(".doc-detail-slide");

          // Initial states: Profile 01 visible; Profiles 02 & 03 hidden/ready
          portraitEls.forEach((el, i) => {
            gsap.set(el, {
              opacity: i === 0 ? 1 : 0,
              scale: i === 0 ? 1 : 1.06,
              clipPath:
                i === 0 ? "inset(0% 0% 0% 0%)" : "inset(10% 0% 0% 0%)",
              zIndex: i === 0 ? 2 : 1,
            });
          });

          detailEls.forEach((el, i) => {
            gsap.set(el, {
              opacity: i === 0 ? 1 : 0,
              y: i === 0 ? 0 : 20,
              pointerEvents: i === 0 ? "auto" : "none",
              zIndex: i === 0 ? 2 : 1,
            });
          });

          if (progressRef.current) {
            gsap.set(progressRef.current, { scaleY: 0.06 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: frame,
              start: "top 104px",
              end: () => `+=${Math.round(window.innerHeight * 2.2)}`,
              pin: true,
              scrub: 0.55,
              anticipatePin: 1,
              onUpdate: (self) => {
                const idx = Math.min(
                  total - 1,
                  Math.floor(self.progress * total)
                );
                setActive((prev) => (prev === idx ? prev : idx));
              },
            },
          });

          pinTriggerRef.current = tl.scrollTrigger;

          // Hold Profile 01 briefly so it can be read comfortably
          tl.to({}, { duration: 0.35 });

          // Sequential transitions: 01 -> 02 -> 03
          for (let i = 0; i < total - 1; i++) {
            const outPortrait = portraitEls[i];
            const outDetail = detailEls[i];
            const inPortrait = portraitEls[i + 1];
            const inDetail = detailEls[i + 1];
            const inRows = inDetail.querySelectorAll(".doc-stagger");

            // Outgoing profile transitions away first
            tl.to(outDetail, {
              opacity: 0,
              y: -18,
              pointerEvents: "none",
              duration: 0.32,
              ease: "power2.in",
            })
              .to(
                outPortrait,
                {
                  opacity: 0,
                  scale: 1.04,
                  duration: 0.38,
                  ease: "power2.inOut",
                },
                "<0.05"
              )
              // Incoming profile enters cleanly
              .set(inPortrait, { zIndex: i + 3 })
              .set(inDetail, { zIndex: i + 3, pointerEvents: "auto" })
              .to(
                inPortrait,
                {
                  opacity: 1,
                  scale: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 0.55,
                  ease: "power2.out",
                },
                ">-0.1"
              )
              .to(
                inDetail,
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.35,
                  ease: "power2.out",
                },
                "<0.08"
              )
              .fromTo(
                inRows,
                { opacity: 0, y: 14 },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.35,
                  stagger: 0.05,
                  ease: "power2.out",
                },
                "<0.02"
              )
              // Reading dwell time for the newly active profile
              .to({}, { duration: 0.45 });
          }

          if (progressRef.current) {
            tl.to(
              progressRef.current,
              { scaleY: 1, ease: "none", duration: tl.duration() },
              0
            );
          }

          return () => {
            pinTriggerRef.current = null;
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [total] }
  );

  function jumpToProfile(idx) {
    setActive(idx);
    const st = pinTriggerRef.current;
    if (st) {
      const targetProgress = idx === 0 ? 0.02 : idx === 1 ? 0.5 : 0.96;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="doctors-india-heading"
      className="border-b border-[#EAEAEA] bg-[#FFF8F5] py-16 md:py-28"
    >
      <div className="rc-container">
        {/* Section Header (GSAP staggered entrance) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <div className="doc-section-intro">
              <Eyebrow>Clinical Accountability</Eyebrow>
            </div>
            <h2
              id="doctors-india-heading"
              className="doc-section-intro mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[#171717] sm:text-5xl lg:text-[56px]"
            >
              {heading}
            </h2>
            <span
              aria-hidden="true"
              className="doc-section-rule mt-6 block h-[3px] w-20 origin-left rounded-full bg-[#E30A17]"
            />
          </div>

          <div className="lg:col-span-6">
            <p className="doc-section-intro max-w-xl text-base leading-relaxed text-[#686868] sm:text-lg">
              {body}
            </p>
            <div className="doc-section-intro mt-7">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
              >
                {ctaLabel}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Pinned 3-Profile Showcase (hidden on <1024px AND hidden under prefers-reduced-motion) */}
        <div className="mt-12">
          <div
            ref={frameRef}
            className="hidden overflow-hidden rounded-[36px] border border-[#EAEAEA] bg-white shadow-[0_40px_90px_-50px_rgba(23,23,23,0.45)] lg:grid lg:h-[min(640px,calc(100vh-140px))] lg:grid-cols-12 motion-reduce:hidden"
          >
            {/* Left Dominant Portrait Stage */}
            <div className="relative col-span-6 overflow-hidden bg-[#171717]">
              {profiles.map((p, i) => (
                <div
                  key={p.id}
                  aria-hidden={i !== active}
                  className="doc-portrait-slide absolute inset-0"
                >
                  <Portrait profile={p} />
                </div>
              ))}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-8 z-10 font-display text-[96px] font-extrabold leading-none text-white/15"
              >
                {String(active + 1).padStart(2, "0")}
              </span>
            </div>

            {/* Right Profile Details + Scrubbed Red Progress Rail */}
            <div className="col-span-6 flex gap-8 p-10 xl:p-12">
              <div className="relative w-1 shrink-0 self-stretch rounded-full bg-[#EAEAEA]">
                <span
                  ref={progressRef}
                  aria-hidden="true"
                  className="absolute inset-0 origin-top rounded-full bg-[#E30A17]"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="relative flex-1">
                  {profiles.map((p, i) => (
                    <div
                      key={p.id}
                      aria-hidden={i !== active}
                      className="doc-detail-slide absolute inset-0"
                    >
                      <ProfileDetails profile={p} index={i} total={total} />
                    </div>
                  ))}
                </div>

                {/* Chapter indicator & keyboard jump buttons */}
                <div className="relative z-20 mt-6 flex items-center justify-between border-t border-[#EAEAEA] pt-5">
                  <div
                    role="group"
                    aria-label="Jump to clinician profile"
                    className="flex gap-2"
                  >
                    {profiles.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => jumpToProfile(i)}
                        aria-pressed={i === active}
                        aria-label={`Show profile 0${i + 1}: ${p.name}`}
                        className={`h-10 min-w-10 rounded-full px-3 text-xs font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 ${
                          i === active
                            ? "bg-[#E30A17] text-white"
                            : "bg-[#FFF8F5] text-[#171717] hover:bg-[#171717] hover:text-white"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#686868]">
                    Scroll to explore
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet (<1024px) AND prefers-reduced-motion fallback: all 3 profiles immediately accessible */}
          <ol className="space-y-6 lg:hidden lg:motion-reduce:grid lg:motion-reduce:grid-cols-3 lg:motion-reduce:gap-6 lg:motion-reduce:space-y-0">
            {profiles.map((p, i) => (
              <li
                key={p.id}
                className="overflow-hidden rounded-[28px] border border-[#EAEAEA] bg-white"
              >
                <div className="relative aspect-[4/3] bg-[#171717]">
                  <Portrait profile={p} />
                </div>
                <div className="p-6">
                  <ProfileDetails profile={p} index={i} total={total} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
