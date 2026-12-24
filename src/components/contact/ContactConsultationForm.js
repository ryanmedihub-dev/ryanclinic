"use client";

import { FormPrivacyNotice } from "@/components/shared/PrivacyPolicyContext";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import {
  CONSULTATION_TYPE_OPTIONS,
  validateConsultationForm,
} from "@/lib/whatsappConsultation";
import { submitLead } from "@/lib/leadSubmission";
import { trackCta } from "@/lib/ctaTracker";

const BRANCH_OPTIONS = [
  "Delhi Clinic",
  "Mumbai Clinic",
  "Hyderabad Clinic",
  "Gurgaon Clinic",
  "Noida Clinic",
  "Online / Teleconsultation",
];

const INITIAL_VALUES = {
  fullName: "",
  email: "",
  phone: "",
  branch: "",
  consultationType: "",
  message: "",
  website: "",
};

export default function ContactConsultationForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitStatus, setSubmitStatus] = useState("");
  const [fallbackWhatsappUrl, setFallbackWhatsappUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState(null);
  const [popupBlocked, setPopupBlocked] = useState(false);

  function handleChange(field) {
    return (e) => {
      const nextValue = e.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (submitError) {
        setSubmitError("");
        setSubmitStatus("");
      }
      if (errors[field]) {
        setErrors((prev) => {
          const updated = { ...prev };
          delete updated[field];
          return updated;
        });
      }
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting) return;

    const validationTarget = {
      ...values,
      consultationType:
        values.consultationType || CONSULTATION_TYPE_OPTIONS[0],
    };

    const { isValid, errors: validationErrors } =
      validateConsultationForm(validationTarget);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    setSubmitStatus("");
    setFallbackWhatsappUrl("");

    const result = await submitLead({
      name: validationTarget.fullName.trim(),
      email: validationTarget.email.trim(),
      phone: validationTarget.phone.trim(),
      branch: validationTarget.branch,
      consultationType: validationTarget.consultationType,
      message: validationTarget.message.trim(),
      website: validationTarget.website,
      source: "contact-page-form",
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
      ctaName: "Contact Page Form Submission",
      buttonLocation: "Contact Page Form",
    });

    setSubmittedResult({
      ...result,
      summary: {
        fullName: validationTarget.fullName.trim(),
        phone: validationTarget.phone.trim(),
        email: validationTarget.email.trim(),
        branch: validationTarget.branch,
        service: validationTarget.consultationType,
      },
    });
    setPopupBlocked(false);
    setValues(INITIAL_VALUES);
  }

  function handleReset() {
    setSubmittedResult(null);
    setSubmitError("");
    setPopupBlocked(false);
    setErrors({});
  }

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#171717] placeholder:text-[#8A8A8A] transition-all focus:outline-none focus:ring-4";

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#EFE2E3] bg-white shadow-[0_24px_60px_-34px_rgba(23,23,23,0.16)]">
      {/* Top Crimson Hairline Accent */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#E30A17] via-[#FF5A65] to-[#F5D2D5]"
      />

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
        <div>
        {/* Form Header */}
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-4 w-[3px] rounded-full bg-[#E30A17]"
          />
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E30A17]">
            Consultation Request
          </p>
        </div>

        <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-[26px]">
          Book Your Consultation
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[#686868]">
          Share your details below and connect directly with our consultation
          desk on WhatsApp.
        </p>

        {submittedResult ? (
          /* Honest Persistence / WhatsApp Handoff Confirmation Panel */
          <div
            role="status"
            aria-live="polite"
            className="mt-7 flex flex-1 flex-col justify-between rounded-2xl border border-[#DCEFE2] bg-[#F5FBF7] p-6"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#16A34A] text-white">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#15803D]">
                    {submittedResult.persisted
                      ? "Consultation Request Received"
                      : "WhatsApp Message Ready"}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-[#171717]">
                    {submittedResult.persisted
                      ? "Our clinic team will reach out shortly"
                      : "Send your prefilled message to complete"}
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#404040]">
                {submittedResult.persisted
                  ? submittedResult.message
                  : popupBlocked
                    ? "Your browser blocked the automatic WhatsApp window. Click the button below to open WhatsApp with your details prefilled, then press Send so our team receives your request."
                    : "WhatsApp has been opened in a new tab with your details prefilled for Ryan Clinic (+91 92179 58539). Please press Send in WhatsApp to complete your consultation request."}
              </p>

              <div className="mt-5 rounded-xl border border-[#DCEFE2] bg-white p-4 text-xs text-[#525252]">
                <p className="font-bold text-[#171717]">Prepared summary:</p>
                <ul className="mt-2 space-y-1">
                  <li>
                    <span className="font-semibold text-[#171717]">Name:</span>{" "}
                    {submittedResult.summary.fullName}
                  </li>
                  <li>
                    <span className="font-semibold text-[#171717]">Phone:</span>{" "}
                    {submittedResult.summary.phone}
                  </li>
                  {submittedResult.summary.email && (
                    <li>
                      <span className="font-semibold text-[#171717]">
                        Email:
                      </span>{" "}
                      {submittedResult.summary.email}
                    </li>
                  )}
                  {submittedResult.summary.branch && (
                    <li>
                      <span className="font-semibold text-[#171717]">
                        Preferred Branch:
                      </span>{" "}
                      {submittedResult.summary.branch}
                    </li>
                  )}
                  <li>
                    <span className="font-semibold text-[#171717]">
                      Service:
                    </span>{" "}
                    {submittedResult.summary.service}
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {submittedResult.whatsappUrl && (
                <a
                  href={submittedResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Open WhatsApp Message
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D4D4D4] bg-white px-4 py-3.5 text-sm font-bold text-[#171717] transition-colors hover:border-[#E30A17] hover:text-[#E30A17]"
              >
                <RotateCcw aria-hidden="true" className="h-4 w-4" />
                {submittedResult.persisted ? "New Request" : "Edit Details"}
              </button>
            </div>
          </div>
        ) : (
          /* Clean Structured Form Matching Reference Layout */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-5 flex flex-col gap-3.5"
          >
            {/* Honeypot spam protection */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={handleChange("website")}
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
                      <ExternalLink aria-hidden="true" className="h-3 w-3" />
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
            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-full-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="contact-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your Name*"
                  value={values.fullName}
                  onChange={handleChange("fullName")}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? "contact-name-error" : undefined
                  }
                  className={`${inputBase} ${
                    errors.fullName
                      ? "border-[#E30A17] focus:border-[#E30A17] focus:ring-[#E30A17]/15"
                      : "border-[#D8D8D8] focus:border-[#E30A17] focus:ring-[#E30A17]/12"
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 text-xs font-medium text-[#B90812]"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Your Email (Optional)"
                  value={values.email}
                  onChange={handleChange("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={`${inputBase} ${
                    errors.email
                      ? "border-[#E30A17] focus:border-[#E30A17] focus:ring-[#E30A17]/15"
                      : "border-[#D8D8D8] focus:border-[#E30A17] focus:ring-[#E30A17]/12"
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 text-xs font-medium text-[#B90812]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Contact Number + Preferred Branch */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-phone" className="sr-only">
                  Contact Number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="Contact Number*"
                  value={values.phone}
                  onChange={handleChange("phone")}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? "contact-phone-error" : undefined
                  }
                  className={`${inputBase} ${
                    errors.phone
                      ? "border-[#E30A17] focus:border-[#E30A17] focus:ring-[#E30A17]/15"
                      : "border-[#D8D8D8] focus:border-[#E30A17] focus:ring-[#E30A17]/12"
                  }`}
                />
                {errors.phone && (
                  <p
                    id="contact-phone-error"
                    className="mt-1.5 text-xs font-medium text-[#B90812]"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-branch" className="sr-only">
                  Preferred Clinic Branch
                </label>
                <select
                  id="contact-branch"
                  name="branch"
                  value={values.branch}
                  onChange={handleChange("branch")}
                  className={`${inputBase} border-[#D8D8D8] focus:border-[#E30A17] focus:ring-[#E30A17]/12 ${
                    values.branch ? "text-[#171717]" : "text-[#737373]"
                  }`}
                >
                  <option value="">Preferred Clinic Branch (Optional)</option>
                  {BRANCH_OPTIONS.map((b) => (
                    <option key={b} value={b} className="text-[#171717]">
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3: Consultation Type */}
            <div>
              <label htmlFor="contact-consultation-type" className="sr-only">
                What do you want?
              </label>
              <select
                id="contact-consultation-type"
                name="consultationType"
                value={values.consultationType}
                onChange={handleChange("consultationType")}
                className={`${inputBase} border-[#D8D8D8] focus:border-[#E30A17] focus:ring-[#E30A17]/12 ${
                  values.consultationType ? "text-[#171717]" : "text-[#737373]"
                }`}
              >
                <option value="">What do you want?</option>
                {CONSULTATION_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="text-[#171717]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Row 4: Message */}
            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                maxLength={600}
                placeholder="Your Message (e.g., preferred city, hair-loss pattern, or questions about graft planning)"
                value={values.message}
                onChange={handleChange("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={`${inputBase} min-h-[104px] resize-y ${
                  errors.message
                    ? "border-[#E30A17] focus:border-[#E30A17] focus:ring-[#E30A17]/15"
                    : "border-[#D8D8D8] focus:border-[#E30A17] focus:ring-[#E30A17]/12"
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1.5 text-xs font-medium text-[#B90812]"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgba(227,10,23,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Request a Consultation"}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>

              <p className="mt-2.5 text-center text-xs leading-relaxed text-[#686868]">
                Submitted securely to Ryan Clinic&rsquo;s consultation desk · Our
                team will contact you shortly.
              </p>
              <FormPrivacyNotice className="mt-1.5 text-center" />
            </div>
          </form>
        )}
        </div>

        {/* Compact Clinical Process Strip at Bottom for Visual Balance */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#EFEFEF] pt-5 sm:grid-cols-3">
          {[
            { step: "01", label: "Direct WhatsApp Desk" },
            { step: "02", label: "Clinical Scalp Review" },
            { step: "03", label: "Written Cost Estimate" },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-center gap-2.5 rounded-xl border border-[#F0EAE8] bg-[#FFF9F9] px-3 py-2.5"
            >
              <span className="font-mono text-[11px] font-extrabold text-[#E30A17]">
                {item.step}
              </span>
              <span className="text-xs font-bold leading-snug text-[#262626]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
