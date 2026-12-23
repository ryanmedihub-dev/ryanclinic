"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EASE, VIEWPORT } from "@/lib/motion";
import { trackCta } from "@/lib/ctaTracker";

const DIRECT_CONSULTATION_WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=+919217958539&text=Hi,%20I%20visited%20your%20website.%20I%20want%20a%20free%20consultation.";

export default function PremiumConsultationCta({
  eyebrow = "Ryan Clinic · Personal Consultation",
  heading = null,
  lineOne = "Ready to see",
  lineTwo = "what’s possible?",
  body = null,
  ctaLabel = "Discuss Your Consultation",
  ctaHref = "/contact-us",
  secondaryLabel = "Contact Our Team",
  secondaryHref = "/contact-us",
  disclaimer = null,
  headingId = "consultation-cta-heading",
}) {
  return (
    <section
      aria-labelledby={headingId}
      className="relative overflow-hidden border-b border-white/10 bg-[#111113] py-12 text-white sm:py-16 md:py-20"
    >
      {/* Subtle radial red ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(227, 10, 23, 0.16) 0%, rgba(227, 10, 23, 0.04) 40%, rgba(17, 17, 19, 0) 70%)",
        }}
      />

      <div className="rc-container relative flex flex-col items-center justify-center">
        {/* Centered responsive circular orbit & content composition */}
        <div className="relative flex min-h-[350px] w-full max-w-[344px] flex-col items-center justify-center py-8 text-center sm:min-h-[500px] sm:max-w-[520px] md:min-h-[580px] md:max-w-[600px]">
          {/* Decorative fine circular outline + orbiting red accent dot */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="relative aspect-square w-[336px] sm:w-[500px] md:w-[580px]">
              <svg
                viewBox="0 0 660 660"
                fill="none"
                className="h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="330"
                  cy="330"
                  r="322"
                  stroke="rgba(255, 255, 255, 0.06)"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="330"
                  cy="330"
                  r="322"
                  stroke="rgba(255, 255, 255, 0.24)"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  transform="rotate(-90 330 330)"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 1.5, ease: EASE }}
                />
              </svg>

              {/* Orbiting red accent dot (disabled by MotionConfig reducedMotion="user") */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 26,
                  ease: "linear",
                }}
              >
                <span className="absolute left-1/2 top-[1.21%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E30A17] shadow-[0_0_16px_4px_rgba(227,10,23,0.75)]" />
              </motion.div>
            </div>
          </div>

          {/* Foreground editorial content */}
          <div className="relative z-10 flex max-w-[280px] flex-col items-center sm:max-w-[420px] md:max-w-[460px]">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.55, ease: EASE, delay: 0.08 }}
              className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/65 sm:text-[11px] sm:tracking-[0.26em]"
            >
              {eyebrow}
            </motion.p>

            <motion.h2
              id={headingId}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.65, ease: EASE, delay: 0.18 }}
              className="mt-3 font-display text-[28px] font-extrabold leading-[1.08] tracking-tight text-white sm:mt-4 sm:text-4xl md:text-[42px]"
            >
              {heading ? (
                heading
              ) : (
                <>
                  <span className="block font-extrabold">{lineOne}</span>
                  <span className="mt-1 block font-normal italic text-white/80">
                    {lineTwo}
                  </span>
                </>
              )}
            </motion.h2>

            {body ? (
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE, delay: 0.28 }}
                className="mt-3 max-w-md text-sm leading-relaxed text-white/75 sm:mt-4 sm:text-base"
              >
                {body}
              </motion.p>
            ) : null}

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE, delay: 0.36 }}
              className="mt-5 flex flex-col items-center gap-3 sm:mt-6 sm:flex-row sm:gap-3.5"
            >
              <a
                href={DIRECT_CONSULTATION_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-tracked="1"
                onClick={() =>
                  trackCta({
                    type: "whatsapp",
                    ctaName: ctaLabel || "Book a Consultation",
                    buttonLocation: "Bottom Consultation CTA",
                  })
                }
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E30A17] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(227,10,23,0.75)] transition-colors duration-200 hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113] sm:px-8 sm:py-4"
              >
                <span>{ctaLabel}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                />
              </a>

              {secondaryLabel && secondaryHref ? (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white/90 transition-colors hover:border-white hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113] sm:py-4"
                >
                  {secondaryLabel}
                </Link>
              ) : null}
            </motion.div>
          </div>
        </div>

        {/* Medical disclaimer cleanly placed below the circular composition */}
        {disclaimer ? (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE, delay: 0.42 }}
            className="mt-5 max-w-2xl border-t border-white/15 pt-4 text-center text-xs leading-relaxed text-white/65 sm:mt-6"
          >
            {disclaimer}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}
