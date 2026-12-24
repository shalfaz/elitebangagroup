"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { BRAND_MARQUEE_ITEMS, type BrandSurface } from "@/data/corporate";

function getTileClasses(surface: BrandSurface) {
  if (surface === "royal-black") {
    return "border-neutral-800 bg-[#0A0A0A] hover:border-[#C59B27] shadow-sm";
  }
  if (surface === "ocean-blue") {
    return "border-[#0077B6] bg-[#0077B6] hover:border-[#0369A1] shadow-sm";
  }
  if (surface === "deep-navy") {
    return "border-[#0B1F3A] bg-[#0B1F3A] hover:border-[#C59B27] shadow-sm";
  }
  return "border-slate-200 bg-white hover:border-[#C59B27] shadow-sm";
}

export function BrandLogoMarquee() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <section
      aria-label="Our Brands and Initiatives"
      className="border-t border-slate-200/80 bg-[#F4F7FA] pb-14 pt-14 sm:pb-20 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="corporate-badge-gold">{t.home.marqueeBadge}</span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
            {t.home.marqueeTitle}
          </h2>
        </div>
      </div>

      {/* Seamless Infinite Auto-Scrolling Marquee */}
      <div className="marquee-wrapper relative mt-8 sm:mt-10">
        <div className="animate-marquee flex w-max items-center motion-reduce:animate-none">
          {[false, true].map((duplicate) => (
            <div
              key={duplicate ? "duplicate" : "original"}
              aria-hidden={duplicate || undefined}
              className="flex shrink-0 items-center gap-4 py-1 pl-3 pr-1 sm:gap-6 sm:pl-6 sm:pr-0"
            >
              {BRAND_MARQUEE_ITEMS.map((item) => {
                const cardClasses = getTileClasses(item.surface);
                const isFullBleed =
                  item.id === "the-bengal-meridian" ||
                  item.id === "one-world-hands";
                const fullBleedClasses =
                  item.id === "the-bengal-meridian"
                    ? "border-0 bg-[#07172d]"
                    : item.id === "one-world-hands"
                    ? "border-0 bg-[#0095da]"
                    : "";
                return (
                  <Link
                    key={`${item.id}-${duplicate ? "duplicate" : "original"}`}
                    href={item.href}
                    aria-label={item.name}
                    tabIndex={duplicate ? -1 : undefined}
                    className={`group flex h-32 w-52 shrink-0 items-center justify-center overflow-hidden rounded-xl transition-colors duration-200 sm:h-36 sm:w-64 ${
                      isFullBleed
                        ? fullBleedClasses
                        : `border px-2 py-2 sm:px-3 sm:py-2 ${cardClasses}`
                    }`}
                  >
                    <Image
                      src={item.logoSrc}
                      alt={item.name}
                      width={260}
                      height={120}
                      loading="eager"
                      decoding="async"
                      unoptimized
                      className={`h-full w-full ${
                        isFullBleed
                          ? item.id === "one-world-hands"
                            ? "scale-[0.94] object-cover object-center"
                            : "object-cover object-center"
                          : "max-h-28 object-contain px-1 sm:max-h-32"
                      } ${
                        item.logoScaleClass ?? ""
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
