"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  id: string;
  badge: string;
  headline: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "heritage",
    badge: "Group Heritage & Scale",
    headline: "Building Tomorrow's Enterprises, Rooted in Bangladeshi Heritage",
    subtitle:
      "A diversified Bangladeshi conglomerate uniting high-trust operating concerns—spanning Food & Beverage (Jomidar), Artisanal Fashions (Shilpalay), Global Trade (Looklify), and Social Impact.",
    imageSrc: "/images/hero-heritage.jpg",
    imageAlt: "Modern corporate skyline representing Elitebanga Group",
    primaryCta: { label: "Explore Our Businesses", href: "/businesses" },
    secondaryCta: { label: "About Elitebanga Group", href: "/about" },
  },
  {
    id: "fmcg",
    badge: "Food & Beverage Excellence",
    headline: "Pure Quality for Every Household",
    subtitle:
      "Delivering authentic Bangladeshi culinary staples and traditional beverages through Elitebanga Food & Beverage Ltd. and its flagship brand Jomidar—crafted for nationwide distribution.",
    imageSrc: "/images/hero-fmcg.jpg",
    imageAlt: "Quality-assured food and consumer care manufacturing",
    primaryCta: { label: "Explore Food & Beverage", href: "/businesses/food-and-beverage" },
    secondaryCta: { label: "Distribution Inquiries", href: "/contact" },
  },
  {
    id: "fashion-trade",
    badge: "Artisanal Fashion & Global Trade",
    headline: "Taking Local Craftsmanship to Global Markets",
    subtitle:
      "Celebrating timeless Bangladeshi handloom artistry with Shilpalay while connecting modern cross-border commerce and international sourcing through Looklify.",
    imageSrc: "/images/hero-fashion-trade.jpg",
    imageAlt: "Bangladeshi artisanal textiles and global trade",
    primaryCta: { label: "Discover Shilpalay & Looklify", href: "/businesses/fashions" },
    secondaryCta: { label: "Partner With Us", href: "/contact" },
  },
  {
    id: "community",
    badge: "Social Impact & Sustainability",
    headline: "Empowering Communities Across Bangladesh",
    subtitle:
      "Advancing bilingual community education, humanitarian relief, environmental stewardship, and dignified workplaces through One World Hands and group-wide ESG standards.",
    imageSrc: "/images/hero-community.jpg",
    imageAlt: "Sustainable community development in Bangladesh",
    primaryCta: { label: "Explore Our Impact", href: "/contribute" },
    secondaryCta: { label: "Community Programs", href: "/contribute#community" },
  },
];

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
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
      className="relative h-[540px] w-full overflow-hidden bg-[#0B2240] md:h-[620px]"
    >
      {/* Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === current;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
            }`}
          >
            {/* Background Photography */}
            <Image
              src={slide.imageSrc}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              unoptimized
              className="object-cover object-center"
            />

            {/* Sleek Corporate Royal Navy Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B2240]/92 via-[#0B2240]/65 to-[#0B2240]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/60 via-transparent to-transparent" />

            {/* Slide Copy Container */}
            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl pb-10">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-0.5 w-8 bg-[#C59B27]" />
                  <span className="text-xs font-bold tracking-[0.2em] text-[#E5C158] uppercase">
                    {slide.badge}
                  </span>
                </div>

                <h1 className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.25rem]">
                  {slide.headline}
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base md:text-lg">
                  {slide.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href={slide.primaryCta.href}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C59B27] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#A67F1E]"
                  >
                    <span>{slide.primaryCta.label}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={slide.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-[#E5C158] hover:bg-white/20"
                  >
                    <span>{slide.secondaryCta.label}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Left / Right Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0B2240]/60 text-white backdrop-blur-xs transition-all hover:border-[#C59B27] hover:bg-[#C59B27] md:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0B2240]/60 text-white backdrop-blur-xs transition-all hover:border-[#C59B27] hover:bg-[#C59B27] md:inline-flex"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Bottom Controls: Indicator Dots + Slide Counter */}
      <div className="absolute inset-x-0 bottom-6 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.badge}`}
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
              <span className="text-white/45">/ 0{HERO_SLIDES.length}</span>
            </span>
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#0B2240]/70 text-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#0B2240]/70 text-white"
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
