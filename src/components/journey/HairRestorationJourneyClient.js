"use client";

import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowDown,
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronRight,
  Info,
  Sparkles,
} from "lucide-react";
import { JOURNEY_CONTENT } from "@/data/journeyData";
import { openConsultationPopup } from "@/lib/whatsappConsultation";
import { JourneyStageDiagram } from "@/components/journey/JourneyStageVisuals";
import {
  buildMasterJourneyTimeline,
  createInitialJourneyState,
  gsapScrollToChapter,
} from "@/components/journey/journeyTimeline";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Dynamically import WebGL Canvas isolated strictly to /hair-restoration-journey
const Journey3DCanvas = dynamic(
  () => import("@/components/journey/Journey3DCanvas"),
  { ssr: false }
);

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function detectWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

const emptySubscribe = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

function subscribeMediaQuery(query, cb) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function useMediaQuery(query) {
  return useSyncExternalStore(
    (cb) => subscribeMediaQuery(query, cb),
    () =>
      typeof window !== "undefined" ? window.matchMedia(query).matches : false,
    () => false
  );
}

let cachedWebGLSupport = null;
function getWebGLSnapshot() {
  if (cachedWebGLSupport === null) {
    cachedWebGLSupport = detectWebGL();
  }
  return cachedWebGLSupport;
}

function getHeaderOffsetPx() {
  if (typeof window === "undefined") return 81;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    "--header-height"
  );
  const parsed = parseFloat(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 81;
}

const EXPLORE_CARDS = [
  {
    eyebrow: "Surgical Techniques",
    title: "Explore Services",
    description:
      "Compare FUE, Sapphire FUE, male, and female hair restoration guides tailored to individual donor capacity.",
    href: "/fue-hair-transplant",
    cta: "View FUE Guide",
  },
  {
    eyebrow: "Transparent Planning",
    title: "Hair Transplant Cost Guide",
    description:
      "Understand graft-based cost calculation, quote inclusions, and the interactive budget estimator.",
    href: "/hair-transplant-cost",
    cta: "Open Cost Guide",
  },
  {
    eyebrow: "Clinical Oversight",
    title: "Meet Our Doctors",
    description:
      "Learn what qualifications, registration details, and surgical responsibilities to confirm before booking.",
    href: "/doctors",
    cta: "View Doctor Directory",
  },
  {
    eyebrow: "Evaluating Outcomes",
    title: "Results & Recovery Guide",
    description:
      "Understand how to evaluate comparable photographs, graft details, and realistic growth timelines.",
    href: "/hair-transplant-results",
    cta: "Learn How to Compare",
  },
];

const CHAPTER_FALLBACK_MEDIA = [
  { img: "/images/clinic/service-3.jpg", diagramIdx: 0 },
  { img: "/images/clinic/service-2.jpg", diagramIdx: 0 },
  { img: "/images/clinic/service-1.jpg", diagramIdx: 2 },
  { img: "/images/clinic/turkey-1.jpeg", diagramIdx: 3 },
  { img: "/images/clinic/turkey-2.jpeg", diagramIdx: 4 },
  { img: "/images/clinic/turkey-2.jpeg", diagramIdx: 4 },
  { img: "/images/clinic/service-3.jpg", diagramIdx: 4 },
  { img: "/images/clinic/team-gallery.jpg", diagramIdx: 5 },
  { img: "/images/clinic/team-gallery.jpg", diagramIdx: 5 },
];

/**
 * Illustrated 9-Chapter Light-Editorial Fallback (used when WebGL is unavailable,
 * fails, JavaScript is disabled, or prefers-reduced-motion is enabled).
 */
