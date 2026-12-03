"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, ChevronRight, Newspaper } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { NewsItem } from "@/data/corporate";

interface ArticleReaderProps {
  article: NewsItem;
  related: NewsItem[];
}

export function ArticleReader({ article, related }: ArticleReaderProps) {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <>
      {/* Top Executive Header */}
      <section className="border-b-2 border-[#C59B27]/40 bg-[#0B2240] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-[#E5C158]">
              {isBn ? "হোম" : "Home"}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href="/media"
              className="transition-colors hover:text-[#E5C158]"
            >
              {isBn ? "সংবাদ ও মিডিয়া" : "News & Media"}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#E5C158]">
              {isBn ? article.categoryBn : article.category}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/55 bg-[#C59B27]/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#E5C158] uppercase">
              {isBn ? article.categoryBn : article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
              <Calendar className="h-3.5 w-3.5 text-[#E5C158]" />
              {isBn ? article.dateBn : article.date}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            {isBn ? article.titleBn : article.title}
          </h1>

          <p className="mt-3 text-xs font-semibold tracking-wider text-[#E5C158] uppercase">
            {article.subsidiary}
          </p>
        </div>
      </section>

      {/* Press Release Body */}
      <section className="bg-[#F4F7FA] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <p className="border-l-4 border-[#C59B27] pl-4 text-base font-semibold leading-relaxed text-[#0B2240] sm:text-lg text-justify">
              {isBn ? article.summaryBn : article.summary}
            </p>

            <div className="mt-7 space-y-5 text-sm leading-8 text-[#334155] sm:text-base text-justify">
              {(isBn ? article.bodyBn : article.body).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <Link
                href="/media"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B2240] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#102A43]"
              >
                <ArrowLeft className="h-4 w-4 text-[#E5C158]" />
                <span>
                  {isBn ? "সংবাদ ও মিডিয়ায় ফিরে যান" : "Back to News & Media"}
                </span>
              </Link>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Newspaper className="h-3.5 w-3.5 text-[#C59B27]" />
                <span>
                  {isBn
                    ? "এলিটবঙ্গ গ্রুপ কর্পোরেট কমিউনিকেশন"
                    : "Elitebanga Group Corporate Communications"}
                </span>
              </span>
            </div>
          </article>

          {/* Related Announcements */}
          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="font-heading text-xl font-extrabold text-[#0B2240]">
                {isBn ? "অন্যান্য সংবাদ" : "More Announcements"}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/media/${item.slug}`}
                    className="group rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#C59B27] hover:shadow-md"
                  >
                    <span className="corporate-badge-gold">
                      {isBn ? item.categoryBn : item.category}
                    </span>
                    <h3 className="mt-3 font-heading text-base font-bold text-[#0B2240] group-hover:text-[#C59B27]">
                      {isBn ? item.titleBn : item.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-500">
                      {isBn ? item.dateBn : item.date}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
