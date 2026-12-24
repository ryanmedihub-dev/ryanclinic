import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Authoritative 9-chapter choreography specification consumed EXCLUSIVELY by
 * the single master GSAP Timeline (`buildMasterJourneyTimeline`).
 * Light-theme daylight calibrated with subtle, medically appropriate human facial arc:
 * Ch 01 (calm/thoughtful) -> Ch 02 (attentive) -> Ch 03–04 (calm procedural focus) ->
 * Ch 05–07 (relaxed follow-up softness) -> Ch 08 (gentle confidence) -> Ch 09 (relaxed warm confidence).
 */
export const CHAPTER_CHOREOGRAPHY = [
  // Chapter 01 — Initial Assessment: calm, thoughtful neutral expression, patient framed right
  {
    id: "ch01",
    camX: 0.0, camY: 0.92, camZ: 10.6,
    targetX: 0.3, targetY: 0.72, targetZ: 0.0,
    headX: 2.15, headY: -0.35, headZ: 0.0,
    headRotX: 0.05, headRotY: -0.32, headRotZ: 0.0,
    headScale: 0.88,
    hairlineDraw: 0.0,
    donorHighlight: 0.0,
    fueVis: 0.0,
    choiVis: 0.0,
    prpVis: 0.0,
    graftVis: 0.0,
    hairGrowth: 0.0,
    morphBrowConcern: 0.42,
    morphBrowLift: 0.0,
    morphMouthSmile: 0.0,
    morphCheekSquint: 0.0,
    rimR: 0.94, rimG: 0.91, rimB: 0.88, // clean warm-alabaster studio rim
    rimIntensity: 1.5,
    keyIntensity: 1.38,
  },
  // Chapter 02 — Hairline Design: attentive, focused, eyes naturally open, GLSL crimson hairline draws
  {
    id: "ch02",
    camX: -0.2, camY: 1.95, camZ: 8.2,
    targetX: -0.62, targetY: 1.58, targetZ: 0.25,
    headX: -1.78, headY: -0.26, headZ: 0.2,
    headRotX: 0.18, headRotY: 0.22, headRotZ: 0.0,
    headScale: 0.88,
    hairlineDraw: 1.0,
    donorHighlight: 0.0,
    fueVis: 0.0,
    choiVis: 0.0,
    prpVis: 0.0,
    graftVis: 0.0,
    hairGrowth: 0.0,
    morphBrowConcern: 0.08,
    morphBrowLift: 0.14,
    morphMouthSmile: 0.0,
    morphCheekSquint: 0.0,
    rimR: 0.95, rimG: 0.88, rimB: 0.86,
    rimIntensity: 1.65,
    keyIntensity: 1.42,
  },
  // Chapter 03 — Rear Donor FUE Extraction: smooth 180° quaternion spin, FUE micro-punch & magnified follicle
  {
    id: "ch03",
    camX: 0.2, camY: 1.35, camZ: 9.4,
    targetX: 0.0, targetY: 0.85, targetZ: 0.0,
    headX: -2.35, headY: -0.35, headZ: 0.0,
    headRotX: 0.09, headRotY: 2.86, headRotZ: 0.0,
    headScale: 0.84,
    hairlineDraw: 0.0,
    donorHighlight: 1.0,
    fueVis: 1.0,
    choiVis: 0.0,
    prpVis: 0.0,
    graftVis: 0.0,
    hairGrowth: 0.0,
    morphBrowConcern: 0.0,
    morphBrowLift: 0.08,
    morphMouthSmile: 0.0,
    morphCheekSquint: 0.0,
    rimR: 0.94, rimG: 0.88, rimB: 0.78,
    rimIntensity: 1.6,
    keyIntensity: 1.4,
  },
  // Chapter 04 — Choi Pen Implantation: relaxed educational focus, Choi pen cleanly in center gap, zero PRP
  {
    id: "ch04",
    camX: -0.1, camY: 2.15, camZ: 8.8,
    targetX: 0.35, targetY: 1.32, targetZ: 0.15,
    headX: 2.1, headY: -0.35, headZ: 0.1,
    headRotX: 0.24, headRotY: -0.44, headRotZ: 0.0,
    headScale: 0.88,
    hairlineDraw: 0.72,
    donorHighlight: 0.0,
    fueVis: 0.0,
    choiVis: 1.0,
    prpVis: 0.0,
    graftVis: 1.0,
    hairGrowth: 0.0,
    morphBrowConcern: 0.0,
    morphBrowLift: 0.12,
    morphMouthSmile: 0.06,
    morphCheekSquint: 0.0,
    rimR: 0.95, rimG: 0.89, rimB: 0.87,
    rimIntensity: 1.65,
    keyIntensity: 1.42,
  },
  // Chapter 05 — Optional PRP Session 01: calm follow-up expression, golden-amber PRP vial
  {
    id: "ch05",
    camX: 0.0, camY: 1.1, camZ: 9.8,
    targetX: 0.25, targetY: 0.75, targetZ: 0.0,
    headX: 1.72, headY: -0.38, headZ: 0.0,
    headRotX: 0.06, headRotY: -0.26, headRotZ: 0.0,
    headScale: 0.86,
    hairlineDraw: 0.0,
    donorHighlight: 0.0,
    fueVis: 0.0,
    choiVis: 0.0,
    prpVis: 1.0,
    graftVis: 0.78,
    hairGrowth: 0.0,
    morphBrowConcern: 0.0,
    morphBrowLift: 0.18,
    morphMouthSmile: 0.12,
    morphCheekSquint: 0.06,
    rimR: 0.96, rimG: 0.85, rimB: 0.62, // subtle warm golden rim
    rimIntensity: 1.85,
    keyIntensity: 1.4,
  },
  // Chapter 06 — Optional PRP Session 02: slightly more relaxed, normal early shedding transition
  {
    id: "ch06",
    camX: 0.0, camY: 1.18, camZ: 9.6,
    targetX: -0.15, targetY: 0.82, targetZ: 0.0,
    headX: -1.78, headY: -0.35, headZ: 0.0,
    headRotX: 0.1, headRotY: 0.28, headRotZ: 0.0,
    headScale: 0.87,
    hairlineDraw: 0.0,
    donorHighlight: 0.0,
    fueVis: 0.0,
    choiVis: 0.0,
    prpVis: 0.45,
    graftVis: 0.35,
    hairGrowth: 0.08,
    morphBrowConcern: 0.0,
    morphBrowLift: 0.24,
    morphMouthSmile: 0.18,
    morphCheekSquint: 0.1,
    rimR: 0.94, rimG: 0.88, rimB: 0.76,
    rimIntensity: 1.6,
    keyIntensity: 1.38,
  },
  // Chapter 07 — Optional PRP Session 03: subtle positive softness as fine early growth begins
  {
    id: "ch07",
    camX: -0.15, camY: 1.32, camZ: 9.4,
    targetX: -0.2, targetY: 0.92, targetZ: 0.0,
    headX: -1.85, headY: -0.35, headZ: 0.1,
    headRotX: 0.11, headRotY: 0.44, headRotZ: 0.0,
    headScale: 0.88,
    hairlineDraw: 0.0,
    donorHighlight: 0.0,
    fueVis: 0.0,
    choiVis: 0.0,
    prpVis: 0.12,
    graftVis: 0.12,
    hairGrowth: 0.34,
    morphBrowConcern: 0.0,
    morphBrowLift: 0.32,
    morphMouthSmile: 0.3,
    morphCheekSquint: 0.16,
    rimR: 0.95, rimG: 0.91, rimB: 0.88,
    rimIntensity: 1.6,
    keyIntensity: 1.4,
  },
  // Chapter 08 — 06 MONTHS: gentle confidence, mild natural smile, developing illustrative hairline
  {
    id: "ch08",
    camX: 0.0, camY: 1.12, camZ: 10.3,
    targetX: -0.2, targetY: 0.84, targetZ: 0.0,
    headX: -2.08, headY: -0.35, headZ: 0.0,
    headRotX: 0.06, headRotY: 0.3, headRotZ: 0.0,
    headScale: 0.9,
    hairlineDraw: 0.0,
    donorHighlight: 0.0,
    fueVis: 0.0,
    choiVis: 0.0,
    prpVis: 0.0,
    graftVis: 0.0,
    hairGrowth: 0.68,
    morphBrowConcern: 0.0,
    morphBrowLift: 0.44,
    morphMouthSmile: 0.5,
    morphCheekSquint: 0.34,
    rimR: 0.96, rimG: 0.91, rimB: 0.89,
    rimIntensity: 1.7,
    keyIntensity: 1.44,
  },
  // Chapter 09 — 01 YEAR: relaxed, confident, subtly warmer & positive reveal on right
  {
    id: "ch09",
    camX: 0.0, camY: 1.0, camZ: 10.1,
    targetX: 0.25, targetY: 0.8, targetZ: 0.0,
    headX: 2.02, headY: -0.32, headZ: 0.1,
    headRotX: 0.03, headRotY: -0.18, headRotZ: 0.0,
    headScale: 0.92,
    hairlineDraw: 0.0,
    donorHighlight: 0.0,
    fueVis: 0.0,
    choiVis: 0.0,
    prpVis: 0.0,
    graftVis: 0.0,
    hairGrowth: 1.0,
    morphBrowConcern: 0.0,
    morphBrowLift: 0.56,
    morphMouthSmile: 0.72,
    morphCheekSquint: 0.52,
    rimR: 0.97, rimG: 0.92, rimB: 0.9,
    rimIntensity: 1.85,
    keyIntensity: 1.48,
  },
];

