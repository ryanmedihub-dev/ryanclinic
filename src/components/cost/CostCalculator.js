"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calculator, Info, SlidersHorizontal } from "lucide-react";

const SAMPLE_RATES = [40, 70, 100];
const PRESET_GRAFTS = [1000, 1500, 2000, 3000, 4000];
const MIN_GRAFTS = 500;
const MAX_GRAFTS = 5000;

function formatInr(amount) {
  return `₹${new Intl.NumberFormat("en-IN").format(amount)}`;
}

function formatNumber(val) {
  return new Intl.NumberFormat("en-IN").format(val);
}

export default function CostCalculator() {
  const [grafts, setGrafts] = useState(2000);
  const [rawInput, setRawInput] = useState("2000");
  const shouldReduceMotion = useReducedMotion();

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

  function handlePresetClick(preset) {
    setGrafts(preset);
    setRawInput(String(preset));
  }

  const sliderPercent = ((grafts - MIN_GRAFTS) / (MAX_GRAFTS - MIN_GRAFTS)) * 100;

  return (
    <div
      id="budget-calculator"
      className="relative mt-8 overflow-hidden rounded-[32px] border border-[#EAEAEA] bg-white shadow-[0_24px_60px_-34px_rgba(23,23,23,0.16)]"
    >
      {/* Top crimson hairline accent */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#E30A17] via-[#FF5A65] to-[#F3D5D7]"
      />

      <div className="p-6 sm:p-8 lg:p-10">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFEFEF] pb-6">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F8D8DA] bg-[#FFF4F4] text-[#E30A17]">
              <Calculator aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
                Illustrative Budget Calculator
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#525252]">
                Sample arithmetic only — not a Ryan Clinic tariff or binding quote
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F8D8DA] bg-[#FFF4F4] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B90812]">
            <Info aria-hidden="true" className="h-3.5 w-3.5" />
            Hypothetical Rates Only
          </span>
        </div>

        {/* Interactive Controls Surface */}
        <div className="mt-7 rounded-3xl border border-[#F0EAE8] bg-gradient-to-br from-[#FFF9F9] via-white to-[#F7F9FC] p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
            {/* Numeric Input */}
            <div className="lg:col-span-4">
              <label
                htmlFor="graft-count-input"
                className="flex items-center gap-1.5 text-sm font-bold text-[#171717]"
              >
                <SlidersHorizontal
                  aria-hidden="true"
                  className="h-4 w-4 text-[#E30A17]"
                />
                Sample graft count (500–5,000)
              </label>
              <div className="relative mt-2.5">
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
                  className="w-full rounded-2xl border border-[#E0D6D6] bg-white py-3.5 pl-4 pr-20 font-display text-2xl font-extrabold tabular-nums text-[#171717] shadow-xs transition-colors focus:border-[#E30A17] focus:outline-none focus:ring-4 focus:ring-[#E30A17]/15"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-wider text-[#737373]"
                >
                  grafts
                </span>
              </div>
            </div>

            {/* Slider + Quick Presets */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="graft-count-slider"
                  className="text-xs font-bold uppercase tracking-[0.14em] text-[#686868]"
                >
                  Adjust graft count
                </label>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E30A17] px-3.5 py-1 text-xs font-extrabold tabular-nums text-white shadow-xs">
                  {formatNumber(grafts)} grafts selected
                </span>
              </div>

              {/* Visual Track + Native Range Input */}
              <div className="relative mt-4 flex items-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 h-2.5 overflow-hidden rounded-full bg-[#EFE6E6]"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#E30A17] to-[#FF4D58] transition-all duration-150"
                    style={{ width: `${sliderPercent}%` }}
                  />
                </div>
                <input
                  id="graft-count-slider"
                  type="range"
                  min={MIN_GRAFTS}
                  max={MAX_GRAFTS}
                  step={100}
                  value={grafts}
                  onChange={handleSliderChange}
                  className="relative z-10 h-5 w-full cursor-pointer appearance-none bg-transparent accent-[#E30A17]"
                />
              </div>

              <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                <span>500 grafts</span>
                <span>5,000 grafts</span>
              </div>

              {/* Quick-select preset chips */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#737373]">
                  Quick examples:
                </span>
                {PRESET_GRAFTS.map((preset) => {
                  const isActive = grafts === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handlePresetClick(preset)}
                      aria-pressed={isActive}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-1 ${
                        isActive
                          ? "border border-[#E30A17] bg-[#E30A17] text-white shadow-xs"
                          : "border border-[#E5DCDC] bg-white text-[#404040] hover:border-[#E30A17]/50 hover:bg-[#FFF5F5] hover:text-[#E30A17]"
                      }`}
                    >
                      {formatNumber(preset)}
                    </button>
                  );
                })}
              </div>

              <p id="graft-range-note" className="mt-3 text-xs text-[#686868]">
                This 500–5,000 range is a UI example for budgeting only, not a
                clinical recommendation or graft prescription.
              </p>
            </div>
          </div>
        </div>

        {/* Three Illustrative Rate Outputs */}
        <div
          aria-live="polite"
          className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {SAMPLE_RATES.map((rate, idx) => {
            const total = grafts * rate;
            const cardStyles =
              idx === 0
                ? "border-[#E3EAF2] bg-[#F5F8FB]"
                : idx === 1
                  ? "border-[#F5CDD0] bg-gradient-to-b from-[#FFF7F7] to-white shadow-[0_14px_34px_-24px_rgba(227,10,23,0.35)]"
                  : "border-[#EAEAEA] bg-white";

            return (
              <div
                key={rate}
                data-testid={`calc-rate-${rate}`}
                className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${cardStyles}`}
              >
                {idx === 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E30A17] to-[#FF6B73]"
                  />
                )}
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#686868]">
                    Illustrative Rate · ₹{rate} / graft
                  </p>
                </div>

                <motion.p
                  key={`${rate}-${total}`}
                  initial={shouldReduceMotion ? false : { opacity: 0.65, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-3 font-display text-3xl font-extrabold tracking-tight tabular-nums text-[#171717] sm:text-[32px]"
                >
                  {formatInr(total)}
                </motion.p>

                <div className="mt-3 inline-flex items-center rounded-full border border-[#171717]/8 bg-white/80 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-[#525252]">
                  {formatNumber(grafts)} grafts × ₹{rate}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#686868]">
                  Base arithmetic before applicable taxes &amp; extras
                </p>
              </div>
            );
          })}
        </div>

        {/* Explicit Caveat + CTA */}
        <div className="mt-7 flex flex-col gap-4 border-t border-[#EFEFEF] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-relaxed text-[#686868] sm:text-sm">
            Every amount above is illustrative arithmetic only, not Ryan
            Clinic&rsquo;s actual tariff, a quote, or a guarantee of final
            treatment cost.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_-14px_rgba(227,10,23,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
          >
            Request an Individual Quote
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
