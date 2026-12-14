"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info } from "lucide-react";

const SAMPLE_RATES = [40, 70, 100];
const MIN_GRAFTS = 500;
const MAX_GRAFTS = 5000;

function formatInr(amount) {
  return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
}

export default function CostCalculator() {
  const [grafts, setGrafts] = useState(2000);
  const [rawInput, setRawInput] = useState("2000");

  function handleNumericChange(e) {
    const val = e.target.value;
    setRawInput(val);
    const parsed = Number.parseInt(val, 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.min(MAX_GRAFTS, Math.max(MIN_GRAFTS, parsed));
      setGrafts(clamped);
    }
  }

  function handleNumericBlur() {
    setRawInput(String(grafts));
  }

  function handleSliderChange(e) {
    const parsed = Number.parseInt(e.target.value, 10);
    setGrafts(parsed);
    setRawInput(String(parsed));
  }

  return (
    <div
      id="budget-calculator"
      className="mt-8 rounded-3xl border border-[#EAEAEA] bg-white p-6 shadow-sm sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAEAEA] pb-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E30A17]/10 text-[#E30A17]">
            <Calculator aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E30A17]">
              Illustrative Budget Calculator
            </p>
            <p className="text-sm font-semibold text-[#525252]">
              Sample arithmetic only — not a Ryan Clinic tariff or binding quote
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0F1] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B90812]">
          <Info aria-hidden="true" className="h-3.5 w-3.5" />
          Hypothetical Rates Only
        </span>
      </div>

      {/* Graft Count Input + Slider */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <label
            htmlFor="graft-count-input"
            className="block text-sm font-bold text-[#171717]"
          >
            Sample graft count (500–5,000)
          </label>
          <input
            id="graft-count-input"
            type="number"
            min={MIN_GRAFTS}
            max={MAX_GRAFTS}
            step={100}
            value={rawInput}
            onChange={handleNumericChange}
            onBlur={handleNumericBlur}
            aria-describedby="graft-range-note"
            className="mt-2 w-full rounded-xl border border-[#D4D4D4] bg-white px-4 py-3 text-lg font-extrabold text-[#171717] focus:border-[#E30A17] focus:outline-none focus:ring-2 focus:ring-[#E30A17]/30"
          />
        </div>

        <div className="lg:col-span-7">
          <label
            htmlFor="graft-count-slider"
            className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#686868]"
          >
            <span>500 grafts</span>
            <span className="text-[#E30A17]">
              {new Intl.NumberFormat("en-IN").format(grafts)} grafts selected
            </span>
            <span>5,000 grafts</span>
          </label>
          <input
            id="graft-count-slider"
            type="range"
            min={MIN_GRAFTS}
            max={MAX_GRAFTS}
            step={100}
            value={grafts}
            onChange={handleSliderChange}
            className="mt-3 h-2 w-full cursor-pointer accent-[#E30A17]"
          />
          <p id="graft-range-note" className="mt-2 text-xs text-[#686868]">
            This 500–5,000 range is a UI example for budgeting only, not a
            clinical recommendation or graft prescription.
          </p>
        </div>
      </div>

      {/* Three Illustrative Rate Outputs */}
      <div
        aria-live="polite"
        className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {SAMPLE_RATES.map((rate) => {
          const total = grafts * rate;
          return (
            <div
              key={rate}
              data-testid={`calc-rate-${rate}`}
              className="rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5] p-5"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[#686868]">
                Illustrative Rate · ₹{rate} / graft
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold text-[#171717] sm:text-3xl">
                {formatInr(total)}
              </p>
              <p className="mt-1.5 text-xs text-[#686868]">
                Base arithmetic before applicable taxes &amp; extras
              </p>
            </div>
          );
        })}
      </div>

      {/* Explicit Caveat + CTA */}
      <div className="mt-6 flex flex-col gap-4 border-t border-[#EAEAEA] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-xs leading-relaxed text-[#686868] sm:text-sm">
          Every amount above is illustrative arithmetic only, not Ryan
          Clinic&rsquo;s actual tariff, a quote, or a guarantee of final
          treatment cost.
        </p>
        <Link
          href="/contact-us"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
        >
          Request an Individual Quote
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
