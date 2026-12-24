"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { EASE } from "@/lib/motion";
import {
  CONSULTATION_TYPE_OPTIONS,
  OPEN_CONSULTATION_POPUP_EVENT,
  validateConsultationForm,
} from "@/lib/whatsappConsultation";
import { FormPrivacyNotice } from "@/components/shared/PrivacyPolicyContext";
import { submitLead } from "@/lib/leadSubmission";
import { trackCta } from "@/lib/ctaTracker";

const FIRST_VISIT_DELAY_MS = 3000;
const EXCLUDED_ROUTE_PREFIXES = [
  "/admin",
  "/interview-form",
  "/book-consult",
  "/prp-form",
  "/contact-us",
];

function isExcludedRoute(pathname) {
  return EXCLUDED_ROUTE_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );
}

const INITIAL_VALUES = {
  fullName: "",
  phone: "",
  email: "",
  consultationType: CONSULTATION_TYPE_OPTIONS[0],
  message: "",
  website: "",
};

export default function ConsultationPopupModal({
  initialAutoDelayMs = FIRST_VISIT_DELAY_MS,
} = {}) {
  const pathname = usePathname() || "/";
  const prefersReducedMotion = useReducedMotion();
  const hasUsedInitialDelayRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [triggerMode, setTriggerMode] = useState("auto");
  const [triggerContext, setTriggerContext] = useState(null);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitStatus, setSubmitStatus] = useState("");
  const [fallbackWhatsappUrl, setFallbackWhatsappUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);
  const redirectTimerRef = useRef(null);
  const isOpenRef = useRef(false);
  const isSubmittingRef = useRef(false);

  const titleId = useId();
  const descId = useId();
  const nameInputRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    isSubmittingRef.current = isSubmitting;
  }, [isSubmitting]);

  const handleOpen = useCallback((mode = "auto", context = null) => {
    previousFocusRef.current = document.activeElement;
    setTriggerMode(mode);
    setTriggerContext(context || null);
    if (context?.service && CONSULTATION_TYPE_OPTIONS.includes(context.service)) {
      setValues((prev) => ({ ...prev, consultationType: context.service }));
    }
    setIsOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    if (redirectTimerRef.current) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
    setIsOpen(false);
  }, []);

  // Pathname-driven 3000ms auto-trigger on each eligible page visit / client navigation
  useEffect(() => {
    if (isExcludedRoute(pathname)) {
      return;
    }

    const timer = window.setTimeout(() => {
      // Never interrupt an active modal, form submission, or another dialog
      if (
        isOpenRef.current ||
        isSubmittingRef.current ||
        document.querySelector('[role="dialog"]')
      ) {
        return;
      }
      setSubmittedResult(null);
      setSubmitError("");
      setSubmitStatus("");
      setFallbackWhatsappUrl("");
      setErrors({});
      handleOpen("auto", null);
    }, (() => {
      if (!hasUsedInitialDelayRef.current) {
        hasUsedInitialDelayRef.current = true;
        return Math.max(0, Number(initialAutoDelayMs) || 0);
      }
      return FIRST_VISIT_DELAY_MS;
    })());

    return () => window.clearTimeout(timer);
  }, [pathname, handleOpen, initialAutoDelayMs]);

  // Listen for explicit CTA open events
  useEffect(() => {
    const onOpenEvent = (event) => {
      if (redirectTimerRef.current) {
        window.clearTimeout(redirectTimerRef.current);
        redirectTimerRef.current = null;
      }
      setSubmittedResult(null);
      setSubmitError("");
      setSubmitStatus("");
      setFallbackWhatsappUrl("");
      setErrors({});
      handleOpen("manual", event?.detail || null);
    };
    window.addEventListener(OPEN_CONSULTATION_POPUP_EVENT, onOpenEvent);
    return () =>
      window.removeEventListener(OPEN_CONSULTATION_POPUP_EVENT, onOpenEvent);
  }, [handleOpen]);

  // Lock background scroll, Escape close, and restore focus on close
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, handleClose]);

  // Move focus to close button when confirmation panel appears
  useEffect(() => {
    if (isOpen && submittedResult) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen, submittedResult]);

  function handleChange(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (submitError) {
      setSubmitError("");
      setSubmitStatus("");
    }
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    const validation = validateConsultationForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitStatus("");
    setFallbackWhatsappUrl("");

    const isGalleryContext =
      triggerContext?.redirectVariant === "gallery" ||
      String(triggerContext?.source || "").includes("gallery");

    const result = await submitLead({
      name: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      branch: triggerContext?.branch || "",
      doctor: triggerContext?.doctor || "",
      consultationType: values.consultationType,
      message: values.message.trim(),
      website: values.website,
      source:
        triggerContext?.source ||
        (triggerMode === "auto" ? "website-popup" : "manual-popup"),
      redirectVariant: isGalleryContext ? "gallery" : "",
    });

    setIsSubmitting(false);

    if (!result.ok || !result.persisted) {
      if (result.fieldErrors && Object.keys(result.fieldErrors).length > 0) {
        setErrors(result.fieldErrors);
      }
      setSubmitStatus(result.deliveryStatus || "confirmed_failure");
      setSubmitError(
        result.error ||
          "We could not confirm whether your request was saved. Please contact our desk on WhatsApp or +91-9911111247."
      );
      setFallbackWhatsappUrl(result.whatsappUrl || "");
      return;
    }

    trackCta({
      type: "form",
      ctaName: isGalleryContext
        ? "Gallery Lead Form Submission"
        : triggerMode === "auto"
          ? "Website Popup Submission"
          : "Manual Consultation Popup Submission",
      buttonLocation: isGalleryContext
        ? "Gallery Consultation Modal"
        : triggerMode === "auto"
          ? "Website Popup"
          : "Manual Consultation Modal",
    });

    setSubmittedResult(result);
    setValues(INITIAL_VALUES);

    // Redirect to privacy-safe WhatsApp destination ONLY after confirmed
    // lead capture for auto-popup and gallery booking flows.
    if ((triggerMode === "auto" || isGalleryContext) && result.whatsappUrl) {
      redirectTimerRef.current = window.setTimeout(() => {
        trackCta({
          type: "whatsapp",
          ctaName: isGalleryContext
            ? "Gallery Post-Capture WhatsApp Redirect"
            : "Popup Post-Capture WhatsApp Redirect",
          buttonLocation: isGalleryContext
            ? "Gallery Consultation Modal"
            : "Website Popup",
        });
        setIsOpen(false);
        window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      }, 800);
    }
  }

  function handleResetToEdit() {
    setSubmittedResult(null);
    setSubmitError("");
  }

  const backdropTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.22, ease: EASE };

  const panelMotion = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.01 } },
        exit: { opacity: 0, transition: { duration: 0.01 } },
      }
    : {
        initial: { opacity: 0, y: 18, scale: 0.97 },
        animate: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.28, ease: EASE },
        },
        exit: {
          opacity: 0,
          y: 10,
          scale: 0.98,
          transition: { duration: 0.18, ease: EASE },
        },
      };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={backdropTransition}
          onClick={handleClose}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#120A0A]/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            {...panelMotion}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-[540px] overflow-hidden rounded-3xl border border-[#171717]/10 bg-white shadow-2xl"
          >
            {/* Brand Red Editorial Top Bar */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17]"
            />

            {/* Header Band */}
            <div className="relative border-b border-[#EAEAEA] bg-[#FFF8F5] px-6 pb-5 pt-6 sm:px-8 sm:pt-7">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close consultation dialog"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717]/10 bg-white text-[#171717] transition-colors hover:border-[#E30A17]/40 hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] sm:right-5 sm:top-5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="pr-10 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                Ryan Clinic · Personal Consultation
              </p>
              <h2
                id={titleId}
                className="mt-2 pr-10 font-display text-2xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-[26px]"
              >
                Request a Hair Restoration Consultation
              </h2>
              <p
                id={descId}
                className="mt-2 text-sm leading-relaxed text-[#525252]"
              >
                Share your contact details and preferred consultation area. Our
                patient care desk will review your request and follow up promptly.
              </p>
            </div>

            {/* Body */}
            <div className="px-6 py-6 sm:px-8 sm:py-7">
              {submittedResult ? (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5] p-4">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E30A17]"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#171717]">
                        Consultation Request Received
                      </p>
                      <p className="text-xs leading-relaxed text-[#525252]">
                        {triggerMode === "auto"
                          ? "Your consultation request has been received by Ryan Clinic. Connecting you to our WhatsApp consultation team..."
                          : submittedResult.message ||
                            "Your consultation request has been received by Ryan Clinic. You may also chat with our care desk on WhatsApp below."}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    {submittedResult.whatsappUrl && (
                      <a
                        href={submittedResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Open WhatsApp Message</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={
                        submittedResult.persisted ? handleClose : handleResetToEdit
                      }
                      className="inline-flex items-center justify-center rounded-full border border-[#171717]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                    >
                      {submittedResult.persisted ? "Done" : "Edit Details"}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Honeypot spam protection */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => handleChange("website", e.target.value)}
                    aria-hidden="true"
                    className="hidden"
                  />

                  {submitError && (
                    <div
                      role="alert"
                      className={`rounded-xl border p-3.5 text-xs font-medium ${
                        submitStatus === "unknown_delivery"
                          ? "border-amber-300 bg-amber-50 text-amber-950"
                          : "border-[#F5C2C7] bg-[#FFF2F3] text-[#B90812]"
                      }`}
                    >
                      <p>{submitError}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        {fallbackWhatsappUrl && (
                          <a
                            href={fallbackWhatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-bold underline"
                          >
                            Continue on WhatsApp
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        <a
                          href="tel:+919911111247"
                          className="inline-flex items-center gap-1 font-bold underline"
                        >
                          Call +91-9911111247
                        </a>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rc-popup-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
                      >
                        Full Name <span className="text-[#E30A17]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="rc-popup-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.fullName}
                        onChange={(e) =>
                          handleChange("fullName", e.target.value)
                        }
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? "rc-popup-name-err" : undefined
                        }
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-white px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#737373] transition-colors focus:border-[#E30A17] focus:outline-none focus:ring-2 focus:ring-[#E30A17]/20"
                      />
                      {errors.fullName && (
                        <p
                          id="rc-popup-name-err"
                          role="alert"
                          className="mt-1 text-xs font-medium text-[#B90812]"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rc-popup-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
                      >
                        Phone Number <span className="text-[#E30A17]">*</span>
                      </label>
                      <input
                        id="rc-popup-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "rc-popup-phone-err" : undefined
                        }
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-white px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#737373] transition-colors focus:border-[#E30A17] focus:outline-none focus:ring-2 focus:ring-[#E30A17]/20"
                      />
                      {errors.phone && (
                        <p
                          id="rc-popup-phone-err"
                          role="alert"
                          className="mt-1 text-xs font-medium text-[#B90812]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rc-popup-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
                      >
                        Email{" "}
                        <span className="font-normal normal-case tracking-normal text-[#737373]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="rc-popup-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "rc-popup-email-err" : undefined
                        }
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-white px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#737373] transition-colors focus:border-[#E30A17] focus:outline-none focus:ring-2 focus:ring-[#E30A17]/20"
                      />
                      {errors.email && (
                        <p
                          id="rc-popup-email-err"
                          role="alert"
                          className="mt-1 text-xs font-medium text-[#B90812]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="rc-popup-type"
                        className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
                      >
                        Consultation Type
                      </label>
                      <select
                        id="rc-popup-type"
                        name="consultationType"
                        value={values.consultationType}
                        onChange={(e) =>
                          handleChange("consultationType", e.target.value)
                        }
                        aria-invalid={Boolean(errors.consultationType)}
                        className="mt-1.5 w-full rounded-xl border border-[#171717]/15 bg-white px-3.5 py-2.5 text-sm text-[#171717] transition-colors focus:border-[#E30A17] focus:outline-none focus:ring-2 focus:ring-[#E30A17]/20"
                      >
                        {CONSULTATION_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rc-popup-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#171717]"
                    >
                      Message{" "}
                      <span className="font-normal normal-case tracking-normal text-[#737373]">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="rc-popup-message"
                      name="message"
                      rows={3}
                      maxLength={600}
                      value={values.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "rc-popup-message-err" : undefined
                      }
                      placeholder="Preferred city, timing, or any questions for the consultation..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-[#171717]/15 bg-white px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#737373] transition-colors focus:border-[#E30A17] focus:outline-none focus:ring-2 focus:ring-[#E30A17]/20"
                    />
                    {errors.message && (
                      <p
                        id="rc-popup-message-err"
                        role="alert"
                        className="mt-1 text-xs font-medium text-[#B90812]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isSubmitting
                        ? "Submitting..."
                        : "Request Consultation"}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </button>

                  <p className="flex items-start gap-2 text-[11px] leading-relaxed text-[#686868]">
                    <ShieldCheck
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E30A17]"
                    />
                    <span>
                      Your details are sent securely to Ryan Clinic&rsquo;s
                      consultation desk. We never share private details in
                      WhatsApp URLs.
                    </span>
                  </p>
                  <FormPrivacyNotice className="pl-5" />
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
