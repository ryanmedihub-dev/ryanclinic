"use client";

import { createContext, useContext } from "react";
import Link from "next/link";

const PrivacyPolicyContext = createContext(false);

export function PrivacyPolicyProvider({ enabled = false, children }) {
  return (
    <PrivacyPolicyContext.Provider value={Boolean(enabled)}>
      {children}
    </PrivacyPolicyContext.Provider>
  );
}

export function usePrivacyPolicyEnabled() {
  return useContext(PrivacyPolicyContext);
}

export function FormPrivacyNotice({ dark = false, className = "" }) {
  const enabled = usePrivacyPolicyEnabled();
  if (!enabled) return null;

  return (
    <p
      className={`text-[11px] leading-relaxed ${
        dark ? "text-white/55" : "text-[#686868]"
      } ${className}`}
    >
      Your enquiry details are used to coordinate your consultation request.
      Review our{" "}
      <Link
        href="/privacy-policy"
        className={`font-semibold underline underline-offset-2 ${
          dark
            ? "text-white/80 hover:text-white"
            : "text-[#171717] hover:text-[#E30A17]"
        }`}
      >
        Privacy Policy
      </Link>
      .
    </p>
  );
}
