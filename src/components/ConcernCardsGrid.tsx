"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SUBSIDIARIES } from "@/data/corporate";

const SUB_NAMES_BN: Record<
  string,
  { company: string; brand: string; category: string }
> = {
  "food-and-beverage": {
    company: "এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেড",
    brand: "জমিদার (Jomidar)",
    category: "খাদ্য ও পানীয়",
  },
  fashions: {
    company: "এলিটবঙ্গ ফ্যাশনস লিমিটেড",
    brand: "শিল্পালয় (Shilpalay)",
    category: "ফ্যাশন ও পোশাক",
  },
  "global-trade": {
    company: "এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেড",
    brand: "Looklify",
    category: "গ্লোবাল ট্রেড",
  },
};

export function ConcernCardsGrid() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-7">
      {SUBSIDIARIES.map((sub) => {
        const bnInfo = SUB_NAMES_BN[sub.slug];
        const companyLabel = isBn && bnInfo ? bnInfo.company : sub.companyName;
        const brandLabel = isBn && bnInfo ? bnInfo.brand : sub.brand.name;
        const categoryLabel =
          isBn && bnInfo ? bnInfo.category : sub.categoryBadge;

        return (
          <Link
            key={sub.slug}
            href={`/businesses/${sub.slug}`}
            aria-label={`Explore ${sub.companyName} — Flagship Brand: ${sub.brand.name}`}
            className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-[#C59B27] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] focus-visible:ring-offset-2 md:h-60 md:items-center md:justify-center"
          >
            {/* Default State: Centered Subsidiary Logo */}
            <div className="flex min-h-[168px] w-full items-center justify-center overflow-hidden px-4 py-5 transition-transform duration-500 ease-out sm:min-h-[200px] sm:px-6 sm:py-6 md:h-full md:group-hover:scale-105">
              <Image
                src={sub.companyLogoSrc}
                alt={sub.companyName}
                width={320}
                height={180}
                unoptimized
                className={`h-auto w-auto max-h-32 max-w-full object-contain sm:max-h-36 md:max-h-40 ${
                  sub.logoScaleClass ?? ""
                }`}
              />
            </div>

            {/* Mobile & Touch Indicator Bar */}
            <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-[#F4F7FA] px-4 py-3 md:hidden">
              <div className="min-w-0">
                <p className="truncate font-heading text-xs font-bold text-[#0B2240]">
                  {companyLabel}
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  {isBn ? "ব্র্যান্ড: " : "Brand: "}
                  {brandLabel}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#9A7611]">
                <span>{isBn ? "প্রোফাইল দেখুন" : "View Profile"}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>

            {/* Desktop Hover State: Directional Glass Blur Navy Overlay */}
            <div className="absolute inset-0 hidden translate-y-full flex-col justify-between bg-[#0B2240]/88 p-6 text-white opacity-0 backdrop-blur-md transition-all duration-300 ease-out md:flex md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
              <div>
                <span className="inline-block rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#E5C158] uppercase">
                  {categoryLabel}
                </span>
                <h3 className="mt-3 font-heading text-lg font-extrabold leading-snug text-white">
                  {companyLabel}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-slate-200">
                  {isBn ? "ফ্ল্যাগশিপ ব্র্যান্ড: " : "Flagship Brand: "}
                  <span className="font-bold text-[#E5C158]">{brandLabel}</span>
                </p>
              </div>

              <div className="flex items-center gap-1.5 border-t border-white/15 pt-3 text-xs font-bold tracking-wide text-[#D4AF37] uppercase">
                <span>{isBn ? "বিস্তারিত দেখুন" : "View More"}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
