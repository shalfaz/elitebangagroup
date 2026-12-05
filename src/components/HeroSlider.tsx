"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

const SLIDE_META = [
  {
    id: "heritage",
    imageSrc: "/images/hero-heritage.jpg",
    imageAlt: "Modern corporate skyline representing Elitebanga Group",
    primaryHref: "/businesses",
    secondaryHref: "/about",
  },
  {
    id: "fmcg",
    imageSrc: "/images/hero-fmcg.jpg",
    imageAlt: "Quality-assured food and beverage manufacturing",
    primaryHref: "/businesses/food-and-beverage",
    secondaryHref: "/contact",
  },
  {
    id: "fashion-trade",
    imageSrc: "/images/hero-fashion-trade.jpg",
    imageAlt: "Bangladeshi artisanal textiles and global trade",
    primaryHref: "/businesses/fashions",
    secondaryHref: "/contact",
  },
  {
    id: "community",
    imageSrc: "/images/hero-community.jpg",
    imageAlt: "Sustainable community development in Bangladesh",
    primaryHref: "/contribute",
    secondaryHref: "/contribute#community",
  },
];

export function HeroSlider() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const isBn = lang === "bn";
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDE_META.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDE_META.length) % SLIDE_META.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  return (
    <section
      aria-label="Elitebanga Group Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative h-[560px] w-full overflow-hidden bg-[#0B2240] sm:h-[600px] md:h-[640px]"
    >
      {SLIDE_META.map((meta, index) => {
        const slideText = t.heroSlides[index];
        const isActive = index === current;
        return (
          <div
            key={meta.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive
                ? "z-10 opacity-100"
                : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <Image
              src={meta.imageSrc}
              alt={meta.imageAlt}
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />

            {/* Mobile (< md): Bottom-up directional gradient keeping upper photography unobstructed */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2240]/95 via-[#0B2240]/55 to-transparent md:hidden"
            />

            {/* Desktop (md+): Left-to-right directional gradient keeping right 60% vivid and natural */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0B2240]/90 via-[#0B2240]/45 to-transparent md:block"
            />

            {/* Mobile bottom-aligned (items-end pb-16), Desktop vertically centered (md:items-center md:pb-0) */}
            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-5 pb-16 pt-8 sm:px-10 md:items-center md:px-20 md:pb-0 md:pt-0 lg:px-24">
              <div className="max-w-xl md:max-w-2xl">
                <div className="mb-2.5 flex items-center gap-2.5 sm:mb-3.5 md:mb-5 md:gap-3">
                  <span className="h-0.5 w-6 shrink-0 bg-[#C59B27] sm:w-8" />
                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#E5C158] uppercase sm:text-xs">
                    {slideText.badge}
                  </span>
                </div>

                <h1
                  className={`font-heading text-2xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-3xl md:text-5xl ${
                    isBn
                      ? "leading-[1.38] md:leading-[1.34]"
                      : "leading-[1.18] md:leading-[1.14]"
                  }`}
                >
                  {slideText.headline}
                </h1>

                <p
                  className={`mt-2.5 line-clamp-2 max-w-xl text-slate-100/95 sm:mt-3.5 sm:line-clamp-none md:mt-5 ${
                    isBn
                      ? "text-xs leading-[1.7] sm:text-sm md:text-base"
                      : "text-xs leading-relaxed sm:text-sm md:text-lg"
                  }`}
                >
                  {slideText.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3 md:mt-8">
                  <Link
                    href={meta.primaryHref}
                    className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#C59B27] px-4 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#A67F1E] sm:h-12 sm:gap-2 sm:px-6 sm:text-sm"
                  >
                    <span>{slideText.primaryLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={meta.secondaryHref}
                    className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/40 bg-[#0B2240]/45 px-4 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#E5C158] hover:bg-[#0B2240]/70 sm:h-12 sm:gap-2 sm:px-6 sm:text-sm"
                  >
                    <span>{slideText.secondaryLabel}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Far-Edge Left / Right Navigation Arrows on Desktop */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0B2240]/70 text-white backdrop-blur-xs transition-all hover:border-[#C59B27] hover:bg-[#C59B27] md:left-5 md:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0B2240]/70 text-white backdrop-blur-xs transition-all hover:border-[#C59B27] hover:bg-[#C59B27] md:right-5 md:inline-flex"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Bottom Controls */}
      <div className="absolute inset-x-0 bottom-3.5 z-20 md:bottom-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-10 md:px-20 lg:px-24">
          <div className="flex items-center gap-2.5">
            {SLIDE_META.map((slide, index) => {
              const isActive = index === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-9 bg-[#C59B27]"
                      : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <span className="font-heading text-xs font-bold tracking-widest text-white/90 drop-shadow-xs">
              0{current + 1}{" "}
              <span className="text-white/55">/ 0{SLIDE_META.length}</span>
            </span>
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#0B2240]/75 text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#0B2240]/75 text-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
