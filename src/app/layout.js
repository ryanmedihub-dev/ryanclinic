import localFont from "next/font/local";
import "./globals.css";
import { NATIONAL_SITE } from "@/data/nationalHomeData";
import DeferredConsultationPopup from "@/components/shared/DeferredConsultationPopup";
import FloatingContactActions from "@/components/shared/FloatingContactActions";
import GoogleAnalytics from "@/components/shared/GoogleAnalytics";
import { PrivacyPolicyProvider } from "@/components/shared/PrivacyPolicyContext";
import { getPhaseBApprovalFlags } from "@/data/phaseBApprovalConfig";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-plus-jakarta-sans",
  weight: "400 800",
  style: "normal",
  display: "swap",
});

function buildVerificationMetadata() {
  const google = String(process.env.GOOGLE_SITE_VERIFICATION || "").trim();
  const bing = String(process.env.BING_SITE_VERIFICATION || "").trim();
  const meta = String(process.env.META_DOMAIN_VERIFICATION || "").trim();

  const verification = {};
  if (google) verification.google = google;
  const other = {};
  if (bing) other["msvalidate.01"] = bing;
  if (meta) other["facebook-domain-verification"] = meta;
  if (Object.keys(other).length > 0) verification.other = other;

  return Object.keys(verification).length > 0 ? verification : undefined;
}

export const metadata = {
  metadataBase: new URL(NATIONAL_SITE.canonicalUrl),
  title: NATIONAL_SITE.seo.title,
  description: NATIONAL_SITE.seo.description,
  alternates: {
    canonical: NATIONAL_SITE.canonicalUrl,
  },
  verification: buildVerificationMetadata(),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    locale: NATIONAL_SITE.locale,
    type: "website",
    title: NATIONAL_SITE.seo.title,
    description: NATIONAL_SITE.seo.ogDescription,
    url: NATIONAL_SITE.canonicalUrl,
    siteName: NATIONAL_SITE.brandName,
    images: [
      {
        url: NATIONAL_SITE.seo.ogImagePath,
        width: NATIONAL_SITE.seo.ogImageWidth,
        height: NATIONAL_SITE.seo.ogImageHeight,
        type: "image/jpeg",
        alt: NATIONAL_SITE.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: NATIONAL_SITE.seo.title,
    description: NATIONAL_SITE.seo.ogDescription,
    images: [
      {
        url: NATIONAL_SITE.seo.ogImagePath,
        alt: NATIONAL_SITE.seo.ogImageAlt,
      },
    ],
  },
};

export default function RootLayout({ children }) {
  const { privacyPolicyEnabled } = getPhaseBApprovalFlags();
  return (
    <html
      lang={NATIONAL_SITE.language}
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${plusJakartaSans.className} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className={`${plusJakartaSans.className} min-h-full flex flex-col bg-white font-sans text-[#171717]`}
      >
        <noscript>
          <style>{`[data-reveal="1"]{opacity:1!important;transform:none!important;clip-path:none!important;}`}</style>
        </noscript>
        <PrivacyPolicyProvider enabled={privacyPolicyEnabled}>
          {children}
          <GoogleAnalytics />
          <DeferredConsultationPopup />
          <FloatingContactActions />
        </PrivacyPolicyProvider>
      </body>
    </html>
  );
}
