"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Phone,
  Calendar,
} from "lucide-react";
import { EASE } from "@/lib/motion";
import {
  HEADER_BRANCH_ITEMS,
  SERVICE_MEGA_MENU_CATEGORIES,
  SITE_CONTACT,
} from "@/data/siteConfig";
import { openConsultationPopup } from "@/lib/whatsappConsultation";
import { trackCta } from "@/lib/ctaTracker";

const BRANCH_DROPDOWN_ITEMS = HEADER_BRANCH_ITEMS;

const NAV_LINK =
  "relative inline-flex items-center whitespace-nowrap rounded-md px-2.5 py-2 text-[15px] font-bold text-white/95 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white 2xl:px-3";
const ACTIVE_BAR =
  "absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-white 2xl:inset-x-3";
const HEADER_CTA =
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-3.5 py-2 text-[13px] font-bold text-[#171717] shadow-sm transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17]";

const DROPDOWN_PANEL_SHELL =
  "overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-[0_22px_54px_-20px_rgba(23,23,23,0.28)]";
const DROPDOWN_TOP_BAR =
  "h-[3px] w-full bg-gradient-to-r from-[#720D18] via-[#C90819] to-[#E30A17]";

function getDropdownCardClass(isCurrent, isBlush) {
  const base =
    "group flex flex-col justify-between rounded-xl border p-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-1";
  if (isCurrent) return `${base} border-[#E30A17]/45 bg-[#FFF1F1]`;
  return isBlush
    ? `${base} border-[#F3E2E2] bg-[#FFF7F7] hover:border-[#E30A17]/40 hover:bg-[#FFF0F0]`
    : `${base} border-[#E2E8F0] bg-[#F5F8FB] hover:border-[#E30A17]/40 hover:bg-[#EDF3F9]`;
}

const dropdownMotion = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE } },
  exit: { opacity: 0, y: 6, transition: { duration: 0.14 } },
};

