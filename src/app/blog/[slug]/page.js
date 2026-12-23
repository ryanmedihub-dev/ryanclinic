import { Suspense } from "react";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import Header from "@/components/Header";
import InnerPageHero from "@/components/national/InnerPageHero";
import NationalFooter from "@/components/national/NationalFooter";
import PremiumConsultationCta from "@/components/national/PremiumConsultationCta";
import { MotionProvider } from "@/components/motion/Reveal";
import { ARTICLES_DATA } from "@/data/homeData";
import { SITE_BASE_URL } from "@/data/siteConfig";
import {
  getPublishedArticleBySlug,
  getPublishedArticleSlugs,
  getPublishedArticles,
} from "@/lib/content/blogs/service";
import {
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildPageMetadata,
} from "@/lib/seo";

export async function generateStaticParams() {
  const slugs = await getPublishedArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;
  const result = await getPublishedArticleBySlug(slug);

  if (result.status === "unavailable") {
    return {
      title: "Article Temporarily Unavailable | Ryan Clinic",
      robots: { index: false, follow: false },
    };
  }

  if (result.status !== "found" || !result.article) {
    notFound();
  }

  const { article } = result;
  return buildPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription || ARTICLES_DATA.description,
    canonicalPath: `/blog/${article.slug}`,
    ogImagePath: article.image,
    ogImageAlt: article.imageAlt || article.detailTitle,
  });
}

