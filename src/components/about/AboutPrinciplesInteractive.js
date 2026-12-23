"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronRight,
  FileText,
  HeartHandshake,
  Ruler,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { ABOUT_US_CONTENT } from "@/data/aboutUsData";
import { Eyebrow, RedLine } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

const PRINCIPLE_META = {
  "doctor-led-assessment": {
    icon: Stethoscope,
    tag: "Clinical Accountability",
    highlights: [
      "Clinician identified for assessment & procedure",
      "Medical history & hair-loss pattern review",
      "Donor quality & realistic expectations",
    ],
    diagramLabel: "Clinical Evaluation Framework",
  },
  "hairline-design": {
    icon: Ruler,
    tag: "Proportional Planning",
    highlights: [
      "Aligned with age & facial proportions",
      "Matches natural hair growth direction",
      "Accounts for future thinning & donor limits",
    ],
    diagramLabel: "Long-Term Hairline Planning",
  },
  "donor-preservation": {
    icon: ShieldCheck,
    tag: "Safe Harvesting",
    highlights: [
      "Redistributes existing donor follicles safely",
      "Respects safe harvesting & scarring limits",
      "Preserves donor reserves for future needs",
    ],
    diagramLabel: "Donor Zone Conservation",
  },
  "transparent-costs": {
    icon: FileText,
    tag: "Written Clarity",
    highlights: [
      "Clear breakdown of quotation inclusions",
      "Clarity on who performs the procedure",
      "Risks explained before you decide",
    ],
    diagramLabel: "Transparent Quotation Checklist",
  },
  "recovery-follow-up": {
    icon: HeartHandshake,
    tag: "Ongoing Support",
    highlights: [
      "Individual post-procedure aftercare plan",
      "Structured healing & growth follow-up",
      "Direct access to your treating clinical team",
    ],
    diagramLabel: "Recovery & Follow-Up Pathway",
  },
};