export function createInitialJourneyState() {
  const first = CHAPTER_CHOREOGRAPHY[0];
  return {
    progress: 0,
    ...first,
  };
}

/**
 * Creates the SINGLE authoritative GSAP Master Timeline bound to GSAP ScrollTrigger.
 * Tuned with velvety `sine.inOut` easing & `scrub: 0.65` for smooth, deliberate,
 * uninterrupted editorial transitions across all 9 chapters.
 */
export function buildMasterJourneyTimeline({
  state,
  triggerEl,
  progressBarEl,
  getHeaderOffset,
  onChapterChange,
}) {
  const chapterCount = CHAPTER_CHOREOGRAPHY.length;
  let lastChapterIdx = 0;

  Object.assign(state, CHAPTER_CHOREOGRAPHY[0], { progress: 0 });

  const tl = gsap.timeline({
    defaults: {
      duration: 1,
      ease: "sine.inOut",
    },
    scrollTrigger: {
      trigger: triggerEl,
      start: () => `top ${getHeaderOffset()}px`,
      end: "bottom bottom",
      scrub: 0.65,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        state.progress = self.progress;
        const nextIdx = Math.min(
          chapterCount - 1,
          Math.max(0, Math.round(self.progress * (chapterCount - 1)))
        );
        if (nextIdx !== lastChapterIdx) {
          lastChapterIdx = nextIdx;
          onChapterChange(nextIdx);
        }
      },
    },
  });

  tl.addLabel("chapter-0", 0);

  for (let i = 1; i < chapterCount; i++) {
    const kf = CHAPTER_CHOREOGRAPHY[i];
    const { id: _unusedId, ...numericTargets } = kf;
    void _unusedId;

    tl.to(state, numericTargets, i - 1);
    tl.addLabel(`chapter-${i}`, i);
  }

  if (progressBarEl) {
    gsap.set(progressBarEl, { scaleX: 0, transformOrigin: "left center" });
    tl.to(
      progressBarEl,
      {
        scaleX: 1,
        duration: chapterCount - 1,
        ease: "none",
      },
      0
    );
  }

  return tl;
}

