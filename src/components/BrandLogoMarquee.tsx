"use client";

import { useState } from "react";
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
  const [touchPaused, setTouchPaused] = useState(false);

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
      <div
        className="marquee-wrapper relative mt-8 overflow-hidden sm:mt-10"
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTouchPaused(false)}
        onTouchCancel={() => setTouchPaused(false)}
      >
        <div
          className="animate-marquee flex w-max items-center motion-reduce:animate-none hover:[animation-play-state:paused]"
          style={{
            animationPlayState: touchPaused ? "paused" : undefined,
          }}
        >
          {[false, true].map((duplicate) => (
            <div
              key={duplicate ? "duplicate" : "original"}
              aria-hidden={duplicate || undefined}
              className="flex shrink-0 items-center gap-4 py-1 pl-3 pr-1 sm:gap-6 sm:pl-6 sm:pr-0"
            >
              {BRAND_MARQUEE_ITEMS.map((item) => {
                const cardClasses = getTileClasses(item.surface);
                return (
                  <Link
                    key={`${item.id}-${duplicate ? "duplicate" : "original"}`}
                    href={item.href}
                    aria-label={item.name}
                    tabIndex={duplicate ? -1 : undefined}
                    className={`group flex h-32 w-52 shrink-0 items-center justify-center overflow-hidden rounded-xl border px-4 py-3 transition-colors duration-200 sm:h-36 sm:w-64 sm:px-6 sm:py-4 ${cardClasses}`}
                  >
                    <Image
                      src={item.logoSrc}
                      alt={item.name}
                      width={260}
                      height={120}
                      loading="eager"
                      decoding="async"
                      unoptimized
                      className={`h-auto w-auto max-h-24 max-w-full object-contain sm:max-h-28 ${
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
