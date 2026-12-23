"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { ARTICLES_DATA } from "@/data/homeData";

export default function LatestArticles({ articles = null }) {
  const items =
    Array.isArray(articles) && articles.length > 0
      ? articles
      : ARTICLES_DATA.items;
  const [startIdx, setStartIdx] = useState(0);

  if (!items || items.length === 0) return null;

  // Build a window of 5 articles: 1 featured on the left + 4 recent cards on the right
  const visible = Array.from({ length: Math.min(5, items.length) }, (_, i) => {
    return items[(startIdx + i) % items.length];
  });
  const [featured, ...supporting] = visible;

  function handlePrev() {
    setStartIdx((prev) => (prev - 1 + items.length) % items.length);
  }

  function handleNext() {
    setStartIdx((prev) => (prev + 1) % items.length);
  }

  return (
    <section
      id="latest-articles"
      aria-labelledby="articles-heading"
      className="scroll-mt-24 border-b border-[#EAEAEA] bg-white py-12 md:py-16"
    >
      <div className="rc-container">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
              {ARTICLES_DATA.eyebrow}
            </span>
            <h2
              id="articles-heading"
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#171717] sm:text-3xl lg:text-4xl"
            >
              {ARTICLES_DATA.heading}{" "}
              <span className="text-[#E30A17]">
                {ARTICLES_DATA.headingAccent}
              </span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#686868]">
              {ARTICLES_DATA.description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous articles"
                onClick={handlePrev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next articles"
                onClick={handleNext}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/15 bg-white text-[#171717] transition-colors hover:border-[#E30A17] hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <Link
              href={ARTICLES_DATA.viewAllHref}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#E30A17] px-5 py-2.5 text-sm font-semibold text-[#E30A17] transition-colors hover:bg-[#E30A17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17] focus-visible:ring-offset-2"
            >
              View All Articles
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 1 Large Featured Article (left) + 4 Recent Article Cards (right) — Fits One Screen */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {featured && (
            <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FAF6F4] transition-shadow duration-300 hover:shadow-md lg:col-span-6">
              <Link
                href={featured.href}
                className="relative aspect-[16/9.5] w-full overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E30A17]"
              >
                <Image
                  src={featured.image}
                  alt={featured.imageAlt || featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#E30A17] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Featured
                </span>
              </Link>
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  {featured.date && (
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E30A17]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {featured.date}
                    </p>
                  )}
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#E30A17] sm:text-2xl">
                    <Link href={featured.href}>{featured.title}</Link>
                  </h3>
                </div>
                <div className="mt-4 border-t border-[#EAEAEA] pt-3.5">
                  <Link
                    href={featured.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
                  >
                    Read Article
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* 4 Recent Article Cards — Evenly Spaced, Zero Awkward Gaps */}
          <div className="flex flex-col gap-3 lg:col-span-6">
            {supporting.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className="group flex flex-1 items-center gap-4 rounded-2xl border border-[#EAEAEA] bg-white p-3 transition-all duration-200 hover:border-[#E30A17]/40 hover:bg-[#FAF6F4] hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E30A17]"
              >
                <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-[#EAEAEA] bg-[#FAF6F4] sm:h-[86px] sm:w-[126px]">
                  <Image
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    fill
                    sizes="126px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  {article.date && (
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#E30A17]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {article.date}
                    </p>
                  )}
                  <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#E30A17] sm:text-[15px]">
                    {article.title}
                  </h3>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#686868] group-hover:text-[#E30A17]">
                    Read article
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
