"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  FOOTER_DATA,
  NAV_SERVICES,
  SITE_CONTACT,
  buildWhatsAppUrl,
} from "@/data/homeData";

export default function Footer() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "Delhi",
    website: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [handoffUrl, setHandoffUrl] = useState("");
  const [serverMessage, setServerMessage] = useState("");

  function validateClient() {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = "Please enter a valid email address.";
    }
    const cleaned = form.phone.replace(/[\s-]/g, "");
    if (!/^\+?[0-9]{10,15}$/.test(cleaned)) {
      next.phone = "Please enter a valid 10-digit phone number.";
    }
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "submitting") return;

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setServerMessage(
          data.error || "Please check your details and try again."
        );
        if (data.fieldErrors) setErrors(data.fieldErrors);
        return;
      }

      setStatus("handoff");
      setHandoffUrl(data.whatsappUrl || "");
      setServerMessage(
        data.message ||
          "Details validated. Continue to WhatsApp to send your callback request directly to our clinic team."
      );
      setForm({
        name: "",
        email: "",
        phone: "",
        location: "Delhi",
        website: "",
      });
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to reach the callback service right now. Please call +91-9911111247 or message us on WhatsApp."
      );
    }
  }

  const floatingWhatsappUrl = buildWhatsAppUrl(
    "Hi, I want a free hair transplant consultation"
  );

  return (
    <>
      <footer className="bg-[#1A1A1A] text-white">
        {/* Top Rating & Social Strip */}
        <div className="border-b border-white/10 bg-[#121212]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-3.5 sm:flex-row sm:px-6 lg:px-8">
            <p className="flex items-center gap-2 text-xs font-medium text-white/90">
              <span className="text-[#D4A937]" aria-hidden="true">
                ★★★★★
              </span>
              <span>{FOOTER_DATA.ratingSummary}</span>
            </p>
            <div className="flex items-center gap-4 text-xs font-medium text-white/80">
              <a
                href={SITE_CONTACT.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E30A17]"
              >
                YouTube ({SITE_CONTACT.socials.youtubeHandle})
              </a>
              <a
                href={SITE_CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E30A17]"
              >
                Instagram ({SITE_CONTACT.socials.instagramHandle})
              </a>
              <a
                href={SITE_CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E30A17]"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Grid: Brand + Callback Form */}
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <Link href="/" className="inline-block">
                <Image
                  src="/images/clinic/logo.png"
                  alt="Ryan Clinic"
                  width={165}
                  height={42}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <p className="max-w-xl text-sm leading-relaxed text-white/75">
                {FOOTER_DATA.aboutText}
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 pt-2">
                {FOOTER_DATA.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/10 bg-white/5 p-3 text-center"
                  >
                    <p className="font-display text-lg font-bold text-white">
                      {stat.num}
                    </p>
                    <p className="text-[11px] text-white/65">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Request a Callback Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white p-6 text-[#242424] shadow-xl sm:p-7">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                  Free Consultation
                </span>
                <h2 className="mt-1 text-2xl font-bold text-[#242424]">
                  Request a Callback
                </h2>
                <p className="mt-1 text-xs text-[#666666]">
                  Our hair restoration expert will call you within 24 hours.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-5 space-y-3.5"
                >
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) =>
                      setForm({ ...form, website: e.target.value })
                    }
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cb-name"
                        className="block text-xs font-semibold text-[#242424]"
                      >
                        Name *
                      </label>
                      <input
                        id="cb-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "cb-name-err" : undefined
                        }
                        className="mt-1 w-full rounded-xl border border-[#EAEAEA] bg-[#FFF8F4]/50 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E30A17] focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="cb-name-err"
                          className="mt-1 text-xs text-[#E30A17]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cb-email"
                        className="block text-xs font-semibold text-[#242424]"
                      >
                        Email
                      </label>
                      <input
                        id="cb-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="your@email.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "cb-email-err" : undefined
                        }
                        className="mt-1 w-full rounded-xl border border-[#EAEAEA] bg-[#FFF8F4]/50 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E30A17] focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="cb-email-err"
                          className="mt-1 text-xs text-[#E30A17]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cb-phone"
                        className="block text-xs font-semibold text-[#242424]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="cb-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+91 XXXXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "cb-phone-err" : undefined
                        }
                        className="mt-1 w-full rounded-xl border border-[#EAEAEA] bg-[#FFF8F4]/50 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E30A17] focus:bg-white focus:outline-none"
                      />
                      {errors.phone && (
                        <p
                          id="cb-phone-err"
                          className="mt-1 text-xs text-[#E30A17]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cb-location"
                        className="block text-xs font-semibold text-[#242424]"
                      >
                        Nearest Branch
                      </label>
                      <select
                        id="cb-location"
                        name="location"
                        value={form.location}
                        onChange={(e) =>
                          setForm({ ...form, location: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-[#EAEAEA] bg-[#FFF8F4]/50 px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E30A17] focus:bg-white focus:outline-none"
                      >
                        <option value="Delhi">Delhi</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Hyderabad">Hyderabad</option>
                      </select>
                    </div>
                  </div>

                  {status === "error" && serverMessage && (
                    <p
                      role="alert"
                      className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-[#E30A17]"
                    >
                      {serverMessage}
                    </p>
                  )}

                  {status === "handoff" && (
                    <div
                      role="status"
                      className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900 space-y-2"
                    >
                      <p className="flex items-start gap-2 font-medium">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{serverMessage}</span>
                      </p>
                      {handoffUrl && (
                        <a
                          href={handoffUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white hover:bg-[#1ebe5d]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Send Callback Request on WhatsApp
                        </a>
                      )}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E30A17] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B90812] disabled:opacity-60"
                  >
                    {status === "submitting"
                      ? "Validating Request…"
                      : "Book Free Consultation"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="text-center text-[11px] text-[#666666]">
                    Free scalp analysis · Graft count · Full cost breakdown —
                    zero obligation.
                  </p>
                </form>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-10 md:grid-cols-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {FOOTER_DATA.quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                Our Services
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {NAV_SERVICES.map((svc) => (
                  <li key={svc.name}>
                    <Link href={svc.href} className="hover:text-white">
                      {svc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                Our Branches
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {FOOTER_DATA.featuredBranches.map((branch) => (
                  <li key={branch.label}>
                    <Link href={branch.href} className="hover:text-white">
                      {branch.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                Contact Us
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E30A17]" />
                  <a href={SITE_CONTACT.phoneHref} className="hover:text-white">
                    {SITE_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E30A17]" />
                  <a
                    href={SITE_CONTACT.emailHref}
                    className="break-all hover:text-white"
                  >
                    {SITE_CONTACT.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E30A17]" />
                  <span>{SITE_CONTACT.hoursFooter}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Branch Addresses */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
            {FOOTER_DATA.addresses.map((loc) => (
              <div
                key={loc.city}
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#E30A17]">
                  {loc.city}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                  {loc.address}
                </p>
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="mt-2 inline-block text-xs font-semibold text-white hover:text-[#E30A17]"
                >
                  {loc.phone}
                </a>
              </div>
            ))}
          </div>

          {/* Medical Disclaimer & Copyright */}
          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-white/60 space-y-3">
            <p className="leading-relaxed">
              <strong className="text-white/85">Medical disclaimer:</strong>{" "}
              {FOOTER_DATA.disclaimer}{" "}
              <Link
                href="/privacy-policy"
                className="underline hover:text-white"
              >
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex flex-col items-center justify-between gap-2 pt-2 sm:flex-row">
              <p>{FOOTER_DATA.tagline}</p>
              <p>
                {FOOTER_DATA.copyright} · {SITE_CONTACT.domain}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Contact Actions */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5 sm:flex-row">
        <a
          href={floatingWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
        <a
          href={SITE_CONTACT.phoneHref}
          aria-label="Call Ryan Clinic"
          className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Call Now</span>
        </a>
      </div>
    </>
  );
}
