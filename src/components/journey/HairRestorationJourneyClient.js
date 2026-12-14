"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { JOURNEY_CONTENT } from "@/data/journeyData";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Purpose-built educational SVG diagrams (one per stage).
 * Explicitly labelled as educational illustrations, never clinical photography.
 */
function StageIllustration({ stageIndex }) {
  switch (stageIndex) {
    case 0:
      // 01: Hairline mapping & donor zone proportion diagram
      return (
        <svg
          viewBox="0 0 420 300"
          fill="none"
          role="img"
          aria-label="Educational diagram of hairline proportion planning and donor zone assessment"
          className="h-full w-full"
        >
          <rect width="420" height="300" rx="20" fill="#1D1D20" />
          <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            <line x1="60" y1="30" x2="60" y2="270" />
            <line x1="210" y1="20" x2="210" y2="280" strokeDasharray="4 4" />
            <line x1="360" y1="30" x2="360" y2="270" />
            <line x1="30" y1="150" x2="390" y2="150" />
          </g>
          {/* Head silhouette outline */}
          <path
            d="M125 245 C125 170 115 80 210 56 C305 80 295 170 295 245"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="2"
          />
          {/* Planned hairline curve */}
          <path
            d="M138 128 C165 104 255 104 282 128"
            stroke="#E30A17"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="6 5"
          />
          <circle cx="138" cy="128" r="5" fill="#E30A17" />
          <circle cx="210" cy="110" r="5" fill="#E30A17" />
          <circle cx="282" cy="128" r="5" fill="#E30A17" />
          {/* Donor zone arc */}
          <path
            d="M142 204 C175 224 245 224 278 204"
            stroke="#D4A937"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <text
            x="210"
            y="92"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.6"
          >
            HAIRLINE PROPORTION
          </text>
          <text
            x="210"
            y="240"
            textAnchor="middle"
            fill="#D4A937"
            fontSize="10"
            fontWeight="700"
            letterSpacing="1.5"
          >
            SAFE DONOR ASSESSMENT
          </text>
        </svg>
      );
    case 1:
      // 02: Sterile preparation & comfort protocol diagram
      return (
        <svg
          viewBox="0 0 420 300"
          fill="none"
          role="img"
          aria-label="Educational diagram of sterile preparation and local anaesthesia planning"
          className="h-full w-full"
        >
          <rect width="420" height="300" rx="20" fill="#1D1D20" />
          <circle
            cx="210"
            cy="150"
            r="96"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.5"
          />
          <circle
            cx="210"
            cy="150"
            r="68"
            stroke="#E30A17"
            strokeWidth="2"
            strokeDasharray="8 6"
          />
          {/* Cross / clinical readiness symbol */}
          <rect x="202" y="122" width="16" height="56" rx="4" fill="#E30A17" />
          <rect x="182" y="142" width="56" height="16" rx="4" fill="#E30A17" />
          {/* 3 protocol nodes */}
          <g fill="#FFFFFF" fontSize="10" fontWeight="600" letterSpacing="1.2">
            <text x="64" y="64">
              01 · INFORMED CONSENT
            </text>
            <text x="236" y="64">
              02 · STERILE PREP
            </text>
            <text x="128" y="266">
              03 · LOCAL ANAESTHESIA COMFORT
            </text>
          </g>
        </svg>
      );
    case 2:
      // 03: Spaced follicular unit extraction grid
      return (
        <svg
          viewBox="0 0 420 300"
          fill="none"
          role="img"
          aria-label="Educational diagram of spaced follicular unit harvesting from the donor area"
          className="h-full w-full"
        >
          <rect width="420" height="300" rx="20" fill="#1D1D20" />
          {/* Balanced donor matrix */}
          {[75, 125, 175, 225].map((y, rIdx) =>
            [80, 132, 184, 236, 288, 340].map((x, cIdx) => {
              const extracted = (rIdx + cIdx) % 3 === 0;
              return (
                <g key={`${x}-${y}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={extracted ? 8 : 5}
                    fill={extracted ? "rgba(227,10,23,0.22)" : "rgba(255,255,255,0.22)"}
                    stroke={extracted ? "#E30A17" : "rgba(255,255,255,0.45)"}
                    strokeWidth="1.5"
                  />
                  {extracted && <circle cx={x} cy={y} r="2.5" fill="#E30A17" />}
                </g>
              );
            })
          )}
          <text
            x="210"
            y="268"
            textAnchor="middle"
            fill="rgba(255,255,255,0.75)"
            fontSize="10"
            fontWeight="700"
            letterSpacing="1.5"
          >
            SPACED FOLLICULAR UNIT HARVESTING
          </text>
        </svg>
      );
    case 3:
      // 04: Directional channel angle & graft placement diagram
      return (
        <svg
          viewBox="0 0 420 300"
          fill="none"
          role="img"
          aria-label="Educational diagram of directional graft implantation angles"
          className="h-full w-full"
        >
          <rect width="420" height="300" rx="20" fill="#1D1D20" />
          {/* Scalp surface line */}
          <path
            d="M45 212 Q210 182 375 212"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2"
          />
          {/* Angled follicular channels */}
          {[95, 145, 195, 245, 295].map((x, idx) => (
            <g key={x}>
              <line
                x1={x}
                y1={202 - (idx === 2 ? 12 : idx === 1 || idx === 3 ? 8 : 0)}
                x2={x + 28}
                y2={116}
                stroke="#E30A17"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle
                cx={x}
                cy={202 - (idx === 2 ? 12 : idx === 1 || idx === 3 ? 8 : 0)}
                r="4.5"
                fill="#FFFFFF"
              />
            </g>
          ))}
          <text
            x="210"
            y="72"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.6"
          >
            NATURAL ANGLE &amp; DIRECTION
          </text>
          <text
            x="210"
            y="262"
            textAnchor="middle"
            fill="rgba(255,255,255,0.65)"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.3"
          >
            RECIPIENT CHANNEL ALIGNMENT
          </text>
        </svg>
      );
    case 4:
      // 05: Structured recovery & optional adjunctive care timeline
      return (
        <svg
          viewBox="0 0 420 300"
          fill="none"
          role="img"
          aria-label="Educational diagram of post-procedure recovery checkpoints and optional follow-up care"
          className="h-full w-full"
        >
          <rect width="420" height="300" rx="20" fill="#1D1D20" />
          <line
            x1="56"
            y1="150"
            x2="364"
            y2="150"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          <line
            x1="56"
            y1="150"
            x2="262"
            y2="150"
            stroke="#E30A17"
            strokeWidth="2.5"
          />
          {[
            { x: 64, top: "EARLY", bottom: "HEALING" },
            { x: 162, top: "SCALP", bottom: "CARE" },
            { x: 260, top: "CLINIC", bottom: "REVIEW" },
            { x: 356, top: "OPTIONAL", bottom: "ADJUNCTS" },
          ].map((node, i) => (
            <g key={node.top}>
              <circle
                cx={node.x}
                cy="150"
                r="10"
                fill="#1D1D20"
                stroke={i < 3 ? "#E30A17" : "#D4A937"}
                strokeWidth="2.5"
              />
              <text
                x={node.x}
                y="118"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="700"
                letterSpacing="1"
              >
                {node.top}
              </text>
              <text
                x={node.x}
                y="184"
                textAnchor="middle"
                fill="rgba(255,255,255,0.65)"
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="1"
              >
                {node.bottom}
              </text>
            </g>
          ))}
          <text
            x="210"
            y="256"
            textAnchor="middle"
            fill="#D4A937"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1.2"
          >
            PRP OPTIONAL · ONLY WHERE CLINICALLY APPLICABLE
          </text>
        </svg>
      );
    default:
      // 06: Illustrative gradual growth curve (educational only)
      return (
        <svg
          viewBox="0 0 420 300"
          fill="none"
          role="img"
          aria-label="Educational illustrative curve showing gradual hair growth progression with variable individual outcomes"
          className="h-full w-full"
        >
          <rect width="420" height="300" rx="20" fill="#1D1D20" />
          <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            <line x1="54" y1="220" x2="372" y2="220" />
            <line x1="54" y1="160" x2="372" y2="160" strokeDasharray="4 4" />
            <line x1="54" y1="100" x2="372" y2="100" strokeDasharray="4 4" />
          </g>
          <path
            d="M62 214 C128 210 170 184 224 146 C276 110 318 92 362 84"
            stroke="#E30A17"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="62" cy="214" r="5" fill="#FFFFFF" />
          <circle cx="224" cy="146" r="5" fill="#E30A17" />
          <circle cx="362" cy="84" r="6" fill="#E30A17" />
          <text
            x="210"
            y="54"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            letterSpacing="1.5"
          >
            ILLUSTRATIVE GROWTH PROGRESSION
          </text>
          <text
            x="210"
            y="258"
            textAnchor="middle"
            fill="rgba(255,255,255,0.65)"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1.2"
          >
            INDIVIDUAL OUTCOMES &amp; TIMELINES VARY
          </text>
        </svg>
      );
  }
}

export default function HairRestorationJourneyClient() {
  const { stages } = JOURNEY_CONTENT;
  const containerRef = useRef(null);
  const pinnedPanelRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop (>= 1024px) & motion-allowed only: pinned visual panel + scrubbed progress rail
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stageEls = gsap.utils.toArray(".journey-stage-card");
          if (!containerRef.current || !pinnedPanelRef.current || !stageEls.length) {
            return;
          }

          // Pin the right visual panel across the 6 scrolling stages
          ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top 104px",
            end: "bottom bottom",
            pin: pinnedPanelRef.current,
            pinSpacing: false,
            anticipatePin: 1,
          });

          // Scrubbed progress rail fill (0% -> 100%)
          if (progressBarRef.current) {
            gsap.fromTo(
              progressBarRef.current,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: "top 140px",
                  end: "bottom bottom",
                  scrub: true,
                },
              }
            );
          }

          // Stage activation triggers + subtle kinetic entrance
          stageEls.forEach((el, idx) => {
            ScrollTrigger.create({
              trigger: el,
              start: "top 52%",
              end: "bottom 52%",
              onEnter: () => setActiveIndex(idx),
              onEnterBack: () => setActiveIndex(idx),
            });

            gsap.fromTo(
              el,
              { opacity: 0.45, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: el,
                  start: "top 75%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          });
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  function scrollToStage(idx) {
    setActiveIndex(idx);
    const el = document.getElementById(`journey-stage-${stages[idx].id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  const activeStage = stages[activeIndex] || stages[0];

  return (
    <section
      aria-label="Six-Stage Hair Restoration Journey"
      className="relative bg-[#171717] py-16 text-white md:py-24"
    >
      <div
        ref={containerRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left column: 6 editorial stages (stacked on mobile/reduced-motion, scroll-driven on desktop) */}
          <div className="space-y-12 lg:col-span-6 lg:space-y-20">
            {stages.map((stage, idx) => {
              const isCurrent = activeIndex === idx;
              return (
                <article
                  key={stage.id}
                  id={`journey-stage-${stage.id}`}
                  className={`journey-stage-card scroll-mt-28 rounded-3xl border p-6 transition-colors sm:p-8 lg:min-h-[62vh] lg:flex lg:flex-col lg:justify-center ${
                    isCurrent
                      ? "border-[#E30A17]/60 bg-white/[0.05]"
                      : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E30A17] font-display text-sm font-extrabold text-white">
                      {stage.number}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/65">
                      Stage {stage.number} of 06
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                    {stage.title}
                  </h2>

                  <p className="mt-4 text-base font-medium leading-relaxed text-white/90">
                    {stage.summary}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                    {stage.details}
                  </p>

                  {/* Inline educational illustration for mobile / tablet (< 1024px) */}
                  <div className="mt-6 lg:hidden">
                    <div className="overflow-hidden rounded-2xl border border-white/10">
                      <StageIllustration stageIndex={idx} />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-white/55">
                      {stage.illustrationCaption}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                      What to discuss at consultation
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-white/80">
                      {stage.discussPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E30A17]"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right column (desktop >= 1024px): Pinned visual frame + 01–06 progress rail */}
          <div className="hidden lg:col-span-6 lg:block">
            <div ref={pinnedPanelRef} className="space-y-6">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#111113] p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
                      Stage {activeStage.number} · Educational Visual
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      {activeStage.shortLabel}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/70">
                    {activeStage.number} / 06
                  </span>
                </div>

                {/* Cross-fading illustration stage */}
                <div className="relative mt-5 aspect-[7/5] w-full overflow-hidden rounded-2xl">
                  {stages.map((stage, idx) => (
                    <div
                      key={stage.id}
                      aria-hidden={activeIndex !== idx}
                      className={`absolute inset-0 transition-all duration-500 ${
                        activeIndex === idx
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-2 opacity-0"
                      }`}
                    >
                      <StageIllustration stageIndex={idx} />
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-white/60">
                  {activeStage.illustrationCaption}
                </p>
              </div>

              {/* Vertical 01–06 interactive progress rail */}
              <nav
                aria-label="Journey stages"
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <div className="relative pl-5">
                  {/* Track background */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-1 top-2 w-0.5 bg-white/15"
                  />
                  {/* Scrubbed red progress fill */}
                  <span
                    ref={progressBarRef}
                    aria-hidden="true"
                    className="absolute bottom-2 left-1 top-2 w-0.5 origin-top bg-[#E30A17]"
                  />

                  <ol className="space-y-2">
                    {stages.map((stage, idx) => {
                      const active = activeIndex === idx;
                      return (
                        <li key={stage.id}>
                          <button
                            type="button"
                            onClick={() => scrollToStage(idx)}
                            aria-current={active ? "step" : undefined}
                            className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] ${
                              active
                                ? "bg-white/[0.08] text-white"
                                : "text-white/55 hover:text-white/85"
                            }`}
                          >
                            <span
                              className={
                                active ? "text-[#E30A17]" : "text-white/40"
                              }
                            >
                              {stage.number}
                            </span>
                            <span className="truncate">{stage.shortLabel}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
