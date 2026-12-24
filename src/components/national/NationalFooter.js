"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  NATIONAL_SITE,
  NATIONAL_SECTIONS,
} from "@/data/nationalHomeData";
import {
  ACTIVE_BRANCHES,
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICE_ITEMS,
  SITE_CONTACT,
  buildWhatsAppUrl,
} from "@/data/siteConfig";
import { submitLead } from "@/lib/leadSubmission";
import { trackCta } from "@/lib/ctaTracker";
import { isValidEmail, isValidPhoneNumber } from "@/lib/whatsappConsultation";
import {
  FormPrivacyNotice,
  usePrivacyPolicyEnabled,
} from "@/components/shared/PrivacyPolicyContext";

const QUICK_LINKS = FOOTER_QUICK_LINKS;
const SERVICE_LINKS = FOOTER_SERVICE_ITEMS;

const TRUST_HIGHLIGHTS = [
  { value: "5 Cities", label: "Major Centres" },
  { value: "FUE", label: "& Sapphire FUE" },
  { value: "1-on-1", label: "Doctor Assessment" },
  { value: "Written", label: "Cost Estimates" },
];

export default function NationalFooter() {
  const privacyPolicyEnabled = usePrivacyPolicyEnabled();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    branch: "Delhi",
    website: "",
  });
  const [status, setStatus] = useState({ type: "idle", message: "", waUrl: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    if (status.type === "submitting") return;

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const cleanedPhone = form.phone.replace(/[\s\-().]/g, "");
    if (trimmedName.length < 2) {
      setStatus({
        type: "error",
        deliveryStatus: "validation_error",
        message: "Please enter your full name (at least 2 characters).",
        waUrl: "",
      });
      return;
    }
    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      setStatus({
        type: "error",
        deliveryStatus: "validation_error",
        message: "Please enter a valid email address.",
        waUrl: "",
      });
      return;
    }
    if (!isValidPhoneNumber(form.phone)) {
      setStatus({
        type: "error",
        deliveryStatus: "validation_error",
        message:
          "Please enter a valid 10-digit Indian mobile number or international number with country code.",
        waUrl: "",
      });
      return;
    }

    setStatus({
      type: "submitting",
      deliveryStatus: "",
      message: "Submitting your consultation request…",
      waUrl: "",
    });

    const result = await submitLead({
      name: trimmedName,
      email: trimmedEmail,
      phone: cleanedPhone,
      branch: form.branch,
      website: form.website,
      source: "footer-callback",
    });

    if (!result.ok || !result.persisted) {
      setStatus({
        type: result.deliveryStatus === "unknown_delivery" ? "unknown" : "error",
        deliveryStatus: result.deliveryStatus || "confirmed_failure",
        message:
          result.error ||
          "Unable to process request right now. Please call +91-9911111247 or message us on WhatsApp.",
        waUrl: result.whatsappUrl || "",
      });
      return;
    }

    trackCta({
      type: "form",
      ctaName: "Footer Callback Form Submission",
      buttonLocation: "Footer Callback Form",
    });

    setStatus({
      type: "success",
      persisted: true,
      deliveryStatus: result.deliveryStatus || "complete_success",
      message:
        result.message ||
        "Your callback request has been received by Ryan Clinic. Our team will reach out shortly.",
      waUrl: result.whatsappUrl || "",
    });
    setForm({ name: "", email: "", phone: "", branch: form.branch, website: "" });
  }

  return (
    <footer className="bg-[#0E0E10] text-white">
      {/* SECTION 1: Brand Overview + Request a Callback Card */}
      <div className="border-b border-white/10">
        <div className="rc-container py-14 md:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Brand Story, 4 Highlight Tiles & Social Pills */}
            <div className="lg:col-span-6">
              <Link
                href="/"
                className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Image
                  src="/images/clinic/logo.png"
                  alt="Ryan Clinic — Hair Transplant in India"
                  width={434}
                  height={188}
                  sizes="(max-width: 640px) 120px, 160px"
                  style={{ width: "auto" }}
                  className="h-11 w-auto object-contain sm:h-12"
                />
              </Link>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                Ryan Clinic focuses on doctor-led hair restoration consultation,
                personalised FUE and Sapphire FUE planning, and written cost
                guidance across Delhi, Mumbai, Hyderabad, Gurgaon, and Noida.
              </p>

              {/* 4 Dark-Surface Trust Highlight Cards */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {TRUST_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/10 bg-[#171719] px-4 py-4 text-center"
                  >
                    <p className="font-display text-lg font-extrabold text-[#D4A937] sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-white/60">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Social Handle Pills */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONTACT.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#171719] px-3.5 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-white/75">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                  </svg>
                  <span>{SITE_CONTACT.socials.youtubeHandle}</span>
                </a>
                <a
                  href={SITE_CONTACT.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#171719] px-3.5 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 text-white/75">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  <span>{SITE_CONTACT.socials.instagramHandle}</span>
                </a>
                <a
                  href={SITE_CONTACT.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#171719] px-3.5 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-white/75">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                  <span>{SITE_CONTACT.socials.facebookHandle}</span>
                </a>
              </div>
            </div>

            {/* Right: Request a Callback Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-white/10 bg-[#171719] p-6 shadow-2xl sm:p-8">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-[3px] rounded-full bg-[#E30A17]"
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                    Consultation Enquiry
                  </span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-extrabold text-white sm:text-[28px]">
                  Request a Callback
                </h2>
                <p className="mt-1.5 text-xs text-white/65 sm:text-sm">
                  Share your preferred branch and contact details to schedule a
                  clinical scalp assessment.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="footer-cb-name"
                        className="block text-[11px] font-bold uppercase tracking-wider text-white/60"
                      >
                        Name *
                      </label>
                      <input
                        id="footer-cb-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#111113] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#E30A17] focus:outline-none focus:ring-1 focus:ring-[#E30A17]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="footer-cb-email"
                        className="block text-[11px] font-bold uppercase tracking-wider text-white/60"
                      >
                        Email
                      </label>
                      <input
                        id="footer-cb-email"
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#111113] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#E30A17] focus:outline-none focus:ring-1 focus:ring-[#E30A17]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="footer-cb-phone"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/60"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="footer-cb-phone"
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#111113] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#E30A17] focus:outline-none focus:ring-1 focus:ring-[#E30A17]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="footer-cb-branch"
                      className="block text-[11px] font-bold uppercase tracking-wider text-white/60"
                    >
                      Nearest Branch
                    </label>
                    <select
                      id="footer-cb-branch"
                      value={form.branch}
                      onChange={(e) => setForm({ ...form, branch: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#111113] px-3.5 py-2.5 text-sm text-white focus:border-[#E30A17] focus:outline-none focus:ring-1 focus:ring-[#E30A17]"
                    >
                      {ACTIVE_BRANCHES.map((b) => (
                        <option key={b.name} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={status.type === "submitting"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E30A17] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B90812] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171719]"
                  >
                    <span>
                      {status.type === "submitting"
                        ? "Processing…"
                        : "Request Consultation Callback"}
                    </span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>

                  <FormPrivacyNotice dark className="pt-0.5 text-center" />

                  {status.message && (
                    <div
                      role={
                        status.type === "error" || status.type === "unknown"
                          ? "alert"
                          : "status"
                      }
                      className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                        status.type === "error"
                          ? "border-[#E30A17]/40 bg-[#E30A17]/10 text-[#FF9EA3]"
                          : status.type === "unknown"
                            ? "border-amber-400/40 bg-amber-500/10 text-amber-200"
                            : "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                      }`}
                    >
                      <p>{status.message}</p>
                      {(status.waUrl || status.type === "unknown") && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-3">
                          {status.waUrl && (
                            <a
                              href={status.waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-bold text-white underline"
                            >
                              Continue on WhatsApp
                              <ArrowRight
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                              />
                            </a>
                          )}
                          {(status.type === "error" ||
                            status.type === "unknown") && (
                            <a
                              href={SITE_CONTACT.phoneHref}
                              className="inline-flex items-center gap-1 font-bold text-white underline"
                            >
                              Call {SITE_CONTACT.phoneDisplay}
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  <p className="text-center text-[11px] text-white/45">
                    Individual scalp assessment · Written treatment estimate · No
                    obligation.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: 4-Column Navigation & Direct Contact */}
      <div className="border-b border-white/10">
        <div className="rc-container py-12 md:py-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Quick Links */}
            <div>
              <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                <span aria-hidden="true" className="h-3.5 w-[3px] rounded-full bg-[#E30A17]" />
                Quick Links
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/65">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/35" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                <span aria-hidden="true" className="h-3.5 w-[3px] rounded-full bg-[#E30A17]" />
                Our Services
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/65">
                {SERVICE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/35" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Branches */}
            <div>
              <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                <span aria-hidden="true" className="h-3.5 w-[3px] rounded-full bg-[#E30A17]" />
                Our Branches
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm text-white/65">
                {ACTIVE_BRANCHES.map((branch) => (
                  <li key={branch.href}>
                    <Link
                      href={branch.href}
                      className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/35" />
                      {branch.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                <span aria-hidden="true" className="h-3.5 w-[3px] rounded-full bg-[#E30A17]" />
                Contact Us
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-white/45">
                    Phone
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={SITE_CONTACT.phoneHref}
                      className="font-bold text-[#D4A937] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {SITE_CONTACT.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-white/45">
                    Email
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={SITE_CONTACT.emailHref}
                      className="text-white/80 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {SITE_CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-white/45">
                    Hours
                  </dt>
                  <dd className="mt-0.5 text-white/80">
                    {SITE_CONTACT.hoursFooter}
                  </dd>
                </div>
              </dl>

              <a
                href={buildWhatsAppUrl(
                  "Hi Ryan Clinic, I would like to book a hair transplant consultation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#1DA851] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#178A42] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Our Address (5 Branch Cards) + Medical Disclaimer & Copyright */}
      <div>
        <div className="rc-container py-12 md:py-16">
          <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
            <span aria-hidden="true" className="h-3.5 w-[3px] rounded-full bg-[#E30A17]" />
            Our Address
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ACTIVE_BRANCHES.map((branch) => (
              <div
                key={branch.name}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#171719] p-5 pl-6 transition-colors hover:border-white/20"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px] bg-[#E30A17]"
                />
                <Link
                  href={branch.href}
                  className="inline-flex items-center gap-2 font-display text-base font-bold text-white transition-colors hover:text-[#FF6B73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[#D4A937]" />
                  <span>{branch.name}</span>
                </Link>
                <p className="mt-2.5 text-xs leading-relaxed text-white/60">
                  {branch.address}
                </p>
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#D4A937] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span>{SITE_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            ))}
          </div>

          <div className="mt-12 space-y-2 border-t border-white/10 pt-7 text-center text-xs text-white/50">
            <p className="mx-auto max-w-3xl leading-relaxed">
              {NATIONAL_SECTIONS.nextStep.disclaimer}
            </p>
            <p className="pt-1 text-white/45">
              © 2026 {NATIONAL_SITE.brandName} — All Rights Reserved.{" "}
              {NATIONAL_SITE.domain}
              {privacyPolicyEnabled && (
                <>
                  {" · "}
                  <Link
                    href="/privacy-policy"
                    className="underline underline-offset-4 transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
