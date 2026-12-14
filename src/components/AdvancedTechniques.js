"use client";

import { TECHNIQUES_DATA } from "@/data/homeData";
import { Reveal, Stagger, Item, RedLine, Eyebrow } from "@/components/motion/Reveal";

export default function AdvancedTechniques() {
  return (
    <section
      aria-labelledby="techniques-heading"
      className="bg-white py-20 md:py-28 border-b border-[#EAEAEA]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <Eyebrow>{TECHNIQUES_DATA.eyebrow}</Eyebrow>
            <h2
              id="techniques-heading"
              className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#171717] sm:text-4xl lg:text-[42px]"
            >
              {TECHNIQUES_DATA.heading}{" "}
              <span className="text-[#E30A17]">
                {TECHNIQUES_DATA.headingAccent}
              </span>
            </h2>
            <RedLine delay={0.2} className="mt-5 w-16" />
            <p className="mt-5 text-sm leading-relaxed text-[#686868] sm:text-base">
              {TECHNIQUES_DATA.description}
            </p>
          </Reveal>

          <Stagger
            gap={0.05}
            className="lg:col-span-8 divide-y divide-[#EAEAEA] border-y border-[#EAEAEA]"
          >
            {TECHNIQUES_DATA.items.map((item) => (
              <Item
                key={item.number}
                as="article"
                className="group grid grid-cols-1 gap-3 py-7 transition-colors hover:bg-[#FFF8F5]/80 sm:grid-cols-12 sm:gap-6 sm:px-4"
              >
                <div className="sm:col-span-2">
                  <span className="font-display text-2xl font-extrabold text-[#E30A17]">
                    {item.number}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="text-lg font-bold leading-snug text-[#171717] transition-colors group-hover:text-[#E30A17] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#686868]">
                    {item.description}
                  </p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
