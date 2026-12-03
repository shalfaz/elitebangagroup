"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, FileDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PageHeaderProps {
  badge: string;
  badgeBn?: string;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  breadcrumb: string;
  breadcrumbBn?: string;
  backgroundImage?: string;
  showProfileButton?: boolean;
}

export function PageHeader({
  badge,
  badgeBn,
  title,
  titleBn,
  description,
  descriptionBn,
  breadcrumb,
  breadcrumbBn,
  backgroundImage = "/images/hero-heritage.jpg",
  showProfileButton = false,
}: PageHeaderProps) {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const activeBadge = isBn && badgeBn ? badgeBn : badge;
  const activeTitle = isBn && titleBn ? titleBn : title;
  const activeDesc = isBn && descriptionBn ? descriptionBn : description;
  const activeBreadcrumb = isBn && breadcrumbBn ? breadcrumbBn : breadcrumb;

  return (
    <section className="relative overflow-hidden border-b-2 border-[#C59B27]/40 bg-[#0B2240] pb-14 pt-12 text-white md:pb-20 md:pt-16">
      <Image
        src={backgroundImage}
        alt={`${breadcrumb} — Elitebanga Group`}
        fill
        priority
        unoptimized
        className="object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B2240]/92 via-[#0B2240]/75 to-[#0B2240]/50"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/50 via-transparent to-[#0B2240]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-200"
        >
          <Link href="/" className="transition-colors hover:text-[#E5C158]">
            {isBn ? "হোম" : "Home"}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#E5C158]">
            {activeBreadcrumb}
          </span>
        </nav>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/55 bg-[#0B2240]/60 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#E5C158] uppercase backdrop-blur-xs">
          {activeBadge}
        </span>

        <h1
          className={`mt-4 max-w-4xl font-heading font-extrabold tracking-tight text-white drop-shadow-xs ${
            isBn
              ? "text-2xl leading-[1.4] sm:text-4xl lg:text-[2.75rem]"
              : "text-3xl leading-[1.15] sm:text-4xl lg:text-5xl"
          }`}
        >
          {activeTitle}
        </h1>

        <p
          className={`mt-4 max-w-3xl text-slate-100 text-justify ${
            isBn
              ? "text-sm leading-[1.75] sm:text-base"
              : "text-base leading-relaxed sm:text-lg"
          }`}
        >
          {activeDesc}
        </p>

        {showProfileButton && (
          <div className="mt-6">
            <Link
              href="/corporate-profile"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#C59B27]/60 bg-[#C59B27]/15 px-4 text-xs font-bold tracking-wide text-[#E5C158] backdrop-blur-xs transition-colors hover:bg-[#C59B27] hover:text-[#0B2240]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>
                {isBn ? "কর্পোরেট প্রোফাইল (PDF)" : "Corporate Profile (PDF)"}
              </span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
