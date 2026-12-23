"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/data/siteConfig";
import { trackCta } from "@/lib/ctaTracker";

const FLOATING_WHATSAPP_URL = buildWhatsAppUrl(
  "Hi, I want a free hair transplant consultation"
);

function inferButtonLocation(anchor) {
  const explicit = anchor.getAttribute("data-cta-location");
  if (explicit) return explicit;
  if (anchor.closest("header")) return "Header";
  if (anchor.closest("footer")) return "Footer";
  if (anchor.closest('[role="dialog"]')) return "Modal Dialog";
  const section = anchor.closest("section");
  const heading = section?.querySelector("h1, h2, h3")?.textContent?.trim();
  if (heading) return heading.slice(0, 80);
  return "Page CTA";
}

export default function FloatingContactActions() {
  const pathname = usePathname() || "/";

  // Global non-blocking tracker for all active tel: and WhatsApp links across
  // server and client components that do not already declare data-cta-tracked.
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;

    function handleDocumentClick(e) {
      const anchor = e.target?.closest?.("a[href]");
      if (!anchor) return;
      if (anchor.getAttribute("data-cta-tracked") === "1") return;

      const href = String(anchor.getAttribute("href") || "");
      let type = null;
      if (href.startsWith("tel:")) {
        type = "call";
      } else if (
        href.includes("api.whatsapp.com") ||
        href.includes("wa.me")
      ) {
        type = "whatsapp";
      }

      if (!type) return;

      const ctaName =
        anchor.getAttribute("data-cta-name") ||
        anchor.getAttribute("aria-label") ||
        anchor.textContent?.trim() ||
        (type === "call" ? "Call Link" : "WhatsApp Link");

      trackCta({
        type,
        ctaName: ctaName.slice(0, 120),
        buttonLocation: inferButtonLocation(anchor),
      });
    }

    document.addEventListener("click", handleDocumentClick, { capture: true });
    return () =>
      document.removeEventListener("click", handleDocumentClick, {
        capture: true,
      });
  }, [pathname]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6"
    >
      {/* Floating Call Button */}
      <a
        href={SITE_CONTACT.phoneHref}
        data-cta-tracked="1"
        aria-label={`Call Ryan Clinic at ${SITE_CONTACT.phoneDisplay}`}
        onClick={() =>
          trackCta({
            type: "call",
            ctaName: "Floating Call Button",
            buttonLocation: "Floating CTA",
          })
        }
        className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#EAEAEA] bg-white text-[#E30A17] shadow-[0_10px_28px_-8px_rgba(23,23,23,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
      >
        <Phone aria-hidden="true" className="h-5 w-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={FLOATING_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-tracked="1"
        aria-label="Chat with Ryan Clinic on WhatsApp"
        onClick={() =>
          trackCta({
            type: "whatsapp",
            ctaName: "Floating WhatsApp Button",
            buttonLocation: "Floating CTA",
          })
        }
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-[0_10px_28px_-6px_rgba(22,163,74,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-[#16A34A]/35 motion-safe:animate-ping"
        />
        <MessageCircle aria-hidden="true" className="relative h-5 w-5" />
      </a>
    </div>
  );
}