function PrincipleGraphic({ id }) {
  if (id === "hairline-design") {
    return (
      <svg aria-hidden="true" viewBox="0 0 240 76" fill="none" className="h-16 w-full max-w-[240px]">
        <path d="M24 58 C65 18, 175 18, 216 58" stroke="#E30A17" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M36 62 C75 28, 165 28, 204 62" stroke="#171717" strokeWidth="1.5" strokeOpacity="0.25" />
        <circle cx="120" cy="24" r="4" fill="#E30A17" />
        <circle cx="62" cy="40" r="3" fill="#171717" fillOpacity="0.45" />
        <circle cx="178" cy="40" r="3" fill="#171717" fillOpacity="0.45" />
        <line x1="120" y1="24" x2="120" y2="66" stroke="#E30A17" strokeOpacity="0.3" strokeWidth="1" />
      </svg>
    );
  }
  if (id === "donor-preservation") {
    return (
      <svg aria-hidden="true" viewBox="0 0 240 76" fill="none" className="h-16 w-full max-w-[240px]">
        <rect x="20" y="14" width="200" height="48" rx="12" stroke="#171717" strokeOpacity="0.16" strokeWidth="1.25" />
        <rect x="44" y="24" width="152" height="28" rx="8" stroke="#E30A17" strokeWidth="1.5" strokeDasharray="4 3" fill="#E30A17" fillOpacity="0.06" />
        {[64, 86, 108, 130, 152, 174].map((x) => (
          <g key={x}>
            <circle cx={x} cy="34" r="2.2" fill="#E30A17" />
            <circle cx={x + 8} cy="43" r="2" fill="#171717" fillOpacity="0.35" />
          </g>
        ))}
      </svg>
    );
  }
  if (id === "transparent-costs") {
    return (
      <svg aria-hidden="true" viewBox="0 0 240 76" fill="none" className="h-16 w-full max-w-[240px]">
        <rect x="24" y="12" width="192" height="52" rx="10" fill="#FFFFFF" stroke="#171717" strokeOpacity="0.14" />
        <rect x="38" y="23" width="64" height="5" rx="2.5" fill="#E30A17" />
        <rect x="38" y="36" width="112" height="4" rx="2" fill="#171717" fillOpacity="0.2" />
        <rect x="38" y="47" width="90" height="4" rx="2" fill="#171717" fillOpacity="0.14" />
        <circle cx="192" cy="38" r="10" fill="#E30A17" fillOpacity="0.12" />
        <path d="M188 38 L191 41 L197 35" stroke="#E30A17" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "recovery-follow-up") {
    return (
      <svg aria-hidden="true" viewBox="0 0 240 76" fill="none" className="h-16 w-full max-w-[240px]">
        <line x1="28" y1="42" x2="212" y2="42" stroke="#171717" strokeOpacity="0.18" strokeWidth="1.5" />
        <line x1="28" y1="42" x2="152" y2="42" stroke="#E30A17" strokeWidth="2" />
        {[36, 94, 152, 204].map((x, i) => (
          <circle key={x} cx={x} cy="42" r={i === 2 ? 6 : 4.5} fill={i <= 2 ? "#E30A17" : "#FFFFFF"} stroke="#E30A17" strokeWidth="1.8" />
        ))}
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 240 76" fill="none" className="h-16 w-full max-w-[240px]">
      <circle cx="48" cy="38" r="18" fill="#E30A17" fillOpacity="0.08" stroke="#E30A17" strokeWidth="1.5" />
      <circle cx="120" cy="38" r="18" fill="#FFFFFF" stroke="#171717" strokeOpacity="0.2" strokeWidth="1.5" />
      <circle cx="192" cy="38" r="18" fill="#FFFFFF" stroke="#171717" strokeOpacity="0.2" strokeWidth="1.5" />
      <line x1="66" y1="38" x2="102" y2="38" stroke="#E30A17" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="138" y1="38" x2="174" y2="38" stroke="#171717" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="48" cy="38" r="4" fill="#E30A17" />
      <circle cx="120" cy="38" r="4" fill="#171717" fillOpacity="0.45" />
      <circle cx="192" cy="38" r="4" fill="#171717" fillOpacity="0.45" />
    </svg>
  );
}

export default function AboutPrinciplesInteractive() {
  const { principles } = ABOUT_US_CONTENT;
  const [activeIndex, setActiveIndex] = useState(0);
  const btnRefs = useRef([]);
  const activeItem = principles.items[activeIndex] || principles.items[0];
  const activeMeta = PRINCIPLE_META[activeItem.id] || {
    icon: Stethoscope,
    tag: "Brand Principle",
  };
  const ActiveIcon = activeMeta.icon;

  function handleKeyDown(e, idx) {
    const count = principles.items.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % count;
      setActiveIndex(next);
      btnRefs.current[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + count) % count;
      setActiveIndex(prev);
      btnRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
      btnRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(count - 1);
      btnRefs.current[count - 1]?.focus();
    }
  }

  return (
    <section
      aria-labelledby="about-principles-heading"
      className="relative overflow-hidden border-b border-[#EAEAEA] bg-white py-16 text-[#171717] md:py-24"
    >
      <div className="rc-container relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Intro Heading + Five Selectable Principles */}
          <div className="lg:col-span-6">
            <Eyebrow>Brand Philosophy</Eyebrow>
            <h2
              id="about-principles-heading"
              className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#171717] sm:text-4xl"
            >
              {principles.h2}
            </h2>
            <RedLine delay={0.12} className="mt-5 w-16" />
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#525252] sm:text-[17px]">
              {principles.intro}
            </p>

            {/* Interactive accessible list (all 5 H3s & bodies always mounted in SSR HTML) */}
            <div className="mt-9 divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]">
              {principles.items.map((item, idx) => {
                const isActive = activeIndex === idx;
                const btnId = `principle-btn-${item.id}`;
                const panelId = `principle-panel-${item.id}`;

                return (
                  <div key={item.id} className="py-1.5">
                    <h3>
                      <button
                        ref={(el) => {
                          btnRefs.current[idx] = el;
                        }}
                        id={btnId}
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={panelId}
                        onClick={() => setActiveIndex(idx)}
                        onKeyDown={(e) => handleKeyDown(e, idx)}
                        className={`group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl px-4 py-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F5] ${
                          isActive
                            ? "bg-white text-[#171717] shadow-[0_12px_30px_-20px_rgba(23,23,23,0.22)] ring-1 ring-[#EAEAEA]"
                            : "text-[#525252] hover:bg-white/70 hover:text-[#171717]"
                        }`}
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-2.5 left-0 w-1 rounded-r-full bg-[#E30A17]"
                          />
                        )}
                        <span className="flex items-baseline gap-4 pl-1">
                          <span
                            className={`font-display text-sm font-extrabold tracking-widest transition-colors ${
                              isActive
                                ? "text-[#E30A17]"
                                : "text-[#171717]/35 group-hover:text-[#E30A17]/70"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="text-base font-bold leading-snug sm:text-[17px]">
                            {item.h3}
                          </span>
                        </span>
                        <ChevronRight
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? "rotate-90 text-[#E30A17] lg:rotate-0"
                              : "text-[#171717]/35 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                          }`}
                        />
                      </button>
                    </h3>

                    {/* Mobile expandable accordion body */}
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      aria-hidden={!isActive}
                      initial={false}
                      animate={{
                        height: isActive ? "auto" : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="overflow-hidden lg:hidden"
                    >
                      <p className="px-5 pb-4 pt-2 pl-14 text-sm leading-relaxed text-[#525252]">
                        {item.body}
                      </p>
                    </motion.div>

                    {/* Screen-reader / desktop full-text parity for unselected items */}
                    <p className="sr-only hidden lg:block">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Prominent Light-Background Editorial Detail Panel (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#FAF6F4] p-9 shadow-[0_28px_70px_-42px_rgba(23,23,23,0.18)] xl:p-11"
            >
              {/* Top crimson hairline */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-[#E30A17]"
              />

              {/* Restrained architectural dot-grid corner detail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-44 w-44 opacity-[0.35]"
                style={{
                  backgroundImage:
                    "radial-gradient(#E30A17 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                  maskImage:
                    "radial-gradient(circle at top right, black 10%, transparent 72%)",
                  WebkitMaskImage:
                    "radial-gradient(circle at top right, black 10%, transparent 72%)",
                }}
              />

              {/* Header Row: Medallion Icon + Large Number */}
              <div className="relative flex items-start justify-between gap-6">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E30A17]/15 bg-[#FFF8F5] text-[#E30A17]">
                    <ActiveIcon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
                      Principle 0{activeIndex + 1} of 05
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#686868]">
                      {activeMeta.tag}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="font-display text-6xl font-extrabold leading-none tracking-tight text-[#171717]/[0.08]"
                >
                  0{activeIndex + 1}
                </span>
              </div>

              {/* Approved Principle Title & Body */}
              <div className="relative mt-7 border-t border-[#EAEAEA] pt-6">
                <p className="font-display text-2xl font-extrabold leading-snug text-[#171717] xl:text-[26px]">
                  {activeItem.h3}
                </p>
                <p className="mt-3.5 text-base leading-[1.75] text-[#525252]">
                  {activeItem.body}
                </p>
              </div>

              {/* Visual Clinical Schematic + Key Focus Areas */}
              <div className="relative mt-6 rounded-2xl border border-[#EAEAEA] bg-white p-5">
                <div className="flex flex-col items-start justify-between gap-4 border-b border-[#F0ECEA] pb-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#E30A17]">
                      Visual Guide
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-[#171717]">
                      {activeMeta.diagramLabel || "Clinical Standard"}
                    </p>
                  </div>
                  <PrincipleGraphic id={activeItem.id} />
                </div>

                {activeMeta.highlights && (
                  <ul className="mt-4 space-y-2.5">
                    {activeMeta.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-[#404040] sm:text-sm"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E30A17]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Progress Indicator Footer */}
              <div
                aria-hidden="true"
                className="relative mt-9 flex items-center justify-between border-t border-[#EAEAEA] pt-6"
              >
                <div className="flex items-center gap-2">
                  {principles.items.map((dot, idx) => (
                    <span
                      key={dot.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? "w-9 bg-[#E30A17]"
                          : "w-2 bg-[#171717]/15"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#686868]">
                  0{activeIndex + 1} / 05
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
