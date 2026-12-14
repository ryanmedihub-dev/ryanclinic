"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Donor-zone follicular units (x, y, hairs per unit) — purely illustrative layout.
const DONOR_UNITS = [
  [150, 318, 2], [190, 330, 1], [230, 336, 3], [270, 338, 2], [310, 336, 1],
  [350, 330, 2], [390, 318, 3], [170, 352, 1], [250, 360, 2], [330, 360, 1],
  [370, 350, 2],
];
const HARVESTED = new Set([2, 5, 8]); // indices drawn as extracted (FUE)
const RECIPIENT_TARGETS = [
  [200, 118], [270, 104], [340, 118],
];

function Unit({ x, y, hairs, color = "#FFFFFF", opacity = 0.75 }) {
  const offsets = hairs === 1 ? [0] : hairs === 2 ? [-3, 3] : [-5, 0, 5];
  return (
    <g opacity={opacity}>
      {offsets.map((o) => (
        <line
          key={o}
          x1={x}
          y1={y}
          x2={x + o * 1.6}
          y2={y - 14}
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      <circle cx={x} cy={y} r="2.6" fill={color} />
    </g>
  );
}

/**
 * Original educational SVG explaining follicular-unit redistribution from a
 * donor zone to a recipient zone, with an FUE vs FUT legend.
 * Clearly labelled as illustrative — not a clinical case or outcome.
 */
export default function EducationFollicleDiagram() {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const arcs = gsap.utils.toArray(".edu-arc");
        const units = gsap.utils.toArray(".edu-target");
        const layers = gsap.utils.toArray(".edu-layer");

        const tl = gsap.timeline({
          scrollTrigger: { trigger: rootRef.current, start: "top 70%", once: true },
        });
        tl.from(layers, { opacity: 0, y: 16, duration: 0.6, stagger: 0.12, ease: "power2.out" })
          .fromTo(
            arcs,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 1, stagger: 0.18, ease: "power2.inOut" },
            "-=0.2"
          )
          .from(units, { opacity: 0, scale: 0.4, transformOrigin: "50% 100%", duration: 0.4, stagger: 0.15 }, "-=0.6");
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  return (
    <figure
      ref={rootRef}
      className="relative flex h-full flex-col overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-[#1F1F22] to-[#141416] p-5 sm:p-7"
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
          Educational illustration
        </span>
        <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/60">
          Not a clinical case
        </span>
      </div>

      <svg
        viewBox="0 0 540 420"
        role="img"
        aria-label="Educational diagram: follicular units are moved from a donor zone at the back of the scalp to a recipient zone along the hairline. FUE removes individual units; FUT removes a strip of donor skin."
        className="mt-4 h-auto w-full"
      >
        {/* Head silhouette */}
        <g className="edu-layer">
          <path
            d="M120 380 C110 250 130 120 270 80 C410 120 430 250 420 380"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          {/* Recipient hairline (dashed) */}
          <path
            d="M178 128 C215 96 325 96 362 128"
            fill="none"
            stroke="#E30A17"
            strokeWidth="2.4"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          {/* Donor band */}
          <path
            d="M138 312 C200 352 340 352 402 312 L402 362 C340 396 200 396 138 362 Z"
            fill="rgba(212,169,55,0.08)"
            stroke="rgba(212,169,55,0.55)"
            strokeWidth="1.2"
          />
        </g>

        {/* Donor follicular units */}
        <g className="edu-layer">
          {DONOR_UNITS.map(([x, y, h], i) =>
            HARVESTED.has(i) ? (
              <circle key={i} cx={x} cy={y} r="5" fill="none" stroke="#E30A17" strokeWidth="1.5" strokeDasharray="2 2" />
            ) : (
              <Unit key={i} x={x} y={y} hairs={h} />
            )
          )}
        </g>

        {/* Redistribution arcs (pathLength normalised for drawing) */}
        {[2, 5, 8].map((di, i) => {
          const [sx, sy] = DONOR_UNITS[di];
          const [tx, ty] = RECIPIENT_TARGETS[i];
          const cx = i === 0 ? 70 : i === 1 ? 270 : 470;
          return (
            <path
              key={di}
              className="edu-arc"
              d={`M${sx} ${sy - 6} Q${cx} ${(sy + ty) / 2} ${tx} ${ty + 6}`}
              fill="none"
              stroke="#E30A17"
              strokeWidth="1.6"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="0"
              opacity="0.85"
            />
          );
        })}

        {/* Placed units at the recipient line */}
        {RECIPIENT_TARGETS.map(([x, y], i) => (
          <g key={i} className="edu-target">
            <Unit x={x} y={y + 8} hairs={i === 1 ? 1 : 2} color="#E30A17" opacity={1} />
          </g>
        ))}

        {/* Labels */}
        <g className="edu-layer" fontFamily="inherit" fontWeight="700" letterSpacing="1.4">
          <text x="270" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="11">RECIPIENT ZONE</text>
          <text x="270" y="410" textAnchor="middle" fill="#D4A937" fontSize="11">DONOR ZONE</text>
        </g>
      </svg>

      {/* Follicular unit + technique legend */}
      <div className="edu-layer mt-4 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 text-xs text-white/70 sm:grid-cols-3">
        <div className="flex items-center gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 40 24" className="h-6 w-10">
            <Unit x={8} y={20} hairs={1} />
            <Unit x={20} y={20} hairs={2} />
            <Unit x={33} y={20} hairs={3} />
          </svg>
          <span>Follicular units (1–3 hairs)</span>
        </div>
        <div className="flex items-center gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 40 24" className="h-6 w-10">
            <circle cx="10" cy="12" r="4" fill="none" stroke="#E30A17" strokeDasharray="2 2" />
            <circle cx="24" cy="12" r="4" fill="none" stroke="#E30A17" strokeDasharray="2 2" />
          </svg>
          <span>FUE: individual units</span>
        </div>
        <div className="flex items-center gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 40 24" className="h-6 w-10">
            <rect x="3" y="8" width="34" height="8" rx="4" fill="none" stroke="#D4A937" />
          </svg>
          <span>FUT: donor strip</span>
        </div>
      </div>

      <figcaption className="mt-3 text-[11px] leading-relaxed text-white/45">
        Simplified educational illustration of hair redistribution. Not to scale
        and not a representation of any patient or guaranteed result.
      </figcaption>
    </figure>
  );
}
