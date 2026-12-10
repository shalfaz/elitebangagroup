"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Cpu,
  Eye,
  Globe2,
  HardHat,
  HeartHandshake,
  Leaf,
  MapPin,
  Quote,
  Target,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { HeroSlider } from "@/components/HeroSlider";
import { NEWS_ITEMS } from "@/data/corporate";

const STAT_ICONS = [Building2, MapPin, Cpu, Globe2];

export function HomeContent() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const isBn = lang === "bn";
  const latestNews = NEWS_ITEMS.slice(0, 3);

  const csrCards = [
    {
      title: isBn ? "কমিউনিটি উন্নয়ন" : "Community",
      badge: isBn ? "সামাজিক কল্যাণ" : "Social Welfare",
      description: isBn
        ? "সুবিধাবঞ্চিত জেলাগুলোতে দ্বিভাষিক শিক্ষা সহায়তা, তরুণদের দক্ষতা উন্নয়ন এবং স্বচ্ছ মৌসুমী ত্রাণ কার্যক্রম।"
        : "Bilingual community education, youth mentorship, and seasonal humanitarian relief programs reaching underserved families across Bangladesh.",
      href: "/contribute#community",
      externalHref: "https://one-world-hands.vercel.app",
      imageSrc: "/images/hero-community.jpg",
      icon: HeartHandshake,
    },
    {
      title: isBn
        ? "টেকসই উন্নয়ন ও পরিবেশ"
        : "Sustainability & Environment",
      badge: isBn ? "দায়িত্বশীল প্রবৃদ্ধি" : "Responsible Growth",
      description: isBn
        ? "সরাসরি কৃষি উৎস থেকে উপাদান সংগ্রহ, রিসাইক্লেবল প্যাকেজিং এবং জ্বালানি-সাশ্রয়ী সরবরাহ ব্যবস্থা।"
        : "Direct-from-origin agricultural sourcing, recyclable packaging transitions, and energy-conscious logistics across every operating concern.",
      href: "/contribute#sustainability",
      imageSrc: "/images/hero-fmcg.jpg",
      icon: Leaf,
    },
    {
      title: isBn
        ? "কর্মক্ষেত্রের নিরাপত্তা ও কল্যাণ"
        : "Workplace Safety & Wellbeing",
      badge: isBn ? "মানুষই প্রথম" : "People First",
      description: isBn
        ? "সকল কার্যালয়, গুদাম এবং তাঁতশিল্পী স্টুডিওতে নিরাপদ কর্মপরিবেশ, ন্যায্য পারিশ্রমিক ও পেশাগত উন্নয়ন।"
        : "Zero-compromise occupational safety, dignified artisan workshops, fair compensation, and structured career growth for our teams.",
      href: "/contribute#safety",
      imageSrc: "/images/hero-heritage.jpg",
      icon: HardHat,
    },
  ];

  return (
    <>
      {/* 1. Full-Width Interactive Hero Banner Slider */}
      <HeroSlider />

      {/* 2. At A Glance / Key Corporate Metrics Strip */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
            {t.home.stats.map((item, idx) => {
              const Icon = STAT_ICONS[idx];
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 ${
                    idx > 0 ? "lg:pl-7" : ""
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4F7FA] text-[#0B2240] ring-1 ring-slate-200">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="text-xs font-bold tracking-wide text-[#0B2240] uppercase">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Who We Are (Corporate Overview) */}
      <section className="border-b border-slate-200 bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="corporate-badge-gold">
                {t.home.whoWeAreBadge}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                {t.home.whoWeAreTitle}
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-7 text-[#334155] sm:text-base text-justify">
                <p>{t.home.whoWeAreP1}</p>
                <p>{t.home.whoWeAreP2}</p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/about"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B2240] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#102A43] sm:w-auto"
                >
                  <span>{t.home.discoverHeritage}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611] sm:w-auto"
                >
                  <span>{t.home.corporateInquiries}</span>
                </Link>
              </div>
            </div>

            <div className="space-y-5">
              <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:h-64">
                <Image
                  src="/images/hero-heritage.jpg"
                  alt="Elitebanga Group Corporate Excellence"
                  fill
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[11px] font-bold tracking-widest text-[#E5C158] uppercase">
                      {isBn ? "প্রধান কার্যালয়" : "Corporate Headquarters"}
                    </p>
                    <p className="font-heading text-base font-bold text-white">
                      {isBn ? "ঢাকা, বাংলাদেশ" : "Dhaka, Bangladesh"}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-xs">
                    {isBn ? "প্রতিষ্ঠিত ২০২৪" : "Est. 2024"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#0B2240]">
                        {t.home.visionTitle}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#334155] text-justify">
                      {t.home.visionText}
                    </p>
                  </div>
                </div>

                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                        <Target className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-base font-bold text-[#0B2240]">
                        {t.home.missionTitle}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#334155] text-justify">
                      {t.home.missionText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Message from the Chairman */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:gap-12 sm:p-8 lg:grid-cols-[minmax(260px,0.8fr)_1.2fr] lg:p-10">
            <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-[#C59B27]/50 bg-[#0B2240] p-1 shadow-lg">
              <div className="relative h-[25rem] overflow-hidden rounded-xl sm:h-[30rem]">
                <Image
                  src="/images/ebg_chairman_photo.JPG"
                  alt={t.home.chairmanMessage.photoAlt}
                  fill
                  unoptimized
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 360px, 90vw"
                />
              </div>
              <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-[#0B2240]/85 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
                {t.home.chairmanMessage.photoCaption}
              </span>
            </div>

            <div>
              <span className="corporate-badge-gold">
                {t.home.chairmanMessage.badge}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                {t.home.chairmanMessage.title}
              </h2>

              <div className="mt-6 flex gap-3 rounded-2xl border border-[#C59B27]/20 bg-[#F4F7FA]/75 p-5 sm:p-6">
                <Quote
                  className="mt-0.5 h-7 w-7 shrink-0 fill-[#C59B27]/15 text-[#B28B2C]"
                  aria-hidden="true"
                />
                <blockquote className="font-heading text-lg font-semibold leading-relaxed text-[#0B2240] sm:text-xl">
                  {t.home.chairmanMessage.quote}
                </blockquote>
              </div>

              <div className="mt-5 space-y-3 text-sm leading-7 text-[#334155] sm:text-base">
                <p>{t.home.chairmanMessage.paragraph1}</p>
                <p>{t.home.chairmanMessage.paragraph2}</p>
              </div>

              <div className="mt-7 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-heading text-base font-bold text-[#0B2240]">
                    {t.home.chairmanMessage.name}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600">
                    {t.home.chairmanMessage.role}
                  </p>
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0B2240] transition-colors hover:text-[#9A7611]"
                >
                  <span>{t.home.chairmanMessage.readStory}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. What We Contribute */}
      <section className="border-b border-slate-200 bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="corporate-badge-gold">
                {t.home.contributeBadge}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                {t.home.contributeTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.home.contributeSubtitle}
              </p>
            </div>
            <Link
              href="/contribute"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611]"
            >
              <span>{t.home.viewCsrReport}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-3">
            {csrCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.href}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-[#0B2240]">
                    <Image
                      src={card.imageSrc}
                      alt={card.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/75 via-[#0B2240]/20 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wider text-[#0B2240] uppercase shadow-xs">
                      <Icon className="h-3.5 w-3.5 text-[#C59B27]" />
                      {card.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#0B2240]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2240] transition-colors hover:text-[#C59B27]"
                      >
                        <span>{t.home.readMore}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {card.externalHref && (
                        <a
                          href={card.externalHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A7611] hover:underline"
                        >
                          <span>{isBn ? "পোর্টাল" : "Portal"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. News & Updates Preview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="corporate-badge-gold">{t.home.newsBadge}</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                {t.home.newsTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.home.newsSubtitle}
              </p>
            </div>
            <Link
              href="/media"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611]"
            >
              <span>{t.home.allNews}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div
            className="marquee-wrapper relative overflow-hidden"
            role="region"
            aria-label={
              isBn ? "সর্বশেষ কর্পোরেট ঘোষণা" : "Latest Corporate Announcements"
            }
            aria-roledescription={isBn ? "স্লাইডশো" : "carousel"}
          >
            <div
              className="animate-marquee flex w-max items-stretch motion-reduce:animate-none hover:[animation-play-state:paused]"
              style={{ animationDuration: "34s" }}
            >
              {[false, true].map((duplicate) => (
                <div
                  key={duplicate ? "duplicate" : "original"}
                  aria-hidden={duplicate || undefined}
                  className="flex shrink-0 items-stretch gap-6 py-1 pl-4 pr-2 sm:pl-6"
                >
                  {latestNews.map((news) => (
                    <Link
                      key={`${news.id}-${duplicate ? "duplicate" : "original"}`}
                      href={`/media/${news.slug}`}
                      tabIndex={duplicate ? -1 : undefined}
                      className="group flex h-[390px] w-[310px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#C59B27] sm:h-[360px] sm:w-[360px]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="corporate-badge">
                            {isBn ? news.categoryBn : news.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                            <Calendar
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            {isBn ? news.dateBn : news.date}
                          </span>
                        </div>
                        <p className="mt-4 text-[11px] font-semibold tracking-wider text-[#9A7611] uppercase">
                          {news.subsidiary}
                        </p>
                        <h3 className="mt-1 font-heading text-base font-bold leading-snug text-[#0B2240] transition-colors group-hover:text-[#C59B27]">
                          {isBn ? news.titleBn : news.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                          {isBn ? news.summaryBn : news.summary}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2240] transition-colors group-hover:text-[#C59B27]">
                          <span>{t.home.readMore}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
