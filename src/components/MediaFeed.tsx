"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Newspaper } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { NEWS_ITEMS, type NewsCategory } from "@/data/corporate";

const CATEGORIES: Array<"All" | NewsCategory> = [
  "All",
  "Brand Launch",
  "CSR & Community",
  "Corporate",
];

const CATEGORY_LABELS_BN: Record<"All" | NewsCategory, string> = {
  All: "সকল",
  "Brand Launch": "ব্র্যান্ড লঞ্চ",
  "CSR & Community": "সিএসআর ও কমিউনিটি",
  Corporate: "কর্পোরেট",
};

export function MediaFeed() {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<"All" | NewsCategory>(
    "All"
  );

  const filteredItems =
    activeCategory === "All"
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="bg-[#F4F7FA] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "bg-[#0B2240] text-white shadow-xs"
                    : "border border-slate-200 bg-white text-[#0B2240] hover:border-[#C59B27] hover:text-[#9A7611]"
                }`}
              >
                {lang === "bn" ? CATEGORY_LABELS_BN[cat] : cat}
              </button>
            );
          })}
        </div>

        {/* Symmetrical 2-Column Clickable Press Releases Grid */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {filteredItems.map((news) => (
            <Link
              key={news.id}
              href={`/media/${news.slug}`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="corporate-badge-gold">
                    {lang === "bn" ? news.categoryBn : news.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {lang === "bn" ? news.dateBn : news.date}
                  </span>
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {news.subsidiary}
                </p>
                <h2 className="mt-1 font-heading text-lg font-bold leading-snug text-[#0B2240] transition-colors group-hover:text-[#C59B27] sm:text-xl">
                  {lang === "bn" ? news.titleBn : news.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#334155] text-justify">
                  {lang === "bn" ? news.summaryBn : news.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7611]">
                  <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === "bn" ? "প্রেস বিজ্ঞপ্তি" : "Press Release"}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2240] transition-colors group-hover:text-[#C59B27]">
                  <span>{lang === "bn" ? "বিস্তারিত পড়ুন" : "Read Article"}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Press Inquiries Callout */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="corporate-badge">
                {lang === "bn" ? "মিডিয়া যোগাযোগ" : "Media Relations"}
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#0B2240]">
                {lang === "bn"
                  ? "প্রেস কিট ও মিডিয়া অনুসন্ধান"
                  : "Press Kit & Media Inquiries"}
              </h3>
              <p className="mt-1.5 max-w-xl text-sm text-[#334155]">
                {lang === "bn"
                  ? "সাংবাদিক ও বিশ্লেষকরা অফিসিয়াল বিবৃতি ও ব্র্যান্ড অ্যাসেটের জন্য আমাদের কর্পোরেট কমিউনিকেশন ডেস্কে যোগাযোগ করতে পারেন।"
                  : "Journalists, analysts, and event organizers may contact our Corporate Communications Desk for official statements and brand assets."}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0B2240] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#102A43] sm:w-auto"
            >
              <span>
                {lang === "bn" ? "মিডিয়া ডেস্কে যোগাযোগ" : "Contact Media Desk"}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