/**
 * GSAP-choreographed chapter navigation bound directly to exact ScrollTrigger coordinates.
 */
export function gsapScrollToChapter({
  trackEl,
  scrollTrigger,
  targetIndex,
  totalChapters,
  getHeaderOffset,
  activeTweenRef,
}) {
  if (!trackEl || typeof window === "undefined") return;

  const clamped = Math.max(0, Math.min(totalChapters - 1, targetIndex));
  const frac = clamped / (totalChapters - 1);
  let targetY = 0;

  if (
    scrollTrigger &&
    Number.isFinite(scrollTrigger.start) &&
    Number.isFinite(scrollTrigger.end)
  ) {
    targetY = Math.max(
      0,
      Math.round(
        scrollTrigger.start + (scrollTrigger.end - scrollTrigger.start) * frac
      )
    );
  } else {
    const headerOffset = getHeaderOffset();
    const trackTop =
      trackEl.getBoundingClientRect().top + window.scrollY - headerOffset;
    const scrollable = Math.max(
      1,
      trackEl.offsetHeight - window.innerHeight + headerOffset
    );
    targetY = Math.max(0, Math.round(trackTop + scrollable * frac));
  }

  if (activeTweenRef?.current) {
    activeTweenRef.current.kill();
  }

  const proxy = { y: window.scrollY };
  const tween = gsap.to(proxy, {
    y: targetY,
    duration: 0.85,
    ease: "power2.inOut",
    onUpdate: () => {
      window.scrollTo(0, proxy.y);
      ScrollTrigger.update();
    },
    onComplete: () => {
      window.scrollTo(0, targetY);
      ScrollTrigger.update();
    },
  });

  if (activeTweenRef) {
    activeTweenRef.current = tween;
  }
  return tween;
}
