"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

/**
 * Accessible, pointer/touch/keyboard interactive Before-and-After comparison slider.
 * Renders only when verified same-patient beforeSrc and afterSrc are provided.
 */
export default function BeforeAfterComparisonSlider({
  beforeSrc,
  beforeAlt = "Before hair transplant",
  afterSrc,
  afterAlt = "After hair transplant",
  initialPosition = 50,
}) {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const updatePositionFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  function handlePointerDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  }

  function handlePointerMove(e) {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  }

  function handlePointerUp(e) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  }

  function handleKeyDown(e) {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      e.stopPropagation();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      setPosition(100);
    }
  }

  const rounded = Math.round(position);

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative aspect-[4/3.6] max-h-[65vh] w-full select-none overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#171717] touch-none"
    >
      {/* After image (full base layer) */}
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        sizes="(max-width: 768px) 100vw, 768px"
        draggable={false}
        className="pointer-events-none object-cover object-top"
      />

      {/* Before image (clipped overlay layer, pixel-aligned) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          draggable={false}
          className="object-cover object-top"
        />
      </div>

      {/* Clear Before / After labels */}
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#171717]/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs">
        Before
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#E30A17]/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs">
        After
      </span>

      {/* Vertical divider line + keyboard-focusable slider handle */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)]"
        style={{ left: `${position}%` }}
      >
        <button
          type="button"
          role="slider"
          aria-label="Before and after image comparison slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={rounded}
          aria-valuetext={`${rounded}% before image visible, ${100 - rounded}% after image visible`}
          onKeyDown={handleKeyDown}
          className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-white bg-[#E30A17] text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171717]"
        >
          <ChevronsLeftRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
