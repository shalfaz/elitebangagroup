"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { BRAND_MARQUEE_ITEMS, type BrandSurface } from "@/data/corporate";

function getTileClasses(surface: BrandSurface) {
  if (surface === "leaf-green") {
    return "border-[#16A34A] bg-gradient-to-br from-[#15803D] to-[#22C55E] hover:border-[#14532D] shadow-sm";
  }
  if (surface === "ocean-blue") {
    return "border-[#0284C7] bg-gradient-to-br from-[#0077B6] to-[#0284C7] hover:border-[#0369A1] shadow-sm";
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
                className={`group flex h-28 w-48 shrink-0 items-center justify-center overflow-hidden rounded-xl border px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:h-36 sm:w-60 sm:px-7 sm:py-5 ${cardClasses}`}
              >
                <Image
                  src={item.logoSrc}
                  alt={item.name}
                  width={220}
                  height={96}
                  unoptimized
                  className={`h-16 max-w-[88%] w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-20 ${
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
