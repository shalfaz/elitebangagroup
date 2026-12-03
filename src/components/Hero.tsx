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

export function Hero() {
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

            <div className="absolute inset-0 bg-gradient-to-r from-[#0B2240]/92 via-[#0B2240]/70 to-[#0B2240]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/65 via-transparent to-[#0B2240]/25" />

            {/* Generous horizontal padding (md:px-20 lg:px-24) so side arrows NEVER overlap headline text */}
            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 pb-24 pt-12 sm:px-10 md:px-20 md:pb-28 md:pt-16 lg:px-24">
              <div className="max-w-2xl">
                <div className="mb-4 flex items-center gap-3 sm:mb-5">
                  <span className="h-0.5 w-7 shrink-0 bg-[#C59B27] sm:w-8" />
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#E5C158] uppercase sm:text-xs">
                    {slideText.badge}
                  </span>
                </div>

                <h1
                  className={`font-heading font-extrabold tracking-tight text-white ${
                    isBn
                      ? "text-2xl leading-[1.4] sm:text-4xl lg:text-5xl"
                      : "text-3xl leading-[1.15] sm:text-4xl lg:text-5xl xl:text-[3.35rem]"
                  }`}
                >
                  {slideText.headline}
                </h1>

                <p
                  className={`mt-4 max-w-xl text-slate-200 sm:mt-5 ${
                    isBn
                      ? "text-sm leading-[1.75] sm:text-base"
                      : "text-sm leading-relaxed sm:text-base md:text-lg"
                  }`}
                >
                  {slideText.subtitle}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
                  <Link
                    href={meta.primaryHref}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C59B27] px-6 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#A67F1E] sm:w-auto"
                  >
                    <span>{slideText.primaryLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link
                    href={meta.secondaryHref}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#E5C158] hover:bg-white/20 sm:w-auto"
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
      <div className="absolute inset-x-0 bottom-6 z-20">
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
            <span className="font-heading text-xs font-bold tracking-widest text-white/90">
              0{current + 1}{" "}
              <span className="text-white/45">/ 0{SLIDE_META.length}</span>
            </span>
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#0B2240]/75 text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#0B2240]/75 text-white"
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