function DropdownButton({ label, menuId, open, active, onClick }) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-haspopup="true"
      aria-controls={menuId}
      onClick={onClick}
      className={`${NAV_LINK} gap-1.5 ${open || active ? "text-white" : ""}`}
    >
      <span>{label}</span>
      <ChevronDown
        aria-hidden="true"
        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
          open ? "rotate-180" : ""
        }`}
      />
      {active && <span aria-hidden="true" className={ACTIVE_BAR} />}
    </button>
  );
}

export default function Header() {
  const pathname = usePathname() || "/";
  const isActive = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href.replace(/\/$/, ""));

  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [mobileServiceCategory, setMobileServiceCategory] =
    useState("hair-transplant");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const drawerCloseRef = useRef(null);
  const menuButtonRef = useRef(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else if (!document.querySelector('[role="dialog"]')) {
      document.body.style.overflow = "";
    }
    return () => {
      if (!document.querySelector('[role="dialog"]')) {
        document.body.style.overflow = "";
      }
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) drawerCloseRef.current?.focus();
  }, [mobileOpen]);

  function closeDrawer() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

  const servicesActive =
    isActive("/fue-hair-transplant") ||
    isActive("/sapphire-fue-hair-transplant") ||
    isActive("/male-hair-transplant") ||
    isActive("/female-hair-transplant") ||
    isActive("/hair-restoration-journey");
  const branchesActive = pathname.startsWith("/hair-transplant-in-");

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b border-black/15 bg-[#E30A17] transition-shadow duration-300 ${
          scrolled ? "shadow-[0_10px_30px_rgba(120,0,8,0.28)]" : ""
        }`}
      >
        <div
          ref={navRef}
          className="rc-container flex h-[64px] items-center justify-between gap-4 md:h-[74px] xl:h-[80px] xl:gap-5"
        >
          {/* Preserved transparent Ryan Clinic logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-lg py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Image
              src="/images/clinic/logo.png"
              alt="Ryan Clinic — Hair Transplant in India"
              width={434}
              height={188}
              sizes="(max-width: 640px) 120px, 160px"
              priority
              style={{ width: "auto" }}
              className="h-[48px] w-auto object-contain sm:h-[54px] xl:h-[62px]"
            />
          </Link>

          {/* Exact 7-item single-row desktop navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center justify-center gap-1 xl:flex 2xl:gap-2"
          >
            <Link
              href="/"
              className={NAV_LINK}
              aria-current={isActive("/") ? "page" : undefined}
            >
              Home
              {isActive("/") && (
                <span aria-hidden="true" className={ACTIVE_BAR} />
              )}
            </Link>

            <Link
              href="/about-us"
              className={NAV_LINK}
              aria-current={isActive("/about-us") ? "page" : undefined}
            >
              About us
              {isActive("/about-us") && (
                <span aria-hidden="true" className={ACTIVE_BAR} />
              )}
            </Link>

            {/* Services Compact Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <DropdownButton
                label="Services"
                menuId="desktop-services-menu"
                open={openMenu === "services"}
                active={servicesActive}
                onClick={() =>
                  setOpenMenu(openMenu === "services" ? null : "services")
                }
              />
              <AnimatePresence>
                {openMenu === "services" && (
                  <motion.div
                    id="desktop-services-menu"
                    role="region"
                    aria-label="Ryan Clinic Services Directory"
                    {...dropdownMotion}
                    className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
                  >
                    <div
                      className={`${DROPDOWN_PANEL_SHELL} w-[540px] max-w-[calc(100vw-2rem)] 2xl:w-[580px]`}
                    >
                      <div className={DROPDOWN_TOP_BAR} />

                      <div className="max-h-[calc(100vh-110px)] divide-y divide-[#F0ECEA] overflow-y-auto p-4">
                        {SERVICE_MEGA_MENU_CATEGORIES.map((category, catIdx) => (
                          <div
                            key={category.id}
                            className={catIdx > 0 ? "pt-3.5" : "pb-3.5"}
                          >
                            <div className="mb-2.5 flex items-center gap-2.5">
                              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#686868]">
                                {category.title}
                              </p>
                              <span className="h-px flex-1 bg-[#F0ECEA]" />
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                              {category.items.map((item) => {
                                const isBlush = item.tone === "blush";
                                const isCurrent = isActive(item.href);
                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpenMenu(null)}
                                    className={getDropdownCardClass(
                                      isCurrent,
                                      isBlush
                                    )}
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <div className="min-w-0">
                                        <span className="block font-display text-[13.5px] font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#E30A17]">
                                          {item.label}
                                        </span>
                                        <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-[#525252]">
                                          {item.description}
                                        </p>
                                      </div>
                                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#525252] ring-1 ring-black/5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-[#E30A17] group-hover:text-white">
                                        <ArrowRight
                                          aria-hidden="true"
                                          className="h-3 w-3"
                                        />
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Branches Compact Card Dropdown (matching Services design system) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("branches")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <DropdownButton
                label="Branches"
                menuId="desktop-branches-menu"
                open={openMenu === "branches"}
                active={branchesActive}
                onClick={() =>
                  setOpenMenu(openMenu === "branches" ? null : "branches")
                }
              />
              <AnimatePresence>
                {openMenu === "branches" && (
                  <motion.div
                    id="desktop-branches-menu"
                    role="region"
                    aria-label="Ryan Clinic Branches Directory"
                    {...dropdownMotion}
                    className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
                  >
                    <div
                      className={`${DROPDOWN_PANEL_SHELL} w-[540px] max-w-[calc(100vw-2rem)] 2xl:w-[580px]`}
                    >
                      <div className={DROPDOWN_TOP_BAR} />

                      <div className="max-h-[calc(100vh-110px)] overflow-y-auto p-4">
                        <div className="mb-2.5 flex items-center gap-2.5">
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#686868]">
                            Ryan Clinic Locations Across India
                          </p>
                          <span className="h-px flex-1 bg-[#F0ECEA]" />
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {BRANCH_DROPDOWN_ITEMS.map((item) => {
                            const isBlush = item.tone === "blush";
                            const isCurrent = isActive(item.href);
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpenMenu(null)}
                                className={getDropdownCardClass(
                                  isCurrent,
                                  isBlush
                                )}
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <span className="block font-display text-[13.5px] font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#E30A17]">
                                      {item.label}
                                    </span>
                                    <p className="mt-1 line-clamp-2 text-[11.5px] leading-snug text-[#525252]">
                                      {item.description}
                                    </p>
                                  </div>
                                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#525252] ring-1 ring-black/5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-[#E30A17] group-hover:text-white">
                                    <ArrowRight
                                      aria-hidden="true"
                                      className="h-3 w-3"
                                    />
                                  </span>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/hair-transplant-cost"
              className={NAV_LINK}
              aria-current={
                isActive("/hair-transplant-cost") ? "page" : undefined
              }
            >
              Cost
              {isActive("/hair-transplant-cost") && (
                <span aria-hidden="true" className={ACTIVE_BAR} />
              )}
            </Link>

            <Link
              href="/gallery"
              className={NAV_LINK}
              aria-current={isActive("/gallery") ? "page" : undefined}
            >
              Gallery
              {isActive("/gallery") && (
                <span aria-hidden="true" className={ACTIVE_BAR} />
              )}
            </Link>

            <Link
              href="/contact-us"
              className={NAV_LINK}
              aria-current={isActive("/contact-us") ? "page" : undefined}
            >
              Contact us
              {isActive("/contact-us") && (
                <span aria-hidden="true" className={ACTIVE_BAR} />
              )}
            </Link>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden shrink-0 items-center gap-2.5 xl:flex">
            <a
              href={SITE_CONTACT.phoneHref}
              data-cta-tracked="1"
              onClick={() =>
                trackCta({
                  type: "call",
                  ctaName: "Header Call Us",
                  buttonLocation: "Desktop Header",
                })
              }
              className={HEADER_CTA}
            >
              <Phone aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
              <span>Call us</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                openConsultationPopup();
              }}
              className={HEADER_CTA}
            >
              <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
              <span>Book appointment</span>
            </button>
          </div>

          {/* Mobile Controls — Instant 1-Tap Consultation CTA + Menu */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setMobileOpen(false);
                openConsultationPopup();
              }}
              aria-label="Book appointment"
              className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-3 text-xs font-bold text-[#171717] shadow-sm transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17]"
            >
              <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#E30A17]" />
              <span>Book</span>
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#171717] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer — Exact Same 7-Item Order */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-drawer"
            className="fixed inset-0 z-[60] xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/55"
              onClick={closeDrawer}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0, transition: { duration: 0.35, ease: EASE } }}
              exit={{ x: "100%", transition: { duration: 0.22, ease: EASE } }}
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-[#171717] text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <span className="inline-flex items-center">
                  <Image
                    src="/images/clinic/logo.png"
                    alt="Ryan Clinic"
                    width={434}
                    height={188}
                    sizes="120px"
                    style={{ width: "auto" }}
                    className="h-9 w-auto object-contain"
                  />
                </span>
                <button
                  ref={drawerCloseRef}
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={closeDrawer}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:border-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav
                aria-label="Mobile"
                className="flex-1 space-y-1 overflow-y-auto px-5 py-5"
              >
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 font-display text-2xl font-semibold hover:text-[#E30A17]"
                >
                  Home
                </Link>

                <Link
                  href="/about-us"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 font-display text-2xl font-semibold hover:text-[#E30A17]"
                >
                  About us
                </Link>

                {/* Mobile Services Nested Category Accordion */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === "services"}
                    aria-controls="mobile-services-accordion"
                    onClick={() =>
                      setMobileAccordion(
                        mobileAccordion === "services" ? null : "services"
                      )
                    }
                    className="flex w-full items-center justify-between py-2.5 font-display text-2xl font-semibold hover:text-[#E30A17]"
                  >
                    Services
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 transition-transform ${
                        mobileAccordion === "services"
                          ? "rotate-180 text-[#E30A17]"
                          : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileAccordion === "services" && (
                      <motion.div
                        id="mobile-services-accordion"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3 border-l-2 border-[#E30A17] py-2 pl-4">
                          {SERVICE_MEGA_MENU_CATEGORIES.map((category) => {
                            const isCatOpen =
                              mobileServiceCategory === category.id;
                            return (
                              <div key={category.id}>
                                <button
                                  type="button"
                                  aria-expanded={isCatOpen}
                                  onClick={() =>
                                    setMobileServiceCategory(
                                      isCatOpen ? null : category.id
                                    )
                                  }
                                  className="flex w-full items-center justify-between py-1.5 text-left text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/65 hover:text-white"
                                >
                                  <span>{category.title}</span>
                                  <ChevronDown
                                    aria-hidden="true"
                                    className={`h-4 w-4 transition-transform ${
                                      isCatOpen ? "rotate-180 text-[#E30A17]" : ""
                                    }`}
                                  />
                                </button>
                                <AnimatePresence initial={false}>
                                  {isCatOpen && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="space-y-1.5 pt-1">
                                        {category.items.map((item) => (
                                          <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="block rounded-xl bg-white/[0.04] px-3 py-2.5 transition-colors hover:bg-white/10"
                                          >
                                            <span className="block text-sm font-semibold text-white">
                                              {item.label}
                                            </span>
                                            <span className="mt-0.5 block text-[11px] leading-snug text-white/65">
                                              {item.description}
                                            </span>
                                          </Link>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile Branches Accordion */}
                <div>
                  <button
                    type="button"
                    aria-expanded={mobileAccordion === "branches"}
                    aria-controls="mobile-branches-accordion"
                    onClick={() =>
                      setMobileAccordion(
                        mobileAccordion === "branches" ? null : "branches"
                      )
                    }
                    className="flex w-full items-center justify-between py-2.5 font-display text-2xl font-semibold hover:text-[#E30A17]"
                  >
                    Branches
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 transition-transform ${
                        mobileAccordion === "branches"
                          ? "rotate-180 text-[#E30A17]"
                          : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileAccordion === "branches" && (
                      <motion.div
                        id="mobile-branches-accordion"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-1 border-l-2 border-[#E30A17] py-1 pl-4">
                          {BRANCH_DROPDOWN_ITEMS.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1.5 text-sm text-white/80 hover:text-white"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  href="/hair-transplant-cost"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 font-display text-2xl font-semibold hover:text-[#E30A17]"
                >
                  Cost
                </Link>

                <Link
                  href="/gallery"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 font-display text-2xl font-semibold hover:text-[#E30A17]"
                >
                  Gallery
                </Link>

                <Link
                  href="/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 font-display text-2xl font-semibold hover:text-[#E30A17]"
                >
                  Contact us
                </Link>
              </nav>

              <div className="grid grid-cols-1 gap-2.5 border-t border-white/10 p-5">
                <a
                  href={SITE_CONTACT.phoneHref}
                  data-cta-tracked="1"
                  onClick={() => {
                    trackCta({
                      type: "call",
                      ctaName: "Mobile Drawer Call Us",
                      buttonLocation: "Mobile Drawer",
                    });
                    setMobileOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#171717] transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#171717]" />
                  <span>Call us</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openConsultationPopup();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#171717] transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Calendar aria-hidden="true" className="h-4 w-4 shrink-0 text-[#171717]" />
                  <span>Book appointment</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