async function BlogArticleContent({ params }) {
  await connection();
  const { slug } = await params;
  const result = await getPublishedArticleBySlug(slug);

  if (result.status === "not_found") {
    notFound();
  }

  if (result.status === "unavailable" || !result.article) {
    return (
      <MotionProvider>
        <div className="flex min-h-screen flex-col bg-white text-[#171717]">
          <Header />
          <main id="main-content" className="flex-1">
            <section className="border-b border-[#EAEAEA] bg-white py-20 md:py-28">
              <div className="rc-container max-w-2xl text-center">
                <h1 className="font-display text-3xl font-extrabold text-[#171717]">
                  Article Temporarily Unavailable
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#525252]">
                  We are unable to load this article right now. Please try again
                  shortly or explore our other hair restoration guides.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E30A17] px-6 py-3 text-sm font-bold text-white hover:bg-[#B90812]"
                  >
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    Back to All Articles
                  </Link>
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-bold text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
                  >
                    Book a Consultation
                  </Link>
                </div>
              </div>
            </section>
          </main>
          <NationalFooter />
        </div>
      </MotionProvider>
    );
  }

  const { article } = result;
  const { articles: allArticles } = await getPublishedArticles();
  const related = allArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  const pageUrl = buildCanonicalUrl(`/blog/${article.slug}`);
  const articleImageUrl = article.image?.startsWith("http")
    ? article.image
    : `${SITE_BASE_URL}${article.image}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${pageUrl}#article`,
        headline: article.detailTitle,
        description: article.seoDescription || article.excerpt || ARTICLES_DATA.description,
        image: articleImageUrl,
        ...(article.publishedAtIso
          ? { datePublished: article.publishedAtIso }
          : {}),
        ...(article.updatedAtIso
          ? { dateModified: article.updatedAtIso }
          : {}),
        inLanguage: "en-IN",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        author: {
          "@type": "Organization",
          "@id": `${SITE_BASE_URL}/#organization`,
          name: "Ryan Clinic",
          url: SITE_BASE_URL,
        },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_BASE_URL}/#organization`,
          name: "Ryan Clinic",
          url: SITE_BASE_URL,
        },
      },
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Articles", path: "/blog" },
        { name: article.detailTitle, path: `/blog/${article.slug}` },
      ]),
    ],
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex min-h-screen flex-col bg-white text-[#171717]">
        <Header />
        <main id="main-content" className="flex-1">
          <InnerPageHero
            parentBreadcrumb={{ label: "Articles", href: "/blog" }}
            breadcrumbLabel={article.detailTitle}
            eyebrow={
              article.date
                ? `Published ${article.date}`
                : "Ryan Clinic · Article"
            }
            h1={article.detailTitle}
            subhead="Ryan Clinic Hair Restoration Insights"
            body={article.excerpt || ARTICLES_DATA.description}
            primaryCta={{ label: "Book a Consultation", href: "/contact-us" }}
            secondaryCta={{ label: "All Articles", href: "/blog" }}
            headingId="article-detail-heading"
          />

          <article className="border-b border-[#EAEAEA] bg-white py-14 md:py-20">
            <div className="rc-container max-w-4xl">
              <div className="mb-6 flex items-center justify-between gap-4">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E30A17] hover:text-[#B90812]"
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  Back to All Articles
                </Link>
                {article.date && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#686868]">
                    <Calendar
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[#E30A17]"
                    />
                    {article.date}
                  </span>
                )}
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#EAEAEA] bg-[#FFF8F5]">
                <Image
                  src={article.image}
                  alt={article.imageAlt || article.detailTitle}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>

              {article.contentHtml ? (
                /* Contained sanitized rich-text body renderer inheriting new-site typography */
                <div
                  className="mt-10 space-y-5 text-base leading-relaxed text-[#404040] [&_a]:font-semibold [&_a]:text-[#E30A17] [&_a]:underline [&_a:hover]:text-[#B90812] [&_blockquote]:border-l-4 [&_blockquote]:border-[#E30A17] [&_blockquote]:bg-[#FFF8F5] [&_blockquote]:px-5 [&_blockquote]:py-3 [&_blockquote]:italic [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-[#171717] [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#171717] [&_img]:my-6 [&_img]:rounded-2xl [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_table]:my-6 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_td]:border [&_td]:border-[#EAEAEA] [&_td]:px-4 [&_td]:py-2.5 [&_th]:border [&_th]:border-[#EAEAEA] [&_th]:bg-[#FFF8F5] [&_th]:px-4 [&_th]:py-2.5 [&_th]:text-left [&_th]:font-bold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
                  dangerouslySetInnerHTML={{ __html: article.contentHtml }}
                />
              ) : (
                <div className="mt-8 rounded-2xl border border-[#EAEAEA] bg-[#FFF8F5] p-6 sm:p-8">
                  <h2 className="font-display text-xl font-extrabold text-[#171717] sm:text-2xl">
                    Clinical Editorial Overview
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#525252] sm:text-base">
                    The full editorial body for &ldquo;{article.detailTitle}
                    &rdquo; is pending clinical review for the national Ryan
                    Clinic website. For verified treatment guidance in the
                    meantime, explore our approved clinical guides below or book
                    an individual scalp assessment with a treating clinician.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/fue-hair-transplant"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E30A17] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#B90812]"
                    >
                      Explore Hair Transplant Services
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/hair-transplant-cost"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#171717]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#171717] hover:border-[#E30A17] hover:text-[#E30A17]"
                    >
                      Hair Transplant Cost Guide
                    </Link>
                  </div>
                </div>
              )}

              {/* Related Articles */}
              <div className="mt-14 border-t border-[#EAEAEA] pt-10">
                <h2 className="font-display text-2xl font-extrabold text-[#171717]">
                  More Articles
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {related.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAEAEA] bg-white transition-shadow hover:shadow-md"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFF8F5]">
                        <Image
                          src={item.image}
                          alt={item.imageAlt || item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 280px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        {item.date && (
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#E30A17]">
                            {item.date}
                          </p>
                        )}
                        <h3 className="mt-1.5 line-clamp-2 font-display text-sm font-bold text-[#171717] group-hover:text-[#E30A17]">
                          {item.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <PremiumConsultationCta
            eyebrow="Ryan Clinic · Personal Consultation"
            heading="Plan Your Hair Restoration Consultation"
            body="Speak with a clinician to review your hair-loss pattern, donor availability, and treatment plan."
            ctaLabel="Book a Consultation"
            ctaHref="/contact-us"
            secondaryLabel="View All Services"
            secondaryHref="/fue-hair-transplant"
            disclaimer="Medical disclaimer: Educational information only; individual suitability, recovery, and outcomes vary."
          />
        </main>
        <NationalFooter />
      </div>
    </MotionProvider>
  );
}

export default function BlogArticlePage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-white text-[#171717]">
          <Header />
          <main id="main-content" className="flex-1 py-24" />
          <NationalFooter />
        </div>
      }
    >
      <BlogArticleContent params={params} />
    </Suspense>
  );
}
