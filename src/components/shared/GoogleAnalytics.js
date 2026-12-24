import Script from "next/script";

const GA4_ID_PATTERN = /^G-[A-Z0-9]{6,16}$/i;

/**
 * Minimal, privacy-safe, disabled-by-default GA4 loader for ryanclinic.com.
 *
 * Activation requires ALL three conditions:
 * 1. Production runtime (`NODE_ENV === "production"`)
 * 2. Explicit activation flag (`NEXT_PUBLIC_GA_ENABLED === "1"`)
 * 3. Valid organization-owned GA4 Measurement ID (`NEXT_PUBLIC_GA_MEASUREMENT_ID`)
 *
 * Disables ad personalization and Google Signals; emits zero custom medical or
 * patient-lead events and zero PII. Zero visible UI impact.
 */
export default function GoogleAnalytics() {
  if (process.env.NODE_ENV !== "production") return null;
  if (process.env.NEXT_PUBLIC_GA_ENABLED !== "1") return null;

  const measurementId = String(
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""
  ).trim();
  if (!GA4_ID_PATTERN.test(measurementId)) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="ryanclinic-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(measurementId)}, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            anonymize_ip: true
          });
        `}
      </Script>
    </>
  );
}