function IllustratedFallbackJourney({ chapters }) {
  return (
    <div className="journey-fallback-experience bg-[#F6F3EF] py-14 text-[#141416] md:py-20">
      <div className="rc-container">
        <div className="mb-10 max-w-3xl">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#E30A17]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E30A17]">
              {JOURNEY_CONTENT.eyebrow} · 09 Chapters
            </span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#141416] sm:text-5xl">
            {JOURNEY_CONTENT.h1}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#4A4744] sm:text-base">
            {JOURNEY_CONTENT.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {chapters.map((ch, idx) => {
            const media =
              CHAPTER_FALLBACK_MEDIA[idx] || CHAPTER_FALLBACK_MEDIA[0];
            return (
              <article
                key={`fb-${ch.id}`}
                className="overflow-hidden rounded-2xl border border-[#141416]/10 bg-white shadow-[0_18px_42px_-30px_rgba(20,20,22,0.22)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#141416]/8 bg-[#F2ECE6]">
                  <Image
                    src={media.img}
                    alt={`${ch.shortLabel} educational illustration`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover opacity-20"
                  />
                  <div className="relative z-10 h-full w-full p-3">
                    <JourneyStageDiagram stageIndex={media.diagramIdx} />
                  </div>
                  <span className="absolute left-3 top-3 z-20 rounded-full border border-[#141416]/10 bg-white/92 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#E30A17] shadow-xs">
                    {ch.displayStat || `CHAPTER ${ch.number}`}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                    {ch.eyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-lg font-extrabold text-[#141416]">
                    {ch.headline}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#4A4744] sm:text-sm">
                    {ch.summary}
                  </p>
                  <p className="mt-3 text-[11px] font-medium text-[#736E6A]">
                    {ch.badge}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function HairRestorationJourneyClient() {
  const { chapters, stages, disclaimer, modelAttribution } = JOURNEY_CONTENT;

  // Single authoritative GSAP-animated scene state read by Three.js useFrame
  const journeyStateRef = useRef(null);
  if (journeyStateRef.current === null) {
    journeyStateRef.current = createInitialJourneyState();
  }

  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const loadingOverlayRef = useRef(null);
  const chapterTextRef = useRef(null);
  const clinicalNoteRef = useRef(null);
  const masterTriggerRef = useRef(null);
  const scrollTweenRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const mounted = useSyncExternalStore(
    emptySubscribe,
    getClientMounted,
    getServerMounted
  );
  const webglReady = useSyncExternalStore(
    emptySubscribe,
    getWebGLSnapshot,
    () => false
  );
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );
  const isMobile = useMediaQuery("(max-width: 1023px)");

  const [sceneLoaded, setSceneLoaded] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [activeChapter, setActiveChapter] = useState(0);
  const [hoveredChapter, setHoveredChapter] = useState(null);
  const [expandedDetail, setExpandedDetail] = useState(false);
  const [openReferenceStage, setOpenReferenceStage] = useState(0);

  // Pause WebGL frameloop when scrolled completely past the 3D section
  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted, webglReady, prefersReducedMotion]);

  const use3DExperience = mounted && webglReady && !prefersReducedMotion;

  // SINGLE AUTHORITATIVE GSAP MASTER TIMELINE + SCROLLTRIGGER
  useGSAP(
    () => {
      if (!use3DExperience || !trackRef.current) return;

      const masterTimeline = buildMasterJourneyTimeline({
        state: journeyStateRef.current,
        triggerEl: trackRef.current,
        progressBarEl: progressBarRef.current,
        getHeaderOffset: getHeaderOffsetPx,
        onChapterChange: (nextIdx) => {
          setActiveChapter(nextIdx);
          setExpandedDetail(false);
        },
      });
      masterTriggerRef.current = masterTimeline.scrollTrigger || null;

      let resizeTimer = null;
      const onResize = () => {
        if (resizeTimer) window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
      };
      window.addEventListener("resize", onResize, { passive: true });

      return () => {
        window.removeEventListener("resize", onResize);
        if (resizeTimer) window.clearTimeout(resizeTimer);
        if (scrollTweenRef.current) scrollTweenRef.current.kill();
        masterTriggerRef.current = null;
        masterTimeline.scrollTrigger?.kill();
        masterTimeline.kill();
      };
    },
    { scope: trackRef, dependencies: [use3DExperience, chapters.length] }
  );

  // GSAP Scene Reveal (replaces CSS opacity transitions)
  useGSAP(
    () => {
      if (!sceneLoaded || !loadingOverlayRef.current) return;
      gsap.to(loadingOverlayRef.current, {
        autoAlpha: 0,
        duration: 0.7,
        ease: "power2.out",
        overwrite: "auto",
      });
    },
    { dependencies: [sceneLoaded] }
  );

  // GSAP Editorial Typography Choreography on every chapter transition
  useGSAP(
    () => {
      if (!use3DExperience || !chapterTextRef.current) return;
      const nodes = chapterTextRef.current.querySelectorAll("[data-gsap-reveal]");
      if (!nodes.length) return;
      gsap.fromTo(
        nodes,
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    },
    { scope: chapterTextRef, dependencies: [use3DExperience, activeChapter] }
  );

  // GSAP Clinical Note expansion reveal
  useGSAP(
    () => {
      if (!expandedDetail || !clinicalNoteRef.current) return;
      gsap.fromTo(
        clinicalNoteRef.current,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" }
      );
    },
    { dependencies: [expandedDetail] }
  );

  // Desktop pointer tracking for mouse-responsive studio light & calm eye gaze
  function handleStagePointerMove(e) {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
  }

  function handleStagePointerLeave() {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }

  const handleSceneReady = useCallback(() => {
    setSceneLoaded(true);
  }, []);

  // GSAP-driven smooth chapter navigation
  function navigateToChapter(idx) {
    if (!trackRef.current) return;
    gsapScrollToChapter({
      trackEl: trackRef.current,
      scrollTrigger: masterTriggerRef.current,
      targetIndex: idx,
      totalChapters: chapters.length,
      getHeaderOffset: getHeaderOffsetPx,
      activeTweenRef: scrollTweenRef,
    });
  }

  function handleChapterKeyDown(e, idx) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      navigateToChapter(idx + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      navigateToChapter(idx - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      navigateToChapter(0);
    } else if (e.key === "End") {
      e.preventDefault();
      navigateToChapter(chapters.length - 1);
    }
  }

  const currentChapter = chapters[activeChapter] || chapters[0];
  const isRightAligned = currentChapter.layout === "right";
  const fallbackMedia =
    CHAPTER_FALLBACK_MEDIA[activeChapter] || CHAPTER_FALLBACK_MEDIA[0];

  return (
    <div className="bg-[#F6F3EF] text-[#141416]">
      {/* =====================================================================
          1. BOUNDED 9-CHAPTER PERSISTENT 3D CINEMATIC JOURNEY (LIGHT EDITORIAL)
             - Warm alabaster / off-white studio environment (#F4EFE9 -> #FBF9F6)
             - Single persistent WebGL <Canvas> driven by ONE master GSAP Timeline
             - Zero Tailwind/CSS animations or transitions used for choreography
         ===================================================================== */}
      {!mounted || use3DExperience ? (
        <section
          ref={trackRef}
          id="journey-3d-story"
          aria-label="Interactive 3D Hair Restoration Journey"
          className="journey-3d-track relative h-[760svh] bg-[#F4EFE9] lg:h-[900svh]"
        >
          {/* Sticky Full-Viewport Light-Studio 3D Stage — Strictly clamped inside trackRef */}
          <div
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            className="sticky top-[var(--header-height)] h-[calc(100svh-var(--header-height))] min-h-[560px] w-full overflow-hidden bg-[#F4EFE9]"
          >
            {/* Persistent 3D WebGL Canvas */}
            <div className="absolute inset-0 z-0">
              {use3DExperience && (
                <WebGLErrorBoundary
                  fallback={
                    <div className="relative h-full w-full bg-[#F6F3EF]">
                      <Image
                        src={fallbackMedia.img}
                        alt="Educational hair restoration journey illustration"
                        fill
                        sizes="100vw"
                        className="object-cover opacity-15"
                      />
                      <div className="relative z-10 flex h-full items-center justify-center p-10">
                        <div className="max-w-xl">
                          <JourneyStageDiagram
                            stageIndex={fallbackMedia.diagramIdx}
                          />
                        </div>
                      </div>
                    </div>
                  }
                >
                  <Journey3DCanvas
                    journeyStateRef={journeyStateRef}
                    pointerRef={pointerRef}
                    isMobile={isMobile}
                    isInView={isInView}
                    onSceneReady={handleSceneReady}
                  />
                </WebGLErrorBoundary>
              )}

              {/* Light-editorial visual loading layer (faded out cleanly by GSAP once GLB + shaders render) */}
              <div
                ref={loadingOverlayRef}
                aria-hidden={sceneLoaded}
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#F4EFE9]"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#FBF9F6] via-[#F4EFE9] to-[#E9E2DA]" />
                <div className="relative z-10 hidden w-full max-w-md opacity-45 lg:ml-[30%] lg:block">
                  <JourneyStageDiagram stageIndex={0} />
                </div>
              </div>
            </div>

            {/* Subtle warm-alabaster editorial scrims ensuring razor-sharp ink readability on mobile & desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#F4EFE9]/95 via-[#F4EFE9]/25 to-[#FBF9F6]/45 lg:bg-gradient-to-t lg:from-[#F4EFE9]/65 lg:via-transparent lg:to-[#FBF9F6]/30"
            />

            {/* Top Minimal Breadcrumb & Synthetic Model Disclosure Strip */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20">
              <div className="rc-container flex items-center justify-between gap-4 py-4">
                <nav
                  aria-label="Breadcrumb"
                  className="pointer-events-auto flex items-center gap-2 text-[11px] font-semibold tracking-wide text-[#6E6964]"
                >
                  <Link
                    href="/"
                    className="hover:text-[#141416] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    Home
                  </Link>
                  <ChevronRight
                    aria-hidden="true"
                    className="h-3 w-3 text-[#141416]/30"
                  />
                  <span className="text-[#141416]">
                    Hair Restoration Journey
                  </span>
                </nav>

                <span className="hidden items-center gap-2 rounded-full border border-[#141416]/10 bg-white/85 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#4A4744] shadow-[0_6px_20px_-12px_rgba(20,20,22,0.22)] backdrop-blur-md sm:inline-flex">
                  <Sparkles
                    aria-hidden="true"
                    className="h-3 w-3 text-[#E30A17]"
                  />
                  {currentChapter.badge}
                </span>
              </div>
            </div>

            {/* Main Spatial Editorial Typography Overlay (GSAP-choreographed reveals) */}
            <div className="pointer-events-none relative z-20 flex h-full flex-col justify-end pb-16 lg:justify-center lg:pb-16">
              <div className="rc-container">
                <div
                  className={`flex w-full ${
                    isRightAligned ? "lg:justify-end" : "lg:justify-start"
                  }`}
                >
                  <div
                    ref={chapterTextRef}
                    className="pointer-events-auto w-full max-w-xl rounded-2xl bg-[#F6F3EF]/82 p-3.5 backdrop-blur-sm sm:p-5 lg:max-w-[490px] lg:rounded-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none xl:max-w-[530px]"
                  >
                    {/* Eyebrow */}
                    <div
                      data-gsap-reveal
                      className="flex items-center gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="h-[2px] w-8 bg-[#E30A17]"
                      />
                      <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#C80A16]">
                        {currentChapter.eyebrow}
                      </span>
                    </div>

                    {/* Single Semantic H1 on page */}
                    <h1
                      id="journey-hero-heading"
                      data-gsap-reveal
                      className={
                        activeChapter === 0
                          ? "mt-2 text-xs font-bold uppercase tracking-[0.22em] text-[#6E6964]"
                          : "sr-only"
                      }
                    >
                      {JOURNEY_CONTENT.h1}
                    </h1>

                    {/* Oversized Cinematic Milestone Numeral (06 MONTHS / 01 YEAR / PRP 01–03) */}
                    {currentChapter.displayStat && (
                      <p
                        data-gsap-reveal
                        className="mt-2 font-display text-5xl font-black leading-[0.95] tracking-[-0.04em] text-[#141416] sm:text-6xl lg:text-7xl xl:text-[84px]"
                      >
                        {currentChapter.displayStat}
                      </p>
                    )}

                    {/* Chapter Headline */}
                    <h2
                      data-gsap-reveal
                      className={`mt-2.5 font-display font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141416] ${
                        currentChapter.displayStat
                          ? "text-xl sm:text-2xl lg:text-[26px]"
                          : "text-2xl sm:text-4xl lg:text-[42px] xl:text-[46px]"
                      }`}
                    >
                      {currentChapter.headline}
                    </h2>

                    {/* Concise Supporting Copy */}
                    <p
                      data-gsap-reveal
                      className="mt-3 text-sm leading-relaxed text-[#4A4744] sm:text-base"
                    >
                      {currentChapter.summary}
                    </p>

                    {/* Educational Hotspot + Expandable Clinical Note */}
                    <div
                      data-gsap-reveal
                      className="mt-4 flex flex-wrap items-center gap-3"
                    >
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#141416]/10 bg-white/88 px-3 py-1 text-[11px] font-semibold text-[#2E2C29] shadow-[0_6px_18px_-12px_rgba(20,20,22,0.2)] backdrop-blur-xs">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#E30A17]"
                        />
                        {currentChapter.hotspotLabel}
                      </span>

                      <button
                        type="button"
                        aria-expanded={expandedDetail}
                        onClick={() => setExpandedDetail((v) => !v)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#9A6E0C] underline-offset-4 hover:text-[#141416] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416]/40"
                      >
                        <span>
                          {expandedDetail
                            ? "Hide clinical note"
                            : "Clinical note"}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 ${
                            expandedDetail ? "scale-y-[-1]" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {expandedDetail && (
                      <p
                        ref={clinicalNoteRef}
                        className="mt-3 rounded-xl border border-[#141416]/10 bg-white/92 p-3.5 text-xs leading-relaxed text-[#4A4744] shadow-[0_12px_28px_-18px_rgba(20,20,22,0.22)] backdrop-blur-sm"
                      >
                        {currentChapter.details}
                      </p>
                    )}

                    {/* Chapter 01 Scroll Cue / Chapter 09 Consultation CTA */}
                    {activeChapter === 0 && (
                      <div
                        data-gsap-reveal
                        className="mt-6 flex flex-wrap items-center gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => navigateToChapter(1)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_14px_28px_-10px_rgba(227,10,23,0.45)] hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416] sm:text-sm"
                        >
                          <span>Start 3D Journey</span>
                          <ArrowDown aria-hidden="true" className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openConsultationPopup({
                              consultationType: "Hair Loss Consultation",
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full border border-[#141416]/18 bg-white/90 px-5 py-3 text-xs font-semibold text-[#141416] shadow-[0_8px_22px_-14px_rgba(20,20,22,0.2)] hover:border-[#141416]/45 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416]/40 sm:text-sm"
                        >
                          <Calendar
                            aria-hidden="true"
                            className="h-4 w-4 text-[#E30A17]"
                          />
                          <span>Book Consultation</span>
                        </button>
                      </div>
                    )}

                    {activeChapter === chapters.length - 1 && (
                      <div
                        data-gsap-reveal
                        className="mt-6 flex flex-wrap items-center gap-3"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            openConsultationPopup({
                              consultationType: "Hair Loss Consultation",
                            })
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white shadow-[0_14px_28px_-10px_rgba(227,10,23,0.45)] hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416]"
                        >
                          <span>Discuss Your Individual Plan</span>
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </button>
                        <Link
                          href="/hair-transplant-cost"
                          className="inline-flex items-center gap-2 rounded-full border border-[#141416]/18 bg-white/90 px-5 py-3 text-sm font-semibold text-[#141416] shadow-[0_8px_22px_-14px_rgba(20,20,22,0.2)] hover:border-[#141416]/45 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416]/40"
                        >
                          <span>Cost Guide</span>
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Bottom 9-Chapter Light-Editorial Progress Rail (Strictly contained inside sticky stage) */}
            <div className="absolute inset-x-0 bottom-0 z-30 border-t border-[#141416]/10 bg-[#FAF8F5]/92 backdrop-blur-md">
              {/* Scrubbed crimson hairline progress track driven by the master GSAP Timeline */}
              <div
                aria-hidden="true"
                className="relative h-[2px] w-full bg-[#141416]/8"
              >
                <span
                  ref={progressBarRef}
                  className="absolute inset-0 origin-left bg-gradient-to-r from-[#B90812] via-[#E30A17] to-[#C8941E]"
                />
              </div>

              <div className="rc-container py-2.5">
                <div className="flex items-center justify-between gap-4 pr-20 sm:pr-24">
                  <nav
                    aria-label="3D journey chapters"
                    className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto sm:gap-1.5"
                  >
                    {chapters.map((ch, idx) => {
                      const isActive = activeChapter === idx;
                      const isHovered = hoveredChapter === idx;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => navigateToChapter(idx)}
                          onMouseEnter={() => setHoveredChapter(idx)}
                          onMouseLeave={() => setHoveredChapter(null)}
                          onKeyDown={(e) => handleChapterKeyDown(e, idx)}
                          aria-current={isActive ? "step" : undefined}
                          aria-label={`Chapter ${ch.number}: ${ch.shortLabel}`}
                          className={`relative flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141416]/45 ${
                            isActive
                              ? "border-[#E30A17] bg-[#E30A17]/8 text-[#141416] shadow-[0_4px_12px_-6px_rgba(227,10,23,0.35)]"
                              : isHovered
                                ? "border-[#141416]/25 bg-white text-[#141416]"
                                : "border-[#141416]/10 bg-white/60 text-[#6E6964] hover:text-[#141416]"
                          }`}
                        >
                          <span
                            className={`font-mono ${
                              isActive ? "text-[#E30A17]" : ""
                            }`}
                          >
                            {ch.number}
                          </span>
                          <span
                            className={
                              isActive ? "inline" : "hidden xl:inline"
                            }
                          >
                            {ch.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </nav>

                  <span className="hidden shrink-0 font-mono text-[11px] font-bold text-[#6E6964] md:inline">
                    {currentChapter.number} / 09
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <IllustratedFallbackJourney chapters={chapters} />
      )}

      {/* =====================================================================
          2. SSR-COMPLETE EDUCATIONAL CLINICAL REFERENCE & MODEL ATTRIBUTION (LIGHT)
         ===================================================================== */}
      <section
        id="clinical-journey-reference"
        aria-labelledby="clinical-reference-heading"
        className="relative scroll-mt-24 border-t border-[#141416]/10 bg-[#FAF8F5] py-16 text-[#141416] md:py-24"
      >
        <div className="rc-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="inline-flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#E30A17]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E30A17]">
                  Complete Clinical Reference
                </span>
              </div>
              <h2
                id="clinical-reference-heading"
                className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#141416] sm:text-3xl"
              >
                Questions to Ask at Each Clinical Stage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4744]">
                {JOURNEY_CONTENT.clinicalNote}
              </p>
              <div className="mt-6 rounded-xl border border-[#141416]/10 bg-white p-4 text-xs leading-relaxed text-[#5C5752] shadow-[0_12px_30px_-24px_rgba(20,20,22,0.2)]">
                <p className="flex items-start gap-2">
                  <Info
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B8860B]"
                  />
                  <span>{modelAttribution}</span>
                </p>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {stages.map((stage, idx) => {
                const isOpen = openReferenceStage === idx;
                return (
                  <div
                    key={`ref-${stage.id}`}
                    className="overflow-hidden rounded-xl border border-[#141416]/10 bg-white shadow-[0_10px_28px_-24px_rgba(20,20,22,0.18)]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenReferenceStage(isOpen ? -1 : idx)
                      }
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FAF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs font-extrabold text-[#E30A17]">
                          {stage.number}
                        </span>
                        <span className="font-display text-sm font-bold text-[#141416] sm:text-base">
                          {stage.title}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 ${
                          isOpen
                            ? "scale-y-[-1] text-[#E30A17]"
                            : "text-[#736E6A]"
                        }`}
                      />
                    </button>
                    <div
                      className={
                        isOpen
                          ? "border-t border-[#141416]/8 bg-[#FDFCFB] px-5 py-4"
                          : "sr-only"
                      }
                    >
                      <p className="text-sm leading-relaxed text-[#2E2C29]">
                        {stage.summary}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#5C5752] sm:text-sm">
                        {stage.details}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-xs text-[#4A4744] sm:text-sm">
                        {stage.discussPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E30A17]"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CONTINUE EXPLORING (WARM LIGHT BAND — ZERO TIMELINE OVERLAP)
         ===================================================================== */}
      <section
        aria-labelledby="continue-exploring-heading"
        className="relative border-t border-[#141416]/8 border-b border-[#EAEAEA] bg-[#F6F1EC] py-16 text-[#171717] md:py-24"
      >
        <div className="rc-container">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#E30A17]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E30A17]">
                  Continue Exploring
                </span>
              </div>
              <h2
                id="continue-exploring-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#171717] sm:text-4xl"
              >
                Review Treatment Options &amp; Cost Factors
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/fue-hair-transplant"
                className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-semibold text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <span>Explore Services</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/hair-transplant-cost"
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <span>Hair Transplant Cost Guide</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_CARDS.map((card, idx) => (
              <Link
                key={card.href}
                href={card.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#141416]/10 bg-white p-6 shadow-[0_14px_34px_-26px_rgba(20,20,22,0.18)] hover:border-[#E30A17]/50 hover:shadow-[0_22px_48px_-28px_rgba(23,23,23,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                      {card.eyebrow}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#171717]/30">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-[#171717] group-hover:text-[#E30A17]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                    {card.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[#F0EAE8] pt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#171717] group-hover:text-[#E30A17]">
                  <span>{card.cta}</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-10 border-t border-[#141416]/10 pt-6 text-xs leading-relaxed text-[#686868]">
            {disclaimer}
          </p>
        </div>
      </section>
    </div>
  );
}
