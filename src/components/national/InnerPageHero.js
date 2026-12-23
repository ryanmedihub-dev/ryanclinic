"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ChevronRight } from "lucide-react";

gsap.registerPlugin(useGSAP);

/**
 * Reusable editorial inner-page banner for ryanclinic.com.
 * Features a brand-red left content panel, an angled diagonal division on desktop,
 * and a large medical photograph on the right — with a clean stacked mobile layout
 * and restrained GSAP entrance respecting prefers-reduced-motion.
 */
export default function InnerPageHero({
  parentBreadcrumb = null,
  breadcrumbLabel,
  eyebrow,
  h1,
  subhead = null,
  body,
  note = null,
  primaryCta = null,
  secondaryCta = null,
  imageSrc = "/images/clinic/service-1.jpg",
  imageAlt = "Ryan Clinic hair restoration medical team",
  headingId = "inner-page-hero-heading",
  compact = false,
}) {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const textEls = gsap.utils.toArray(".iph-stagger");
        const mediaEl = heroRef.current?.querySelector(".iph-media");

        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        tl.from(textEls, {
          opacity: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.07,
        });

        if (mediaEl) {
          tl.from(
            mediaEl,
            {
              opacity: 0,
              scale: 1.04,
              duration: 0.75,
            },
            0.12
          );
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-labelledby={headingId}
      className="relative overflow-hidden text-white"
      style={{
        backgroundImage:
          "linear-gradient(118deg, #5F0A14 0%, #720D18 22%, #B80E1C 58%, #E30A17 100%)",
        boxShadow: "inset 0 14px 28px -18px rgba(0, 0, 0, 0.5)",
      }}
    >
      {/* Subtle warm-red radial highlight near the diagonal image edge + left readability veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 54% 48%, rgba(255, 70, 70, 0.16) 0%, rgba(227, 10, 23, 0) 46%), linear-gradient(90deg, rgba(0, 0, 0, 0.16) 0%, rgba(0, 0, 0, 0.03) 50%, rgba(0, 0, 0, 0) 100%)",
        }}
      />

      {/* Ultra-subtle architectural grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Desktop right-side angled photographic panel (>= 1024px) */}
      {imageSrc ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[47%] lg:block"
          style={{
            clipPath: "polygon(13% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        >
          <div className="iph-media relative h-full w-full bg-[#171717]">
            <Image
              src={imageSrc}
              alt={imageAlt || h1}
              fill
              priority
              loading="eager"
              sizes="48vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#8F0B17]/40 via-transparent to-transparent" />
          </div>
        </div>
      ) : null}

      {/* Foreground content aligned to .rc-container */}
      <div
        className={
          compact
            ? "rc-container relative z-10 py-8 sm:py-10 lg:flex lg:min-h-[calc(100svh-70px)] lg:items-center lg:py-8 xl:min-h-[calc(100svh-72px)] xl:py-10"
            : "rc-container relative z-10 py-12 sm:py-16 lg:flex lg:min-h-[calc(100svh-70px)] lg:items-center lg:py-12 xl:min-h-[calc(100svh-72px)]"
        }
      >
        <div className={compact ? "lg:w-[54%] lg:pr-10" : "lg:w-[54%] lg:pr-10"}>
          {/* Breadcrumb: Home > Current Page */}
          <nav
            aria-label="Breadcrumb"
            className={`iph-stagger ${compact ? "mb-4" : "mb-6"}`}
          >
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[44px] -my-2.5 items-center py-2.5 pr-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-white/60" />
              </li>
              {parentBreadcrumb ? (
                <>
                  <li>
                    <Link
                      href={parentBreadcrumb.href}
                      className="inline-flex min-h-[44px] -my-2.5 items-center py-2.5 px-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {parentBreadcrumb.label}
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5 text-white/60" />
                  </li>
                </>
              ) : null}
              <li aria-current="page" className="text-white">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          {eyebrow ? (
            <p className="iph-stagger inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/85">
              <span aria-hidden="true" className="h-px w-7 bg-white/75" />
              {eyebrow}
            </p>
          ) : null}

          <h1
            id={headingId}
            className={
              compact
                ? "iph-stagger mt-3 max-w-xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[42px] xl:text-[46px]"
                : "iph-stagger mt-4 font-display text-3xl font-extrabold leading-[1.07] tracking-tight text-white sm:text-4xl lg:text-[46px] xl:text-[50px]"
            }
          >
            {h1}
          </h1>

          {subhead ? (
            <p
              className={`iph-stagger font-display font-semibold italic leading-snug text-white/95 ${
                compact ? "mt-3 text-base sm:text-lg" : "mt-4 text-lg sm:text-xl"
              }`}
            >
              {subhead}
            </p>
          ) : null}

          {body ? (
            <p
              className={`iph-stagger max-w-xl leading-relaxed text-white/90 ${
                compact ? "mt-3.5 text-sm sm:text-base" : "mt-5 text-base sm:text-lg"
              }`}
            >
              {body}
            </p>
          ) : null}

          {note ? (
            <p className="iph-stagger mt-5 max-w-xl rounded-2xl border border-white/20 bg-black/15 px-4 py-3 text-xs leading-relaxed text-white/90 sm:text-sm">
              {note}
            </p>
          ) : null}

          {(primaryCta || secondaryCta) && (
            <div
              className={`iph-stagger flex flex-col gap-3 sm:flex-row sm:flex-wrap ${
                compact ? "mt-6" : "mt-8"
              }`}
            >
              {primaryCta ? (
                <Link
                  href={primaryCta.href}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#E30A17] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.35)] transition-colors hover:bg-[#171717] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17]"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>
              ) : null}

              {secondaryCta ? (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17]"
                >
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          )}
        </div>

        {/* Mobile & Tablet clean stacked photograph (< 1024px) */}
        {imageSrc ? (
          <div className="iph-media relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/20 bg-[#171717] shadow-xl lg:hidden">
            <Image
              src={imageSrc}
              alt={imageAlt || h1}
              fill
              priority
              loading="eager"
              sizes="(max-width: 1024px) 92vw, 48vw"
              className="object-cover object-top"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
