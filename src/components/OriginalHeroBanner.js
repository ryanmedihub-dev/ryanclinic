import { getImageProps } from "next/image";

/**
 * Restored original Ryan Clinic composite hero banner.
 * Uses Next.js getImageProps() + <picture> so only the active viewport's hero
 * image (desktop >= 768px or mobile < 768px) is fetched—eliminating dual
 * priority preload contention while preserving the exact md:-mt-[1%] desktop
 * crop and full-bleed mobile presentation.
 */
export default function OriginalHeroBanner() {
  const common = {
    alt: "The Turkey Specialist Hair Transplant — Ryan Clinic team and patients",
    sizes: "100vw",
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: "/images/clinic/hero-banner-desktop.jpg",
    width: 4634,
    height: 2093,
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileImgProps },
  } = getImageProps({
    ...common,
    src: "/images/clinic/hero-banner-mobile.jpg",
    width: 2450,
    height: 2800,
  });

  return (
    <section
      aria-label="Ryan Clinic — The Turkey Specialist Hair Transplant"
      className="w-full overflow-hidden border-b border-[#EAEAEA] bg-white"
    >
      <picture className="block w-full aspect-[2450/2800] md:aspect-[4634/2093]">
        <source
          media="(min-width: 768px)"
          srcSet={desktopSrcSet}
          sizes="100vw"
          width={4634}
          height={2093}
        />
        <source
          media="(max-width: 767px)"
          srcSet={mobileSrcSet}
          sizes="100vw"
          width={2450}
          height={2800}
        />
        <img
          {...mobileImgProps}
          alt={common.alt}
          fetchPriority="high"
          decoding="async"
          className="block h-full w-full object-cover md:-mt-[1%]"
        />
      </picture>
    </section>
  );
}
