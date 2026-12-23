"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import BeforeAfterComparisonSlider from "@/components/national/BeforeAfterComparisonSlider";
import { isApprovedBeforeAfterCase } from "@/data/patientGalleryData";

/**
 * Shared accessible fullscreen lightbox modal for patient portraits and
 * verified before-and-after comparisons.
 * Handles Escape-to-close, backdrop click, body scroll lock/restore,
 * focus management, and optional ArrowLeft/ArrowRight navigation.
 */
export default function PatientLightboxModal({
  isOpen,
  onClose,
  item,
  title,
  ariaLabel,
  footerNote = "Individual portrait · Individual outcomes vary.",
  ctaLabel = "Book Consultation",
  ctaHref = "/contact-us",
  onPrev = null,
  onNext = null,
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";

    function onKey(e) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // Do not hijack arrow keys when the comparison slider handle has focus
      if (e.target?.getAttribute?.("role") === "slider") return;
      if (e.key === "ArrowRight" && onNext) onNext();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !item) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel || item.alt}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAEAEA] px-4 py-3">
          <p className="text-sm font-bold text-[#171717]">
            {title || item.label || item.alt}
          </p>
          <button
            ref={closeBtnRef}
            type="button"
            aria-label="Close image viewer"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#171717] hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        {isApprovedBeforeAfterCase(item) ? (
          <>
            <BeforeAfterComparisonSlider
              key={item.id}
              beforeSrc={item.beforeSrc}
              beforeAlt={item.beforeAlt || `Before — ${item.alt}`}
              afterSrc={item.afterSrc}
              afterAlt={item.afterAlt || `After — ${item.alt}`}
            />
            {(item.technique ||
              item.graftCount ||
              item.treatedArea ||
              item.branch ||
              item.elapsedTime ||
              item.clinicalContext) && (
              <div className="border-t border-[#EAEAEA] bg-white px-4 py-3 text-xs text-[#525252]">
                <div className="flex flex-wrap gap-2">
                  {[
                    item.technique,
                    item.graftCount,
                    item.treatedArea,
                    item.branch,
                    item.elapsedTime,
                  ]
                    .filter(Boolean)
                    .map((meta) => (
                      <span
                        key={meta}
                        className="rounded-full border border-[#EAEAEA] bg-[#FAF6F4] px-2.5 py-0.5 font-semibold text-[#171717]"
                      >
                        {meta}
                      </span>
                    ))}
                </div>
                {item.clinicalContext && (
                  <p className="mt-2 leading-relaxed">{item.clinicalContext}</p>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="relative aspect-square max-h-[65vh] w-full bg-[#171717]">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-contain"
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-4 bg-[#FFF8F5] px-4 py-3 text-xs text-[#686868]">
          <span>{footerNote}</span>
          <Link
            href={
              isApprovedBeforeAfterCase(item) && item.relatedServiceHref
                ? item.relatedServiceHref
                : ctaHref
            }
            onClick={onClose}
            className="shrink-0 font-semibold text-[#E30A17] hover:underline"
          >
            {ctaLabel} →
          </Link>
        </div>
      </div>
    </div>
  );
}
