"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SUBSIDIARIES, type SubsidiaryDetail } from "@/data/corporate";

interface ConcernCardsGridProps {
  variant?: "grid" | "carousel";
}

interface ConcernCardProps {
  subsidiary: SubsidiaryDetail;
  isBn: boolean;
  duplicate?: boolean;
  carousel?: boolean;
}

function ConcernCard({
  subsidiary,
  isBn,
  duplicate = false,
  carousel = false,
}: ConcernCardProps) {
  const companyLabel = isBn
    ? subsidiary.companyNameBn
    : subsidiary.companyName;
  const brandLabel = isBn
    ? subsidiary.brand.nameBn
    : subsidiary.brand.name;
  const categoryLabel = isBn
    ? subsidiary.categoryBadgeBn
    : subsidiary.categoryBadge;
  const cardSize = carousel
    ? "w-[280px] sm:w-[340px] h-[210px] sm:h-[230px]"
    : "w-full h-60";
  const logoSize = carousel
    ? "max-h-[110px] sm:max-h-[125px] max-w-[78%]"
    : "max-h-40 max-w-full";
  const logoPadding = carousel ? "" : "px-8 py-6";

  return (
    <Link
      data-concern-card
      href={`/businesses/${subsidiary.slug}`}
      aria-label={
        isBn
          ? `${companyLabel} — ফ্ল্যাগশিপ ব্র্যান্ড: ${brandLabel}`
          : `Explore ${subsidiary.companyName} — Flagship Brand: ${subsidiary.brand.name}`
      }
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      className={`group relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_rgba(11,34,64,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 ${cardSize}`}
    >
      <Image
        src={subsidiary.companyLogoSrc}
        alt={subsidiary.companyName}
        width={320}
        height={180}
        unoptimized
        className={`h-auto w-auto object-contain ${logoSize} ${logoPadding} ${
          subsidiary.logoScaleClass ?? ""
        }`}
      />

      <div className="absolute inset-0 flex translate-y-full flex-col justify-between bg-[#0B2240] p-6 text-white transition-all duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0">
        <div>
          <span className="inline-flex max-w-full truncate rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#E5C158] uppercase">
            {categoryLabel}
          </span>
          <h3 className="mt-4 line-clamp-2 font-heading text-lg font-extrabold leading-snug text-white">
            {companyLabel}
          </h3>
          <p className="mt-2 text-sm font-medium text-slate-200">
            {isBn ? "ফ্ল্যাগশিপ ব্র্যান্ড: " : "Flagship Brand: "}
            <span className="font-bold text-[#D4AF37]">{brandLabel}</span>
          </p>
        </div>

        <div className="flex items-center gap-1.5 border-t border-white/15 pt-3 text-xs font-bold tracking-wide text-[#D4AF37] uppercase">
          <span>{isBn ? "আরও দেখুন" : "View More"}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}

export function ConcernCardsGrid({
  variant = "grid",
}: ConcernCardsGridProps) {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const isCarousel = variant === "carousel";
  const viewportRef = useRef<HTMLDivElement>(null);
  const resumeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [interactionPaused, setInteractionPaused] = useState(false);

  useEffect(
    () => () => {
      if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    },
    [],
  );

  const pauseAutoSlide = () => {
    setInteractionPaused(true);
    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
  };

  const resumeAutoSlideSoon = () => {
    if (resumeTimeout.current) clearTimeout(resumeTimeout.current);
    resumeTimeout.current = setTimeout(
      () => setInteractionPaused(false),
      4000,
    );
  };

  const handleViewportScroll = () => {
    const viewport = viewportRef.current;
    const track = viewport?.firstElementChild;
    const firstSet = track?.firstElementChild;
    if (!(viewport && firstSet instanceof HTMLElement)) return;

    const cycleWidth = firstSet.getBoundingClientRect().width;
    if (cycleWidth === 0) return;

    while (viewport.scrollLeft >= cycleWidth) {
      viewport.scrollLeft -= cycleWidth;
    }
  };

  if (!isCarousel) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SUBSIDIARIES.map((subsidiary) => (
          <ConcernCard
            key={subsidiary.slug}
            subsidiary={subsidiary}
            isBn={isBn}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      ref={viewportRef}
      onScroll={handleViewportScroll}
      onPointerDown={pauseAutoSlide}
      onPointerUp={resumeAutoSlideSoon}
      onPointerCancel={resumeAutoSlideSoon}
      onPointerLeave={resumeAutoSlideSoon}
      onWheel={() => {
        pauseAutoSlide();
        resumeAutoSlideSoon();
      }}
      role="region"
      aria-label={isBn ? "ব্যবসাসমূহ ক্যারোসেল" : "Businesses carousel"}
      aria-roledescription="carousel"
      className="no-scrollbar overflow-x-auto overflow-y-hidden overscroll-x-contain touch-pan-x"
    >
      <div
        className={`animate-marquee flex w-max hover:[animation-play-state:paused] motion-reduce:animate-none ${
          interactionPaused ? "[animation-play-state:paused]" : ""
        }`}
        style={{ animationDuration: "24s" }}
      >
        {[false, true].map((duplicate) => (
          <div
            key={duplicate ? "duplicate" : "original"}
            aria-hidden={duplicate || undefined}
            className="flex shrink-0 gap-6 pr-6"
          >
            {SUBSIDIARIES.map((subsidiary) => (
              <ConcernCard
                key={`${subsidiary.slug}-${duplicate ? "duplicate" : "original"}`}
                subsidiary={subsidiary}
                isBn={isBn}
                duplicate={duplicate}
                carousel
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
