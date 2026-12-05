import type { Language } from "@/context/LanguageContext";

export const TRANSLATIONS = {
  en: {
    brand: {
      name: "Elitebanga Group",
      tagline: "Rooted in Heritage, Built for Generations",
    },
    nav: {
      home: "Home",
      about: "About Us",
      businesses: "Our Businesses",
      contribute: "What We Contribute",
      media: "News & Media",
      careers: "Careers",
      contact: "Contact",
      aboutSub: {
        whoWeAre: "Who We Are",
        vision: "Vision, Mission & Values",
        coreFocus: "Our Core Focus",
        leadership: "Leadership & Management",
        milestones: "Corporate Milestones",
      },
      contributeSub: {
        community: "Community",
        sustainability: "Sustainability & Environment",
        safety: "Workplace Safety & Wellbeing",
      },
    },
    heroSlides: [
      {
        id: "heritage",
        badge: "Group Heritage & Scale",
        headline:
          "Building Tomorrow's Enterprises, Rooted in Bangladeshi Heritage",
        subtitle:
          "Founded in Dhaka in 2024, Elitebanga Group unites high-trust operating enterprises across Food & Beverage, Artisanal Fashion, Global Trade, and Social Welfare.",
        primaryLabel: "Explore Our Businesses",
        secondaryLabel: "About Elitebanga Group",
      },
      {
        id: "fmcg",
        badge: "Food & Beverage Excellence",
        headline: "Pure Quality for Every Household",
        subtitle:
          "Delivering authentic Bangladeshi culinary staples, pure spices, and household food essentials crafted with strict quality assurance for nationwide distribution.",
        primaryLabel: "Explore Food & Beverage",
        secondaryLabel: "Distribution Inquiries",
      },
      {
        id: "fashion-trade",
        badge: "Artisanal Fashion & Global Trade",
        headline: "Taking Local Craftsmanship to Global Markets",
        subtitle:
          "Celebrating timeless Bangladeshi handloom artistry alongside modern cross-border commerce and international sourcing networks.",
        primaryLabel: "Explore Our Ventures",
        secondaryLabel: "Partner With Us",
      },
      {
        id: "community",
        badge: "Social Impact & Sustainability",
        headline: "Empowering Communities Across Bangladesh",
        subtitle:
          "Advancing community education, seasonal relief, environmental stewardship, and safe, dignified workplaces across every community we touch.",
        primaryLabel: "Explore Our Impact",
        secondaryLabel: "Community Programs",
      },
    ],
    home: {
      stats: [
        { value: "3", label: "Core Subsidiaries", sub: "Food, Fashion & Global Trade" },
        { value: "64", label: "Districts Reach", sub: "Nationwide Network" },
        { value: "100%", label: "Quality Governed", sub: "ISO-Aligned Operations" },
        { value: "Global", label: "Trade Network", sub: "Cross-Border Commerce" },
      ],
      whoWeAreBadge: "Who We Are",
      whoWeAreTitle: "Rooted in Heritage, Built for Generations",
      whoWeAreP1:
        "Founded in Dhaka in 2024, Elitebanga Group brings together authentic Bangladeshi craftsmanship, everyday consumer essentials, and modern global commerce under one trusted umbrella. Across Food & Beverage, Artisanal Fashion, and Global Trade, our operating enterprises are built to enrich lives and deliver enduring quality across the nation.",
      whoWeAreP2:
        "Guided by integrity, thoughtful innovation, and a deep commitment to our communities, we pair disciplined business practices with meaningful social responsibility—creating lasting value for every household, partner, and generation we serve.",
      discoverHeritage: "Discover Our Heritage",
      corporateInquiries: "Corporate Inquiries",
      visionTitle: "Our Vision",
      visionText:
        "Our vision is to create lasting value and a positive impact in society by improving quality of life and ensuring people’s well-being — and to be Bangladesh’s most admired and progressive global conglomerate.",
      missionTitle: "Our Mission",
      missionText:
        "Our mission is to uphold the heritage of our nation by achieving operational excellence in developing and delivering high-quality, innovative, and affordable products and services for the greater welfare of society.",
      concernsBadge: "Our Brands & Concerns",
      concernsTitle: "Diversified Enterprises Serving Millions",
      concernsSubtitle:
        "Explore the operating subsidiaries and flagship brands powering Elitebanga Group across Food & Beverage, Artisanal Fashion, and Global Trade.",
      viewAllConcerns: "View All Concerns",
      contributeBadge: "What We Contribute",
      contributeTitle: "Committed to People, Community & Planet",
      contributeSubtitle:
        "Sustainable enterprise growth begins with empowering local communities, safeguarding our environment, and maintaining dignified workplaces.",
      viewCsrReport: "View CSR & ESG Report",
      newsBadge: "News & Media",
      newsTitle: "Latest Corporate Announcements",
      allNews: "All News & Media",
      readMore: "Read More",
      marqueeBadge: "Portfolio & Impact",
      marqueeTitle: "Our Brands & Initiatives",
    },
    footer: {
      summary:
        "A diversified Bangladeshi business conglomerate uniting local heritage with quality food & beverage, artisanal fashion, cross-border commerce, and community stewardship.",
      corporateTitle: "Corporate",
      concernsTitle: "Our Concerns",
      impactTitle: "Impact & Inquiries",
      profileBtn: "Corporate Profile",
      inquiriesLink: "B2B & Corporate Inquiries →",
      copyright: "© 2026 Elitebanga Group. All rights reserved.",
      location: "Dhaka, Bangladesh",
    },
    common: {
      home: "Home",
      viewMore: "View More",
      viewProfile: "View Profile",
      backToNews: "Back to News & Media",
      applyNow: "Apply Now",
      corporateProfile: "Corporate Profile",
    },
  },
  bn: {
    brand: {
      name: "এলিটবঙ্গ গ্রুপ",
      tagline: "ঐতিহ্যের শিকড়ে গাঁথা, আগামীর পথে অবিচল",
    },
    nav: {
      home: "হোম",
      about: "আমাদের সম্পর্কে",
      businesses: "আমাদের প্রতিষ্ঠান",
      contribute: "আমাদের অবদান",
      media: "সংবাদ ও মিডিয়া",
      careers: "ক্যারিয়ার",
      contact: "যোগাযোগ",
      aboutSub: {
        whoWeAre: "আমরা কারা",
        vision: "ভিশন, মিশন ও মূল্যবোধ",
        coreFocus: "আমাদের মূল লক্ষ্য",
        leadership: "নেতৃত্ব ও ব্যবস্থাপনা",
        milestones: "কর্পোরেট মাইলফলক",
      },
      contributeSub: {
        community: "কমিউনিটি",
        sustainability: "টেকসই উন্নয়ন ও পরিবেশ",
        safety: "কর্মক্ষেত্রের নিরাপত্তা ও কল্যাণ",
      },
    },
    heroSlides: [
      {
        id: "heritage",
        badge: "গ্রুপ ঐতিহ্য ও পরিধি",
        headline: "ঐতিহ্যের শিকড়ে আগামী দিনের শিল্প-প্রতিষ্ঠান নির্মাণ",
        subtitle:
          "২০২৪ সালে ঢাকায় প্রতিষ্ঠিত এলিটবঙ্গ গ্রুপ ফুড অ্যান্ড বেভারেজ, দেশীয় কারুশিল্প ও ফ্যাশন, বৈশ্বিক বাণিজ্য এবং সমাজকল্যাণমূলক উদ্যোগকে এক আস্থার বন্ধনে যুক্ত করেছে।",
        primaryLabel: "আমাদের প্রতিষ্ঠানসমূহ",
        secondaryLabel: "এলিটবঙ্গ গ্রুপ সম্পর্কে",
      },
      {
        id: "fmcg",
        badge: "খাদ্য ও পানীয় উৎকর্ষতা",
        headline: "প্রতিটি পরিবারের জন্য বিশুদ্ধ ও মানসম্মত পণ্য",
        subtitle:
          "কঠোর মান নিয়ন্ত্রণের মাধ্যমে দেশজুড়ে খাঁটি মসলা, নিত্যপ্রয়োজনীয় খাদ্যপণ্য এবং স্বাস্থ্যসম্মত পানীয় পৌঁছে দিতে আমরা প্রতিশ্রুতিবদ্ধ।",
        primaryLabel: "খাদ্য ও পানীয় বিভাগ",
        secondaryLabel: "ডিস্ট্রিবিউশন যোগাযোগ",
      },
      {
        id: "fashion-trade",
        badge: "ঐতিহ্যবাহী ফ্যাশন ও বিশ্ববাণিজ্য",
        headline: "দেশীয় কারুশিল্প ও বাণিজ্যকে বিশ্বদরবারে পৌঁছে দেওয়া",
        subtitle:
          "বাংলার চিরায়ত তাঁত ও কারুশিল্পকে সম্মান জানানোর পাশাপাশি আধুনিক ক্রস-বর্ডার বাণিজ্য ও আন্তর্জাতিক সোর্সিং নেটওয়ার্ক সম্প্রসারণ করছি।",
        primaryLabel: "আমাদের উদ্যোগসমূহ দেখুন",
        secondaryLabel: "আমাদের সাথে যুক্ত হোন",
      },
      {
        id: "community",
        badge: "সামাজিক প্রভাব ও টেকসই উন্নয়ন",
        headline: "বাংলাদেশজুড়ে কমিউনিটির ক্ষমতায়ন ও কল্যাণ",
        subtitle:
          "শিক্ষা সহায়তা, মৌসুমী ত্রাণ, পরিবেশ সুরক্ষা এবং নিরাপদ ও মর্যাদাপূর্ণ কর্মপরিবেশ নিশ্চিত করতে আমরা নিরলস কাজ করছি।",
        primaryLabel: "আমাদের সামাজিক অবদান",
        secondaryLabel: "কমিউনিটি কার্যক্রম",
      },
    ],
    home: {
      stats: [
        { value: "৩টি", label: "প্রধান অঙ্গপ্রতিষ্ঠান", sub: "খাদ্য, ফ্যাশন ও গ্লোবাল ট্রেড" },
        { value: "৬৪", label: "জেলায় বিস্তৃতি", sub: "দেশব্যাপী নেটওয়ার্ক" },
        { value: "১০০%", label: "মান নিয়ন্ত্রিত", sub: "আন্তর্জাতিক মানদণ্ড" },
        { value: "গ্লোবাল", label: "ট্রেড নেটওয়ার্ক", sub: "আন্তর্জাতিক বাণিজ্য" },
      ],
      whoWeAreBadge: "আমরা কারা",
      whoWeAreTitle: "ঐতিহ্যের শিকড়ে গাঁথা, আগামীর পথে অবিচল",
      whoWeAreP1:
        "২০২৪ সালে ঢাকায় যাত্রা শুরু করা এলিটবঙ্গ গ্রুপ বাংলাদেশের সমৃদ্ধ ঐতিহ্য, দৈনন্দিন মানসম্মত পণ্য এবং আধুনিক বৈশ্বিক বাণিজ্যকে এক সুতোয় গেঁথেছে। ফুড অ্যান্ড বেভারেজ, দেশীয় কারুশিল্প ও ফ্যাশন এবং বৈশ্বিক বাণিজ্য—আমাদের প্রতিটি প্রতিষ্ঠান দেশের মানুষের জীবনযাত্রায় আস্থা ও উৎকর্ষ যোগ করতে প্রতিশ্রুতিবদ্ধ।",
      whoWeAreP2:
        "সততা, সুশৃঙ্খল ব্যবস্থাপনা এবং সামাজিক দায়বদ্ধতার আদর্শে অনুপ্রাণিত হয়ে আমরা ব্যবসার পাশাপাশি আর্তমানবতার সেবা ও সমাজকল্যাণে কাজ করে যাচ্ছি—যাতে প্রতিটি পরিবার ও অংশীদারের জন্য তৈরি হয় দীর্ঘস্থায়ী ও ইতিবাচক পরিবর্তন।",
      discoverHeritage: "আমাদের যাত্রা জানুন",
      corporateInquiries: "কর্পোরেট যোগাযোগ",
      visionTitle: "আমাদের ভিশন",
      visionText:
        "মানুষের জীবনমান উন্নয়ন ও কল্যাণ নিশ্চিত করার মাধ্যমে সমাজে দীর্ঘস্থায়ী মূল্য ও ইতিবাচক প্রভাব সৃষ্টি করা—এবং বাংলাদেশের সর্বাধিক প্রশংসিত ও অগ্রসরমান বৈশ্বিক শিল্পগোষ্ঠীতে পরিণত হওয়া।",
      missionTitle: "আমাদের মিশন",
      missionText:
        "সমাজের বৃহত্তর কল্যাণে উচ্চমানের, উদ্ভাবনী ও সাশ্রয়ী পণ্য ও সেবা উদ্ভাবন ও সরবরাহে পরিচালনাগত উৎকর্ষ অর্জনের মাধ্যমে আমাদের জাতির ঐতিহ্য সমুন্নত রাখা।",
      concernsBadge: "আমাদের ব্র্যান্ড ও প্রতিষ্ঠানসমূহ",
      concernsTitle: "বহুমুখী উদ্যোগে মানুষের সেবায়",
      concernsSubtitle:
        "খাদ্য ও পানীয়, দেশীয় কারুশিল্প ও ফ্যাশন এবং বৈশ্বিক বাণিজ্যে এলিটবঙ্গ গ্রুপের অঙ্গপ্রতিষ্ঠান ও ব্র্যান্ডসমূহ সম্পর্কে জানুন।",
      viewAllConcerns: "সকল প্রতিষ্ঠান দেখুন",
      contributeBadge: "আমাদের অবদান",
      contributeTitle: "মানুষ, কমিউনিটি ও পরিবেশের প্রতি প্রতিশ্রুতিবদ্ধ",
      contributeSubtitle:
        "টেকসই ব্যবসায়িক প্রবৃদ্ধির মূল ভিত্তি হলো স্থানীয় কমিউনিটির উন্নয়ন, পরিবেশ রক্ষা এবং নিরাপদ কর্মপরিবেশ নিশ্চিত করা।",
      viewCsrReport: "সিএসআর ও পরিবেশ প্রতিবেদন",
      newsBadge: "সংবাদ ও মিডিয়া",
      newsTitle: "সর্বশেষ কর্পোরেট সংবাদ ও ঘোষণা",
      allNews: "সকল সংবাদ দেখুন",
      readMore: "বিস্তারিত পড়ুন",
      marqueeBadge: "ব্র্যান্ড ও সামাজিক উদ্যোগ",
      marqueeTitle: "আমাদের ব্র্যান্ড ও উদ্যোগসমূহ",
    },
    footer: {
      summary:
        "এলিটবঙ্গ গ্রুপ বাংলাদেশের একটি বহুমুখী শিল্পগোষ্ঠী, যা দেশীয় ঐতিহ্যের সাথে মানসম্মত খাদ্য ও পানীয়, ঐতিহ্যবাহী ফ্যাশন, আন্তর্জাতিক বাণিজ্য এবং কমিউনিটি কল্যাণকে সংযুক্ত করে।",
      corporateTitle: "কর্পোরেট",
      concernsTitle: "অঙ্গপ্রতিষ্ঠানসমূহ",
      impactTitle: "অবদান ও যোগাযোগ",
      profileBtn: "কর্পোরেট প্রোফাইল",
      inquiriesLink: "বিটুবি ও কর্পোরেট যোগাযোগ →",
      copyright: "© ২০২৬ এলিটবঙ্গ গ্রুপ। সর্বস্বত্ব সংরক্ষিত।",
      location: "ঢাকা, বাংলাদেশ",
    },
    common: {
      home: "হোম",
      viewMore: "বিস্তারিত দেখুন",
      viewProfile: "প্রোফাইল দেখুন",
      backToNews: "সংবাদ ও মিডিয়ায় ফিরে যান",
      applyNow: "আবেদন করুন",
      corporateProfile: "কর্পোরেট প্রোফাইল",
    },
  },
} as const;

export function getTranslations(lang: Language) {
  return TRANSLATIONS[lang];
}
