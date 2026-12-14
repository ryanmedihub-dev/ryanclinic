import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, CheckCircle2, Calculator } from "lucide-react";
import { JOURNEY_AND_COST_DATA, SITE_CONTACT } from "@/data/homeData";

export default function JourneyAndCost() {
  const { journey, cost } = JOURNEY_AND_COST_DATA;

  return (
    <>
      {/* Signature Red Conversion Band + White Spotlight */}
      <section
        aria-labelledby="journey-heading"
        className="bg-[#E30A17] py-16 md:py-24 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center">
            {/* Left Bold Red Conversion Panel */}
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                {journey.eyebrow}
              </span>

              <h2
                id="journey-heading"
                className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
              >
                {journey.heading}{" "}
                <span className="text-[#FFF8F4]/90 underline decoration-white/40 underline-offset-4">
                  {journey.headingAccent}
                </span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                {journey.body}
              </p>

              <div className="mt-6 flex items-center gap-8 border-y border-white/25 py-4">
                {journey.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-bold text-white">
                      {stat.num}
                    </p>
                    <p className="text-xs text-white/80">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={journey.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#E30A17] shadow-sm transition-colors hover:bg-[#FFF8F4]"
                >
                  Book Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </div>
            </div>

            {/* Right Crisp White Featured Result Panel */}
            <div className="lg:col-span-6 rounded-3xl bg-white p-7 text-[#242424] shadow-xl sm:p-9">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#EAEAEA] bg-[#FFF8F4]">
                  <Image
                    src={journey.featuredResult.image}
                    alt={journey.featuredResult.title}
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E30A17]">
                    {journey.featuredResult.badge}
                  </span>
                  <p className="mt-0.5 text-base font-bold text-[#242424]">
                    {journey.featuredResult.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#666666]">
                    {journey.featuredResult.meta}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#EAEAEA] pt-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E30A17]">
                  {journey.resultsEyebrow}
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#242424]">
                  {journey.resultsHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#666666]">
                  {journey.resultsBody}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {journey.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-sm font-medium text-[#242424]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E30A17]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    href={journey.resultsCtaHref}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#E30A17] hover:text-[#B90812] hover:underline"
                  >
                    {journey.resultsCtaLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hair Transplant Cost in Delhi — Asymmetric Editorial Band */}
      <section
        aria-labelledby="cost-overview-heading"
        className="bg-[#FFF8F4] py-14 md:py-20 border-b border-[#EAEAEA]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E30A17]">
                {cost.eyebrow}
              </span>
              <h2
                id="cost-overview-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#242424] sm:text-3xl md:text-4xl"
              >
                {cost.heading}
              </h2>
              <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-[#666666] sm:text-base">
                {cost.body}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href={cost.ctaHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E30A17] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B90812]"
              >
                <Calculator className="h-4 w-4" />
                {cost.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
