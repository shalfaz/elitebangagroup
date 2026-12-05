"use client";

import Image from "next/image";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Compass,
  Droplets,
  FileCheck2,
  Flame,
  HardHat,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Recycle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Umbrella,
  Users,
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

  const sustainabilityCommitments = [
    {
      title: isBn ? "পানি ও জ্বালানি সংরক্ষণ" : "Water & Energy Conservation",
      desc: isBn
        ? "উৎপাদন প্রক্রিয়ায় জ্বালানি সক্ষমতা বৃদ্ধি ও পানির অপচয় রোধে আধুনিক প্রযুক্তির ব্যবহার।"
        : "Implementing technologies to enhance energy efficiency and conserve water in production processes.",
      icon: Droplets,
    },
    {
      title: isBn ? "বর্জ্য ব্যবস্থাপনা" : "Waste Management",
      desc: isBn
        ? "সকল কার্যক্রমে বর্জ্য হ্রাস, পুনর্ব্যবহার এবং রিসাইক্লিং উদ্যোগে বিনিয়োগ।"
        : "Investing in waste reduction, reuse, and recycling initiatives across operations.",
      icon: Recycle,
    },
    {
      title: isBn
        ? "প্লাস্টিকের বিকল্প ও উদ্ভাবন"
        : "Plastic Alternatives & Innovation",
      desc: isBn
        ? "একবার ব্যবহারযোগ্য প্লাস্টিকের ওপর নির্ভরতা কমানো এবং পরিবেশবান্ধব বিকল্প উপকরণের গবেষণা।"
        : "Reducing dependence on single-use plastics and researching sustainable alternative materials.",
      icon: Sparkles,
    },
    {
      title: isBn
        ? "কর্মী ও অংশীদার সম্পৃক্ততা"
        : "Employee & Partner Engagement",
      desc: isBn
        ? "প্রশিক্ষণ, সচেতনতা এবং যৌথ অংশীদারিত্বের মাধ্যমে পরিবেশগত দায়বদ্ধতার সংস্কৃতি গড়ে তোলা।"
        : "Building a culture of environmental responsibility through training, awareness, and collaboration.",
      icon: Users,
    },
    {
      title: isBn ? "ভবিষ্যৎ রোডম্যাপ" : "Future Roadmap",
      desc: isBn
        ? "আন্তর্জাতিক মানদণ্ডের সাথে সামঞ্জস্যপূর্ণ এনভায়রনমেন্ট ম্যানেজমেন্ট সিস্টেম (EMS) প্রবর্তনের পরিকল্পনা।"
        : "Planning to introduce an Environment Management System (EMS) aligned with international standards.",
      icon: FileCheck2,
    },
  ];

  const safetyCommitments = [
    {
      title: isBn ? "ঝুঁকি প্রতিরোধ ও নিয়ন্ত্রণ" : "Risk Prevention & Control",
      desc: isBn
        ? "নিরাপদ কর্মক্ষেত্র নিশ্চিত করতে সম্ভাব্য ঝুঁকি ও বিপদ চিহ্নিতকরণ, মূল্যায়ন এবং নিয়ন্ত্রণ করা।"
        : "Identifying, assessing, and controlling potential risks and hazards to ensure a safe workplace.",
      icon: ShieldAlert,
    },
    {
      title: isBn ? "স্বাস্থ্য সুরক্ষা" : "Health Protection",
      desc: isBn
        ? "বিশুদ্ধ পানীয় জল, স্বাস্থ্যসম্মত খাবার, বিশ্রামের সুব্যবস্থা এবং উন্নত স্যানিটেশন নিশ্চিত করা।"
        : "Providing clean drinking water, hygienic food, rest facilities, and proper sanitation.",
      icon: HeartPulse,
    },
    {
      title: isBn ? "জরুরি প্রস্তুতি" : "Emergency Preparedness",
      desc: isBn
        ? "অগ্নিনিরাপত্তা, প্রাথমিক চিকিৎসা এবং জরুরি পরিস্থিতিতে করণীয় বিষয়ে পর্যায়ক্রমিক প্রশিক্ষণ ও মহড়া আয়োজন।"
        : "Organizing phased training and drills for fire safety, first aid, and emergency response.",
      icon: Flame,
    },
    {
      title: isBn ? "ব্যক্তিগত সুরক্ষা সরঞ্জাম" : "Personal Protection",
      desc: isBn
        ? "কর্মীদের উপযুক্ত ব্যক্তিগত সুরক্ষা সরঞ্জাম (PPE) সরবরাহ করা এবং এর সঠিক ব্যবহার নিশ্চিত করা।"
        : "Supplying employees with appropriate personal protective equipment (PPE) and ensuring proper usage.",
      icon: HardHat,
    },
    {
      title: isBn ? "স্বচ্ছতা ও রিপোর্টিং" : "Transparency & Reporting",
      desc: isBn
        ? "যেকোনো ঝুঁকিপূর্ণ পরিস্থিতি বা সম্ভাব্য দুর্ঘটনা দ্রুত রিপোর্ট ও সমাধানের কার্যকর ব্যবস্থা প্রতিষ্ঠা।"
        : "Establishing systems to quickly report and address any hazardous conditions or near-miss incidents.",
      icon: AlertTriangle,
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
                    <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#0284C7] bg-gradient-to-br from-[#0077B6] to-[#0284C7] px-3 py-2.5 shadow-sm sm:h-28 sm:w-36">
                      <Image
                        src="/logos/ebg_community_owh_logo.png?v=2"
                        alt="One World Hands Emblem"
                        width={140}
                        height={112}
                        unoptimized
                        className="h-auto w-auto max-h-20 max-w-full object-contain sm:max-h-22"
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
                        একটি দ্বিভাষিক কমিউনিটি সহায়তা প্ল্যাটফর্ম, যা
                        বাংলাদেশের সুবিধাবঞ্চিত জেলাগুলোর জরুরি তৃণমূল চাহিদাকে
                        স্বচ্ছ ও কাঠামোগত সহায়তার সাথে সংযুক্ত করে। সাময়িক
                        অনুদানের পরিবর্তে সরাসরি মাঠ পর্যায়ে যাচাই, স্থানীয়
                        সমন্বয়কারী এবং পরিমাপযোগ্য প্রতিবেদনের মাধ্যমে আমরা
                        নিশ্চিত করি যে প্রতিটি শিক্ষাবৃত্তি, ত্রাণ সহায়তা ও দক্ষতা
                        উন্নয়ন কর্মসূচি প্রকৃত উপকারভোগীর কাছে পৌঁছাচ্ছে।
                      </>
                    ) : (
                      <>
                        <strong>One World Hands</strong> is a bilingual
                        community support platform created by Elitebanga Group
                        to connect urgent grassroots needs with transparent,
                        structured aid across underserved districts in
                        Bangladesh. Rather than one-off charity, the initiative
                        operates through direct field verification, local
                        community coordinators, and measurable impact reporting—
                        ensuring every educational stipend, relief package, and
                        mentorship cohort reaches the families who need it most.
                      </>
                    )}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2">
                  {owhPillars.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={pillar.title}
                        className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-5 transition-colors hover:border-[#0077B6]/45"
                      >
                        <div>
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
                      </div>
                    );
                  })}
                </div>
              </article>
            </StageSection>

            {/* Stage 02 — Sustainability & Environment (Towards a Sustainable Environment) */}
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
                    ? "টেকসই পরিবেশের পথে আমাদের অঙ্গীকার"
                    : "Towards a Sustainable Environment"}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                  {isBn
                    ? "প্রকৃতির সম্পদ রক্ষা এবং ভবিষ্যৎ প্রজন্মের জন্য একটি সুস্থ ও সবুজ পরিবেশ নিশ্চিত করতে আমরা আমাদের উৎপাদন, প্যাকেজিং ও সরবরাহ প্রক্রিয়ায় পাঁচটি সুনির্দিষ্ট পরিবেশগত অঙ্গীকার বাস্তবায়ন করছি।"
                    : "Protecting natural resources and building a cleaner, greener future requires deliberate action across every stage of production, packaging, and distribution. Our environmental stewardship is anchored in five structured commitments."}
                </p>

                <div className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {sustainabilityCommitments.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-5 transition-colors hover:border-[#C59B27]"
                      >
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-3 text-xs leading-relaxed text-[#334155]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            </StageSection>

            {/* Stage 03 — Workplace Safety & Wellbeing (Safety Comes First) */}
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
                  {isBn ? "নিরাপত্তাই সর্বাগ্রে" : "Safety Comes First"}
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                  {isBn
                    ? "প্রতিটি কর্মী ও সহযোগী কারুশিল্পীর স্বাস্থ্য, নিরাপত্তা ও মর্যাদা আমাদের কাছে সর্বোচ্চ অগ্রাধিকার পায়। একটি নিরাপদ ও মানবিক কর্মক্ষেত্র গড়ে তুলতে আমরা পাঁচটি মূল নিরাপত্তা কর্মসূচি পরিচালনা করছি।"
                    : "Every team member and artisan partner deserves a safe, healthy, and dignified working environment. Across our offices, production partner sites, and distribution operations, we uphold five core workplace safety and wellbeing commitments."}
                </p>

                <div className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {safetyCommitments.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-5 transition-colors hover:border-[#C59B27]"
                      >
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-3 text-xs leading-relaxed text-[#334155]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            </StageSection>
          </div>
        </div>
      </section>
    </>
  );
}
