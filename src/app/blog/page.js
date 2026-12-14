import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider } from "@/components/motion/Reveal";
import { ARTICLES_DATA } from "@/data/homeData";

export const metadata = {
  title: "Ryan Clinic: Hair Transplant Articles & Insights",
  description: ARTICLES_DATA.description,
  alternates: {
    canonical: "https://ryanclinic.com/blog",
  },
};

export default function BlogIndexPage() {
  return (
    <MotionProvider>
      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />
        <main id="main-content" className="flex-1">
          <InnerPageHero
            breadcrumbLabel="Articles"
            eyebrow={ARTICLES_DATA.eyebrow}
            h1={`${ARTICLES_DATA.heading} ${ARTICLES_DATA.headingAccent}`}
            subhead="Educational reading on hair restoration planning, techniques, and pre-procedure care."
            body={ARTICLES_DATA.description}
            primaryCta={{ label: "Book a Consultation", href: "/contact-us" }}
            secondaryCta={{ label: "Explore Services", href: "/services" }}
            headingId="blog-index-heading"
          />

          <section className="border-b border-[#EAEAEA] bg-white py-16 md:py-24">
            <div className="rc-container">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {ARTICLES_DATA.items.map((article) => (
                  <article
                    key={article.href}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]/60 transition-shadow hover:shadow-md"
                  >
                    <Link
                      href={article.href}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-white"
                    >
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E30A17]">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {article.date}
                        </p>
                        <h2 className="mt-2.5 font-display text-lg font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#E30A17]">
                          <Link href={article.href}>{article.title}</Link>
                        </h2>
                      </div>
                      <div className="mt-5 border-t border-[#EAEAEA] pt-4">
                        <Link
                          href={article.href}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                        >
                          Read Article
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Personal Consultation"
            heading="Have Questions About Hair Restoration?"
            body="Discuss your hair-loss pattern, donor capacity, and treatment options directly with a clinician."
            ctaLabel="Book a Consultation"
            ctaHref="/contact-us"
            secondaryLabel="View Cost Guide"
            secondaryHref="/hair-transplant-cost"
            disclaimer="Medical disclaimer: Educational information only; individual suitability, recovery, and outcomes vary."
          />
        </main>
        <NationalFooter />
      </div>
    </MotionProvider>
  );
}
