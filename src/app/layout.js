import localFont from "next/font/local";
import "./globals.css";
import { NATIONAL_SITE } from "@/data/nationalHomeData";
import ConsultationPopupModal from "@/components/shared/ConsultationPopupModal";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-plus-jakarta-sans",
  weight: "400 800",
  style: "normal",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(NATIONAL_SITE.canonicalUrl),
  title: NATIONAL_SITE.seo.title,
  description: NATIONAL_SITE.seo.description,
  alternates: {
    canonical: NATIONAL_SITE.canonicalUrl,
  },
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
    description: NATIONAL_SITE.seo.description,
    url: NATIONAL_SITE.canonicalUrl,
    siteName: NATIONAL_SITE.brandName,
    images: [
      {
        url: NATIONAL_SITE.seo.ogImagePath,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: NATIONAL_SITE.seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: NATIONAL_SITE.seo.title,
    description: NATIONAL_SITE.seo.description,
    images: [
      {
        url: NATIONAL_SITE.seo.ogImagePath,
        alt: NATIONAL_SITE.seo.ogImageAlt,
      },
    ],
  },
  icons: {
    icon: "/images/clinic/favicon.png",
    shortcut: "/images/clinic/favicon.png",
    apple: "/images/clinic/favicon.png",
  },
};

export default function RootLayout({ children }) {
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
        {children}
        <ConsultationPopupModal />
      </body>
    </html>
  );
}
