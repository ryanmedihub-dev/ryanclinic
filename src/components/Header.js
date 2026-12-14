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
import { ChevronDown, Menu, X, MapPin, Phone, Calendar } from "lucide-react";
import { EASE } from "@/lib/motion";
import { SITE_CONTACT } from "@/data/homeData";

// Verified routes only — structured to accept future nested service/branch pages as approved DOCX files are built.
const SERVICE_DROPDOWN_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "FUE Hair Transplant", href: "/fue-hair-transplant" },
  {
    label: "Sapphire FUE Hair Transplant",
    href: "/sapphire-fue-hair-transplant",
  },
  { label: "Male Hair Transplant", href: "/male-hair-transplant" },
  { label: "Female Hair Transplant", href: "/female-hair-transplant" },
  { label: "Hair Restoration Journey", href: "/hair-restoration-journey" },
];

const BRANCH_DROPDOWN_ITEMS = [
  { label: "Delhi", href: "/hair-transplant-in-delhi" },
  { label: "Mumbai", href: "/hair-transplant-in-mumbai" },
  { label: "Hyderabad", href: "/hair-transplant-in-hyderabad" },
  { label: "Gurgaon", href: "/hair-transplant-in-gurgaon" },
  { label: "Noida", href: "/hair-transplant-in-noida" },
  { label: "Confirm Clinic Availability", href: "/contact-us" },
];

const NAV_LINK =
  "relative inline-flex items-center whitespace-nowrap rounded-md px-2.5 py-2 text-[15px] font-bold text-white/95 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white 2xl:px-3";
const ACTIVE_BAR =
  "absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-white 2xl:inset-x-3";
const HEADER_CTA =
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-white px-3.5 py-2 text-[13px] font-bold text-[#171717] shadow-sm transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#E30A17]";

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
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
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
    isActive("/services") ||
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
          className="rc-container flex h-[68px] items-center justify-between gap-4 md:h-[78px] xl:h-[88px] xl:gap-6"
        >
          {/* Preserved transparent Ryan Clinic logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-lg py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Image
              src="/images/clinic/logo.png"
              alt="Ryan Clinic — Hair Transplant in India"
              width={434}
              height={188}
              priority
              style={{ width: "auto" }}
              className="h-[42px] w-auto object-contain sm:h-[46px] xl:h-[54px]"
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

            {/* Services dropdown */}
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
                    {...dropdownMotion}
                    className="absolute left-0 top-full pt-2"
                  >
                    <div className="w-[290px] overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-2xl">
                      <div className="h-1 bg-[#E30A17]" />
                      <ul className="space-y-0.5 p-3">
                        {SERVICE_DROPDOWN_ITEMS.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#FFF8F5] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <p className="border-t border-[#EAEAEA] bg-[#FFF8F5] px-4 py-2.5 text-[11px] text-[#686868]">
                        Additional service pages coming soon.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Branches dropdown */}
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
                    {...dropdownMotion}
                    className="absolute left-0 top-full pt-2"
                  >
                    <div className="w-[290px] overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white shadow-2xl">
                      <div className="h-1 bg-[#E30A17]" />
                      <ul className="space-y-0.5 p-3">
                        {BRANCH_DROPDOWN_ITEMS.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#FFF8F5] hover:text-[#E30A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                            >
                              <MapPin
                                aria-hidden="true"
                                className="h-3.5 w-3.5 shrink-0 text-[#E30A17]"
                              />
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <p className="border-t border-[#EAEAEA] bg-[#FFF8F5] px-4 py-2.5 text-[11px] text-[#686868]">
                        Select a branch or confirm clinic availability.
                      </p>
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
            <a href={SITE_CONTACT.phoneHref} className={HEADER_CTA}>
              <Phone aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
              <span>Call us</span>
            </a>
            <Link href="/contact-us" className={HEADER_CTA}>
              <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#171717]" />
              <span>Book appointment</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center xl:hidden">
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

                {[
                  ["services", "Services", SERVICE_DROPDOWN_ITEMS],
                  ["branches", "Branches", BRANCH_DROPDOWN_ITEMS],
                ].map(([id, label, items]) => (
                  <div key={id}>
                    <button
                      type="button"
                      aria-expanded={mobileAccordion === id}
                      onClick={() =>
                        setMobileAccordion(mobileAccordion === id ? null : id)
                      }
                      className="flex w-full items-center justify-between py-2.5 font-display text-2xl font-semibold hover:text-[#E30A17]"
                    >
                      {label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 transition-transform ${
                          mobileAccordion === id
                            ? "rotate-180 text-[#E30A17]"
                            : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileAccordion === id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1 border-l-2 border-[#E30A17] py-1 pl-4">
                            {items.map((item) => (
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
                ))}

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
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#171717] transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#171717]" />
                  <span>Call us</span>
                </a>
                <Link
                  href="/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#171717] transition-colors hover:bg-[#FFF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Calendar aria-hidden="true" className="h-4 w-4 shrink-0 text-[#171717]" />
                  <span>Book appointment</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
