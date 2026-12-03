"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  HardHat,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Umbrella,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PageHeader } from "@/components/PageHeader";
import {
  ScrollSpySidebar,
  type ScrollSpyItem,
} from "@/components/ScrollSpySidebar";
import { StageSection } from "@/components/StageSection";

export function ContributeContent() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const navItems: ScrollSpyItem[] = [
    {
      id: "community",
      number: isBn ? "০১" : "01",
      label: isBn ? "কমিউনিটি" : "Community",
    },
    {
      id: "sustainability",
      number: isBn ? "০২" : "02",
      label: isBn ? "টেকসই উন্নয়ন ও পরিবেশ" : "Sustainability & Environment",
    },
    {
      id: "safety",
      number: isBn ? "০৩" : "03",
      label: isBn
        ? "কর্মক্ষেত্রের নিরাপত্তা ও কল্যাণ"
        : "Workplace Safety & Wellbeing",
    },
  ];

  const owhPillars = [
    {
      title: isBn
        ? "কমিউনিটি শিক্ষা ও সাক্ষরতা"
        : "Community Education & Literacy",
      description: isBn
        ? "গ্রামীণ ও মফস্বল জেলার প্রথম প্রজন্মের শিক্ষার্থীদের জন্য শিক্ষা উপকরণ, বৃত্তি এবং ডিজিটাল দক্ষতা কর্মশালা।"
        : "School supplies, stipends, and youth digital literacy workshops empowering first-generation learners across rural and semi-urban districts.",
      icon: BookOpen,
    },
    {
      title: isBn ? "মৌসুমী ও দুর্যোগ ত্রাণ" : "Seasonal & Disaster Relief",
      description: isBn
        ? "স্বচ্ছতার সাথে শীতবস্ত্র বিতরণ, রমজানের খাদ্য সহায়তা এবং বন্যা ও প্রাকৃতিক দুর্যোগে দ্রুত জরুরি সহায়তা।"
        : "Transparent winter clothing drives, Ramadan food packages, and rapid emergency flood response for vulnerable households.",
      icon: Umbrella,
    },
    {
      title: isBn
        ? "তরুণ মেন্টরশিপ ও দক্ষতা উন্নয়ন"
        : "Youth Mentorship & Skill Building",
      description: isBn
        ? "তরুণদের কর্মসংস্থান ও মর্যাদাপূর্ণ জীবিকার জন্য ক্যারিয়ার দিকনির্দেশনা এবং কারিগরি দক্ষতা উন্নয়ন।"
        : "Structured career guidance, employability mentoring, and vocational skill development preparing young adults for dignified livelihoods.",
      icon: Compass,
    },
    {
      title: isBn ? "স্বচ্ছ কেস যাচাইকরণ" : "Transparent Case Verification",
      description: isBn
        ? "প্রতিটি মানবিক প্রকল্পে সরাসরি মাঠ পর্যায়ে যাচাই, স্থানীয় সমন্বয় এবং জবাবদিহিমূলক সহায়তা ট্র্যাকিং।"
        : "Direct field verification, community liaison reviews, and accountable distribution tracking across every humanitarian project.",
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      <PageHeader
        badge="What We Contribute"
        badgeBn="আমাদের অবদান"
        breadcrumb="CSR & Impact"
        breadcrumbBn="সিএসআর ও সামাজিক প্রভাব"
        title="Community, Sustainability & Workplace Stewardship"
        titleBn="কমিউনিটি, পরিবেশ সুরক্ষা ও কর্মক্ষেত্রের কল্যাণ"
        description="At Elitebanga Group, enterprise growth is inseparable from lasting social impact. Our contributions are anchored in three dedicated pillars across Bangladesh."
        descriptionBn="এলিটবঙ্গ গ্রুপে ব্যবসায়িক অগ্রযাত্রা দীর্ঘস্থায়ী সামাজিক কল্যাণের সাথে ওতপ্রোতভাবে জড়িত। বাংলাদেশজুড়ে আমাদের সামাজিক অবদান তিনটি সুনির্দিষ্ট স্তম্ভের ওপর প্রতিষ্ঠিত।"
        backgroundImage="/images/hero-community.jpg"
      />

      <section className="bg-[#F4F7FA] py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <ScrollSpySidebar
            title={isBn ? "আমাদের অবদান" : "What We Contribute"}
            items={navItems}
          />

          <div className="lg:col-span-9">
            {/* Stage 01 — Community (Featuring One World Hands) */}
            <StageSection id="community" defaultVisible>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-center">
                  <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                    <div className="flex h-20 w-28 shrink-0 items-center justify-center rounded-xl border border-[#0284C7] bg-gradient-to-br from-[#0077B6] to-[#0284C7] p-3 shadow-sm">
                      <Image
                        src="/logos/ebg_community_owh_logo.png?v=2"
                        alt="One World Hands Emblem"
                        width={110}
                        height={64}
                        unoptimized
                        className="h-14 w-auto object-contain"
                      />
                    </div>

                    <div>
                      <span className="corporate-badge-gold">
                        {isBn ? "০১ · কমিউনিটি" : "01 · Community"}
                      </span>
                      <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                        One World Hands
                      </h2>
                      <p className="mt-1 text-xs font-semibold tracking-wide text-[#0077B6] sm:text-sm">
                        {isBn
                          ? "এলিটবঙ্গ গ্রুপের ফ্ল্যাগশিপ মানবিক ও সমাজকল্যাণ উদ্যোগ"
                          : "The Flagship Humanitarian & Social Welfare Initiative of Elitebanga Group"}
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://one-world-hands.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0077B6] px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#0284C7] md:w-auto"
                  >
                    <span>
                      {isBn
                        ? "One World Hands দেখুন"
                        : "Visit One World Hands"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-7">
                  <div className="flex items-center gap-2">
                    <HeartHandshake
                      className="h-4 w-4 text-[#C59B27]"
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-sm font-bold tracking-wider text-[#0B2240] uppercase">
                      {isBn
                        ? "এটি কী এবং কীভাবে প্রভাব সৃষ্টি করে"
                        : "What It Is & How It Creates Impact"}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                    {isBn ? (
                      <>
                        <strong>One World Hands</strong> হলো এলিটবঙ্গ গ্রুপের
                        একটি দ্বিভাষিক (ইংরেজি ও বাংলা) কমিউনিটি সহায়তা
                        প্ল্যাটফর্ম, যা বাংলাদেশের সুবিধাবঞ্চিত জেলাগুলোর জরুরি
                        তৃণমূল চাহিদাকে স্বচ্ছ ও কাঠামোগত সহায়তার সাথে সংযুক্ত
                        করে। সাময়িক অনুদানের পরিবর্তে সরাসরি মাঠ পর্যায়ে যাচাই,
                        স্থানীয় সমন্বয়কারী এবং পরিমাপযোগ্য প্রতিবেদনের মাধ্যমে
                        আমরা নিশ্চিত করি যে প্রতিটি শিক্ষাবৃত্তি, ত্রাণ সহায়তা ও
                        দক্ষতা উন্নয়ন কর্মসূচি প্রকৃত উপকারভোগীর কাছে পৌঁছাচ্ছে।
                      </>
                    ) : (
                      <>
                        <strong>One World Hands</strong> is a bilingual (English
                        &amp; Bangla) community support platform created by
                        Elitebanga Group to connect urgent grassroots needs with
                        transparent, structured aid across underserved districts
                        in Bangladesh. Rather than one-off charity, One World
                        Hands operates through direct field verification, local
                        community coordinators, and measurable impact reporting—
                        ensuring every educational stipend, relief package, and
                        mentorship cohort reaches the families who need it most.
                      </>
                    )}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {owhPillars.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={pillar.title}
                        className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5 transition-colors hover:border-[#0077B6]/45"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <h4 className="font-heading text-sm font-bold text-[#0B2240] sm:text-base">
                            {pillar.title}
                          </h4>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-[#334155] sm:text-sm text-justify">
                          {pillar.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </article>
            </StageSection>

            {/* Stage 02 — Sustainability & Environment */}
            <StageSection id="sustainability">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="corporate-badge-gold">
                    {isBn
                      ? "০২ · টেকসই উন্নয়ন ও পরিবেশ"
                      : "02 · Sustainability & Environment"}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                    <Leaf className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "দায়িত্বশীল সোর্সিং ও পরিবেশ সুরক্ষা"
                    : "Responsible Sourcing & Environmental Stewardship"}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                  {isBn
                    ? "আমরা এলিটবঙ্গ গ্রুপের প্রতিটি অঙ্গপ্রতিষ্ঠানে পরিবেশগত প্রভাব ন্যূনতম রাখতে সচেষ্ট—জমিদারের জন্য স্বচ্ছ কৃষি কাঁচামাল সংগ্রহ, শিল্পালয়ের জন্য প্রাকৃতিক তন্তু ব্যবহার, একবার ব্যবহারযোগ্য প্লাস্টিক হ্রাস এবং জ্বালানি-সাশ্রয়ী গুদাম ও সরবরাহ ব্যবস্থা পরিচালনা করছি।"
                    : "We actively minimize our operational footprint across every Elitebanga Group subsidiary—prioritizing traceable agricultural procurement for Jomidar, responsible natural-fiber sourcing for Shilpalay, progressive reduction of single-use plastics, and energy-conscious warehouse and logistics operations."}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {[
                    {
                      title: isBn
                        ? "স্বচ্ছ কাঁচামাল সংগ্রহ"
                        : "Traceable Procurement",
                      desc: isBn
                        ? "সরাসরি উৎপাদক পর্যায় থেকে কৃষি ও বস্ত্র উপাদান সংগ্রহ এবং কৃষকের ন্যায্য মূল্য নিশ্চিতকরণ।"
                        : "Direct-from-origin agricultural and textile sourcing supporting responsible growers and fair farm-gate pricing.",
                    },
                    {
                      title: isBn
                        ? "পরিবেশবান্ধব প্যাকেজিং"
                        : "Smarter Packaging",
                      desc: isBn
                        ? "রিসাইক্লেবল, খাদ্য-নিরাপদ এবং কম বর্জ্য সৃষ্টিকারী প্যাকেজিং ব্যবস্থায় রূপান্তর।"
                        : "Transitioning toward recyclable, food-safe, and minimal-waste packaging formats across retail SKUs.",
                    },
                    {
                      title: isBn
                        ? "দক্ষ লজিস্টিকস"
                        : "Efficient Logistics",
                      desc: isBn
                        ? "সমন্বিত আঞ্চলিক পরিবহন ও জ্বালানি-সাশ্রয়ী সংরক্ষণ ব্যবস্থার মাধ্যমে কার্বন নিঃসরণ হ্রাস।"
                        : "Consolidated regional distribution routes and energy-conscious storage operations reducing emissions.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5"
                    >
                      <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#334155] text-justify">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </StageSection>

            {/* Stage 03 — Workplace Safety & Wellbeing */}
            <StageSection id="safety">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="corporate-badge-gold">
                    {isBn
                      ? "০৩ · কর্মক্ষেত্রের নিরাপত্তা ও কল্যাণ"
                      : "03 · Workplace Safety & Wellbeing"}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                    <HardHat className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>

                <h2 className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "মর্যাদাপূর্ণ কর্মপরিবেশ, নিরাপত্তা ও মানবকল্যাণ"
                    : "Dignified Workplaces, Safety & People First"}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                  {isBn
                    ? "প্রতিটি কর্মী ও সহযোগী তাঁতশিল্পীর নিরাপদ, স্বাস্থ্যসম্মত এবং মর্যাদাপূর্ণ কর্মপরিবেশ পাওয়ার অধিকার রয়েছে। আমাদের কার্যালয়, বিতরণ কেন্দ্র ও তাঁত স্টুডিওগুলোতে কঠোর পেশাগত স্বাস্থ্য ও নিরাপত্তা মানদণ্ড অনুসরণ করা হয়।"
                    : "Every employee and partner artisan deserves a safe, compliant, and dignified workplace. Elitebanga Group enforces strict occupational health standards across corporate offices, distribution centers, and partner weaving studios—paired with fair compensation, continuous training, and employee wellbeing support."}
                </p>

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {[
                    {
                      title: isBn
                        ? "পেশাগত নিরাপত্তা"
                        : "Occupational Safety",
                      desc: isBn
                        ? "সকল কার্যক্রমে আপসহীন নিরাপত্তা মানদণ্ড ও নিয়মিত কমপ্লায়েন্স পরিদর্শন।"
                        : "Zero-compromise safety standards and regular compliance inspections across all operational sites.",
                    },
                    {
                      title: isBn ? "কারুশিল্পীর মর্যাদা" : "Artisan Dignity",
                      desc: isBn
                        ? "তাঁতশিল্পীদের ন্যায্য পারিশ্রমিক, নিরাপদ কর্মশালা এবং দীর্ঘমেয়াদী সম্মানজনক অংশীদারিত্ব।"
                        : "Fair compensation, safe weaving studios, and respectful long-term partnerships with master craftsmen.",
                    },
                    {
                      title: isBn
                        ? "পেশাগত ও স্বাস্থ্য সহায়তা"
                        : "Career & Health Support",
                      desc: isBn
                        ? "কাঠামোগত ক্যারিয়ার উন্নয়ন, অন্তর্ভুক্তিমূলক নীতিমালা এবং কর্মীদের স্বাস্থ্য সুরক্ষা উদ্যোগ।"
                        : "Structured professional development, inclusive policies, and employee health & wellness initiatives.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5"
                    >
                      <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#334155] text-justify">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </StageSection>
          </div>
        </div>
      </section>
    </>
  );
}
