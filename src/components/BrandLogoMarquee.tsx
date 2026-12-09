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
  return "border-slate-200 bg-white hover:border-[#C59B27] shadow-xs";
}

export function BrandLogoMarquee() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const trackItems = [
    ...BRAND_MARQUEE_ITEMS,
    ...BRAND_MARQUEE_ITEMS,
    ...BRAND_MARQUEE_ITEMS,
    ...BRAND_MARQUEE_ITEMS,
  ];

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
      <div className="marquee-wrapper relative mt-8 overflow-hidden sm:mt-10">
        {/* Soft edge fade masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F4F7FA] to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F4F7FA] to-transparent sm:w-28"
          aria-hidden="true"
        />

        <div className="animate-marquee flex items-center gap-4 px-3 py-1 sm:gap-6">
          {trackItems.map((item, idx) => {
            const cardClasses = getTileClasses(item.surface);
            return (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                aria-label={item.name}
                className={`group flex h-32 w-52 shrink-0 items-center justify-center overflow-hidden rounded-xl border px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:h-36 sm:w-64 sm:px-6 sm:py-4 ${cardClasses}`}
              >
                <Image
                  src={item.logoSrc}
                  alt={item.name}
                  width={260}
                  height={120}
                  unoptimized
                  className={`h-auto w-auto max-h-24 max-w-full object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-28 ${
                    item.logoScaleClass ?? ""
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
