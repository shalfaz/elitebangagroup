"use client";

import { useState } from "react";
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
    ? "h-full w-full max-h-[115px] max-w-[78%] px-6"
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
      className={`group relative flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 ${cardSize}`}
    >
      <Image
        src={subsidiary.companyLogoSrc}
        alt={subsidiary.companyName}
        width={320}
        height={180}
        loading="eager"
        unoptimized
        className={`${
          carousel ? "object-contain" : "h-auto w-auto object-contain"
        } ${logoSize} ${logoPadding} ${
          carousel ? "" : (subsidiary.logoScaleClass ?? "")
        }`}
      />

      <div className="absolute inset-0 flex translate-y-full flex-col justify-between bg-[#0B2240] p-6 text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0">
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
  const [touchPaused, setTouchPaused] = useState(false);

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
      onTouchStart={() => setTouchPaused(true)}
      onTouchEnd={() => setTouchPaused(false)}
      onTouchCancel={() => setTouchPaused(false)}
      role="region"
      aria-label={isBn ? "ব্যবসাসমূহ ক্যারোসেল" : "Businesses carousel"}
      aria-roledescription="carousel"
      className="marquee-wrapper relative overflow-hidden"
    >
      <div
        className="animate-marquee flex w-max motion-reduce:animate-none"
        style={{
          animationDuration: "28s",
          animationPlayState: touchPaused ? "paused" : undefined,
        }}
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
