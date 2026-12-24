export interface NavDropdownItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export type BrandSurface = "white" | "royal-black" | "ocean-blue" | "deep-navy";

export interface SubsidiaryDetail {
  slug: string;
  companyName: string;
  companyNameBn: string;
  statusBadge: string;
  categoryBadge: string;
  categoryBadgeBn: string;
  companyLogoSrc: string;
  logoScaleClass?: string;
  monogram: string;
  companyTagline: string;
  companyOverview: string[];
  keyOperations: string[];
  metrics: { label: string; value: string }[];
  contactEmail: string;
  brand: {
    name: string;
    nameBn: string;
    logoSrc: string;
    logoScaleClass?: string;
    surface: BrandSurface;
    tagline: string;
    story: string[];
    offerings: string[];
    websiteUrl?: string;
    inquiryLabel?: string;
    inquiryLabelBn?: string;
  };
}

export interface BrandMarqueeItem {
  id: string;
  name: string;
  subtitle: string;
  logoSrc: string;
  logoScaleClass?: string;
  href: string;
  surface: BrandSurface;
}

export interface BusinessConcern {
  id: string;
  slug: string;
  companyName: string;
  flagshipBrand: string;
  categoryBadge: string;
  logoSrc: string;
  brandLogoSrc: string;
  monogram: string;
  tagline: string;
  shortDescription: string;
  href?: string;
  isExternal: boolean;
  contactEmail: string;
}

export interface MilestoneItem {
  year: string;
  badge: string;
  title: string;
  description: string;
}

export type NewsCategory = "Brand Launch" | "CSR & Community" | "Corporate";

export interface NewsItem {
  id: string;
  slug: string;
  date: string;
  dateBn: string;
  category: NewsCategory;
  categoryBn: string;
  subsidiary: string;
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  body: string[];
  bodyBn: string[];
}

export interface CareerRole {
  id: string;
  title: string;
  subsidiary: string;
  department: string;
  location: string;
  type: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
    dropdown: [
      { label: "Who We Are", href: "/about#who-we-are" },
      { label: "Vision, Mission & Values", href: "/about#vision" },
      { label: "Our Core Focus", href: "/about#core-focus" },
      { label: "Leadership & Management", href: "/about#leadership" },
      { label: "Corporate Milestones", href: "/about#milestones" },
    ],
  },
  {
    label: "Our Businesses",
    href: "/businesses",
  },
  {
    label: "What We Contribute",
    href: "/contribute",
    dropdown: [
      { label: "Community", href: "/contribute#community" },
      {
        label: "Sustainability & Environment",
        href: "/contribute#sustainability",
      },
      {
        label: "Workplace Safety & Wellbeing",
        href: "/contribute#safety",
      },
    ],
  },
  {
    label: "News & Media",
    href: "/media",
  },
  {
    label: "Careers",
    href: "/careers",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

/** Core Operating Subsidiaries with Dedicated /businesses/[slug] Pages */
export const SUBSIDIARIES: SubsidiaryDetail[] = [
  {
    slug: "food-and-beverage",
    companyName: "Elitebanga Food & Beverage Ltd.",
    companyNameBn: "এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেড",
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "Food & Beverage",
    categoryBadgeBn: "খাদ্য ও পানীয়",
    companyLogoSrc: "/logos/eb_food.jpeg",
    logoScaleClass: "scale-[1.32]",
    monogram: "EF",
    companyTagline:
      "Elevating authentic Bangladeshi culinary heritage to modern national food-safety standards.",
    companyOverview: [
      "Elitebanga Food & Beverage Ltd. is the flagship consumer food manufacturing and distribution arm of Elitebanga Group. Built to bridge Bangladesh's rich agricultural heritage with modern hygienic processing, the company partners directly with farming cooperatives across key growing regions to guarantee pure, traceable, and unadulterated ingredients.",
      "Operating with ISO-aligned quality assurance protocols and end-to-end supply chain visibility, the subsidiary serves retail chains, regional wholesalers, and institutional HoReCa buyers nationwide—delivering dependable taste, shelf integrity, and consistent supply across every district.",
    ],
    keyOperations: [
      "Direct-from-origin agricultural sourcing & farmer cooperative partnerships",
      "Modern hygienic processing, sorting, and moisture-locked packaging",
      "Nationwide general trade, supermarket, and HoReCa distribution network",
      "Strict batch-level quality assurance and cold/dry-chain governance",
    ],
    metrics: [
      { label: "Flagship Brand", value: "Jomidar" },
      { label: "Quality Standard", value: "ISO-Aligned QA" },
      { label: "Channel", value: "National B2B & Retail" },
    ],
    contactEmail: "fnb@elitebangagroup.com",
    brand: {
      name: "Jomidar",
      nameBn: "জমিদার (Jomidar)",
      logoSrc: "/brands/brand_jomidar.jpeg",
      logoScaleClass: "scale-[1.28]",
      surface: "royal-black",
      tagline: "Timeless Bangladeshi culinary purity for every modern kitchen.",
      story: [
        "Jomidar celebrates the warmth, richness, and authenticity of traditional Bengali hospitality. Every Jomidar product is crafted to preserve heirloom flavor profiles while meeting the highest expectations of contemporary families for cleanliness, nutrition, and convenience.",
        "From aromatic single-origin spices and pantry staples to traditional heritage beverages, Jomidar represents Elitebanga Group's uncompromising pledge: pure ingredients, honest sourcing, and unmistakable taste in every pack.",
      ],
      offerings: [
        "Pure Single-Origin & Blended Heritage Spices",
        "Artisanal Pantry Staples & Culinary Essentials",
        "Traditional Refreshing Beverages & Mixes",
        "Institutional & Bulk HoReCa Packaging",
      ],
    },
  },
  {
    slug: "fashions",
    companyName: "Elitebanga Fashions Limited",
    companyNameBn: "এলিটবঙ্গ ফ্যাশনস লিমিটেড",
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "Fashion & Apparel",
    categoryBadgeBn: "ফ্যাশন ও পোশাক",
    companyLogoSrc: "/logos/eb_fashion.jpeg",
    monogram: "EA",
    companyTagline:
      "Uniting master Bangladeshi textile artistry with precision contemporary tailoring.",
    companyOverview: [
      "Elitebanga Fashions Limited is the Group's dedicated apparel design, artisan sourcing, and heritage fashion subsidiary. Rooted in Bangladesh's centuries-old weaving excellence, the company invests directly in skilled handloom artisans and precision tailoring studios to produce elevated traditional menswear.",
      "With vertically integrated design-to-fulfillment operations, Elitebanga Fashions Limited delivers small-batch exclusivity, refined fabric curation, and modern direct-to-consumer digital retail—bringing heritage Bangladeshi elegance to discerning customers at home and across the global diaspora.",
    ],
    keyOperations: [
      "Direct partnerships with traditional Bangladeshi handloom & weaving clusters",
      "In-house textile design, pattern engineering, and quality finishing",
      "Ethical artisan compensation and heritage craft preservation",
      "Seamless direct-to-consumer e-commerce and nationwide delivery",
    ],
    metrics: [
      { label: "Flagship Brand", value: "Shilpalay" },
      { label: "Specialty", value: "Handcrafted Panjabi" },
      { label: "Channel", value: "Live D2C Platform" },
    ],
    contactEmail: "fashions@elitebangagroup.com",
    brand: {
      name: "Shilpalay",
      nameBn: "শিল্পালয় (Shilpalay)",
      logoSrc: "/brands/brand_shipalay.png",
      surface: "white",
      tagline: "Handcrafted traditional Panjabi and elevated heritage menswear.",
      story: [
        "Shilpalay transforms traditional Bangladeshi menswear into an expression of quiet luxury and cultural pride. Each Panjabi is thoughtfully cut from breathable fine cotton, silk blends, and authentic handloom fabrics adorned with intricate, understated embroidery.",
        "Designed for festive occasions, corporate cultural gatherings, and everyday refined wear, Shilpalay delivers consistent sizing, superior stitching, and timeless silhouettes through its live digital storefront.",
      ],
      offerings: [
        "Signature Handcrafted Festive & Heritage Panjabis",
        "Fine Cotton & Handloom Everyday Menswear",
        "Small-Batch Embroidered & Artisan Editions",
        "Direct-to-Consumer Online Storefront & Gifting",
      ],
      websiteUrl: "https://shilpalay.vercel.app",
    },
  },
  {
    slug: "global-trade",
    companyName: "Elitebanga Global Trade Limited",
    companyNameBn: "এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেড",
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "Global Trade",
    categoryBadgeBn: "গ্লোবাল ট্রেড",
    companyLogoSrc: "/logos/eb_trade.jpeg",
    monogram: "GT",
    companyTagline:
      "Connecting international supply networks with modern cross-border commerce.",
    companyOverview: [
      "Elitebanga Global Trade Limited drives the conglomerate's international sourcing, import-export facilitation, and cross-border digital commerce strategy. Built for speed, transparency, and commercial scale, the company bridges vetted global manufacturers with high-growth consumer and B2B markets.",
      "Leveraging data-driven merchandising, streamlined customs coordination, and reliable last-mile fulfillment, Elitebanga Global Trade Limited empowers both everyday online shoppers and commercial buyers with seamless access to quality global goods.",
    ],
    keyOperations: [
      "Verified international supplier sourcing and commercial procurement",
      "Cross-border e-commerce infrastructure and catalog merchandising",
      "Streamlined customs clearance and multi-corridor logistics",
      "B2B wholesale trade facilitation and demand analytics",
    ],
    metrics: [
      { label: "Flagship Platform", value: "Looklify" },
      { label: "Footprint", value: "Cross-Border" },
      { label: "Channel", value: "Live Trade Platform" },
    ],
    contactEmail: "trade@elitebangagroup.com",
    brand: {
      name: "Looklify",
      nameBn: "Looklify",
      logoSrc: "/brands/brand_looklify.png",
      surface: "white",
      tagline: "Modern cross-border e-commerce and international trading platform.",
      story: [
        "Looklify reimagines how modern buyers discover and acquire global products. By combining curated international assortments with transparent pricing and dependable fulfillment, Looklify eliminates the friction traditionally associated with cross-border shopping and trade.",
        "Backed by Elitebanga Global Trade Limited's logistics and governance backbone, Looklify continues to expand its product corridors and merchant partnerships across key international hubs.",
      ],
      offerings: [
        "Curated Cross-Border Consumer & Lifestyle Catalog",
        "Direct International Supplier Sourcing & Fulfillment",
        "Transparent Order Tracking & Customer Support",
        "B2B Commercial Procurement Corridors",
      ],
      websiteUrl: "https://looklify.vercel.app",
    },
  },
  {
    slug: "it-solutions",
    companyName: "Elitebanga IT Solutions Ltd.",
    companyNameBn: "এলিটবঙ্গ আইটি সলিউশনস লিমিটেড",
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "Information Technology",
    categoryBadgeBn: "তথ্য প্রযুক্তি",
    companyLogoSrc: "/logos/eb_it.jpeg",
    monogram: "IT",
    companyTagline:
      "Modern digital engineering, technology infrastructure, and secure enterprise solutions.",
    companyOverview: [
      "Elitebanga IT Solutions Ltd. is the Group's technology engineering and digital transformation subsidiary. It develops reliable, scalable, and secure software and technology infrastructure for organizations across the Elitebanga portfolio and external commercial partners.",
      "The subsidiary combines business-focused software engineering, cloud and data services, digital commerce, and managed technology support to deliver practical solutions with strong governance and long-term maintainability.",
    ],
    keyOperations: [
      "Custom software and digital platform engineering",
      "Cloud, network, and technology infrastructure services",
      "Data, cybersecurity, and managed technology support",
      "Digital transformation consulting and enterprise integrations",
    ],
    metrics: [
      { label: "Flagship Service", value: "Digital Solutions" },
      { label: "Specialty", value: "Secure Enterprise Technology" },
      { label: "Channel", value: "B2B & Managed Services" },
    ],
    contactEmail: "it@elitebangagroup.com",
    brand: {
      name: "Elitebanga IT Solutions",
      nameBn: "এলিটবঙ্গ আইটি সলিউশনস",
      logoSrc: "/logos/eb_it.jpeg",
      surface: "white",
      tagline: "Technology solutions built for secure, scalable growth.",
      story: [
        "Elitebanga IT Solutions brings disciplined software engineering and modern technology operations together in a dependable service platform. Every engagement is designed around measurable business outcomes, secure delivery practices, and straightforward operational ownership.",
        "From digital products and enterprise integrations to infrastructure and ongoing support, the subsidiary helps organizations modernize with confidence while maintaining quality, reliability, and data protection.",
      ],
      offerings: [
        "Custom Web & Mobile Application Development",
        "Cloud, Network & Infrastructure Solutions",
        "Cybersecurity & Data Governance Services",
        "Technology Consulting & Managed Support",
      ],
    },
  },
  {
    slug: "media-communications",
    companyName: "Meridian Media & Communications Ltd.",
    companyNameBn: "মেরিডিয়ান মিডিয়া অ্যান্ড কমিউনিকেশন্স লিমিটেড",
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "MEDIA & COMMUNICATIONS",
    categoryBadgeBn: "মিডিয়া ও যোগাযোগ",
    companyLogoSrc: "/logos/eb_media.jpeg",
    monogram: "MC",
    companyTagline:
      "Independent journalism and public-interest communications connecting Bangladesh with global audiences.",
    companyOverview: [
      "Meridian Media & Communications Ltd. is an independent digital journalism and broadcast media company focused on credible, bilingual reporting for audiences in Bangladesh and around the world.",
      "Its work spans current affairs, broadcast production, civic storytelling, and public-interest communications, connecting local perspectives with global audiences through trustworthy journalism.",
    ],
    keyOperations: [
      "Independent digital journalism and verified bilingual reporting",
      "Broadcast media production and modern newsroom standards",
      "Civic storytelling and public-interest communications",
      "National and global coverage for audiences in Bangladesh and abroad",
    ],
    metrics: [
      { label: "Flagship Brand", value: "The Bengal Meridian" },
      { label: "Coverage", value: "National & Global" },
      { label: "Format", value: "Bilingual Digital News" },
    ],
    contactEmail: "media@elitebangagroup.com",
    brand: {
      name: "The Bengal Meridian",
      nameBn: "দ্য বেঙ্গল মেরিডিয়ান",
      logoSrc: "/brands/brand_tbm.jpg",
      surface: "deep-navy",
      tagline:
        "Bilingual digital news and current affairs, grounded in verified reporting.",
      story: [
        "A bilingual (EN | বাং) digital news and current affairs portal delivering verified national, business, technology, and global coverage with modern newsroom standards.",
      ],
      offerings: [
        "Verified National News & Current Affairs",
        "Business, Technology & Global Coverage",
        "Bilingual Digital Journalism (EN | বাং)",
        "Broadcast Media & Civic Storytelling",
      ],
      websiteUrl: "https://the-bengal-meridian.vercel.app/",
    },
  },
  {
    slug: "restaurant-franchise",
    companyName: "Elitebanga Restaurant Franchise",
    companyNameBn: "এলিটবঙ্গ রেস্টুরেন্ট ফ্র্যাঞ্চাইজি",
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "HOSPITALITY & QSR FRANCHISE",
    categoryBadgeBn: "আতিথেয়তা ও কিউএসআর ফ্র্যাঞ্চাইজি",
    companyLogoSrc: "/logos/eb_restaurant.jpeg",
    monogram: "RF",
    companyTagline:
      "Scalable quick-service restaurant concepts and hygienic franchise operations across Bangladesh.",
    companyOverview: [
      "Elitebanga Restaurant Franchise develops scalable quick-service restaurant (QSR) concepts and standardized culinary kiosks for high-footfall urban locations across Bangladesh.",
      "The business modernizes street food through hygienic operations, consistent culinary standards, and a franchise model designed for key urban hubs.",
    ],
    keyOperations: [
      "Scalable quick-service restaurant concepts",
      "Standardized culinary kiosks and franchise operations",
      "Hygienic street-food modernization and quality standards",
      "Expansion across high-footfall urban hubs in Bangladesh",
    ],
    metrics: [
      { label: "Flagship Brand", value: "Mamar Kettle" },
      { label: "Specialty", value: "Tea & Artisanal Snacks" },
      { label: "Model", value: "QSR Franchise" },
    ],
    contactEmail: "franchise@elitebangagroup.com",
    brand: {
      name: "Mamar Kettle",
      nameBn: "মামার কেটলি",
      logoSrc: "/brands/brand_kettle.jpeg",
      logoScaleClass: "scale-[1.2]",
      surface: "white",
      tagline:
        "Heritage Bengali tea culture and hygienic grab-and-go snacks for the city.",
      story: [
        "A signature heritage tea and artisanal snack cart franchise bringing nostalgic Bengali tea culture, freshly brewed blends, and hygienic grab-and-go snacks to high-footfall city locations.",
      ],
      offerings: [
        "Freshly Brewed Signature Tea Blends",
        "Artisanal Bengali Snacks",
        "Hygienic Grab-and-Go Service",
        "City Cart & Franchise Opportunities",
      ],
      inquiryLabel: "B2B & Franchise Inquiry",
      inquiryLabelBn: "বিটুবি ও ফ্র্যাঞ্চাইজি যোগাযোগ",
    },
  },
];

export function getSubsidiaryBySlug(slug: string): SubsidiaryDetail | undefined {
  return SUBSIDIARIES.find((item) => item.slug === slug);
}

/** 6 Brands & Initiatives for Infinite Marquee Slideshow Above Footer */
export const BRAND_MARQUEE_ITEMS: BrandMarqueeItem[] = [
  {
    id: "jomidar",
    name: "Jomidar",
    subtitle: "Food & Beverage",
    logoSrc: "/brands/brand_jomidar.jpeg",
    logoScaleClass: "scale-[1.35]",
    href: "/businesses/food-and-beverage",
    surface: "white",
  },
  {
    id: "shilpalay",
    name: "Shilpalay",
    subtitle: "Heritage Fashion",
    logoSrc: "/brands/brand_shipalay.png",
    href: "/businesses/fashions",
    surface: "white",
  },
  {
    id: "looklify",
    name: "Looklify",
    subtitle: "Global Trade",
    logoSrc: "/brands/brand_looklify.png",
    href: "/businesses/global-trade",
    surface: "white",
  },
  {
    id: "mamar-kettle",
    name: "Mamar Kettle",
    subtitle: "Hospitality & QSR Franchise",
    logoSrc: "/brands/brand_kettle.jpeg",
    logoScaleClass: "scale-[1.20]",
    href: "/businesses/restaurant-franchise",
    surface: "white",
  },
  {
    id: "the-bengal-meridian",
    name: "The Bengal Meridian",
    subtitle: "Media & Communications",
    logoSrc: "/brands/brand_tbm.jpg",
    href: "/businesses/media-communications",
    surface: "deep-navy",
  },
  {
    id: "one-world-hands",
    name: "One World Hands",
    subtitle: "Community & CSR",
    logoSrc: "/brands/brand_owh.jpg",
    href: "/contribute#community",
    surface: "ocean-blue",
  },
];

export const BUSINESS_CONCERNS: BusinessConcern[] = [
  {
    id: "jomidar",
    slug: "food-and-beverage",
    companyName: "Elitebanga Food & Beverage Ltd.",
    flagshipBrand: "Jomidar",
    categoryBadge: "Food & Beverage",
    logoSrc: "/logos/eb_food.jpeg",
    brandLogoSrc: "/brands/brand_jomidar.jpeg",
    monogram: "JM",
    tagline: "Authentic heritage flavors crafted to modern national food-safety standards.",
    shortDescription:
      "Jomidar brings time-honored Bangladeshi culinary staples and traditional beverages to contemporary households and institutional buyers.",
    isExternal: false,
    contactEmail: "fnb@elitebangagroup.com",
  },
  {
    id: "shilpalay",
    slug: "fashions",
    companyName: "Elitebanga Fashions Limited",
    flagshipBrand: "Shilpalay",
    categoryBadge: "Fashion & Apparel",
    logoSrc: "/logos/eb_fashion.jpeg",
    brandLogoSrc: "/brands/brand_shipalay.png",
    monogram: "SH",
    tagline: "Handcrafted traditional Panjabi and refined Bangladeshi heritage menswear.",
    shortDescription:
      "Shilpalay celebrates Bangladesh's storied textile artistry by uniting master weavers with precision contemporary tailoring.",
    href: "https://shilpalay.vercel.app",
    isExternal: true,
    contactEmail: "fashions@elitebangagroup.com",
  },
  {
    id: "looklify",
    slug: "global-trade",
    companyName: "Elitebanga Global Trade Limited",
    flagshipBrand: "Looklify",
    categoryBadge: "Global Trade",
    logoSrc: "/logos/eb_trade.jpeg",
    brandLogoSrc: "/brands/brand_looklify.png",
    monogram: "LK",
    tagline: "Cross-border modern e-commerce and international sourcing gateway.",
    shortDescription:
      "Looklify connects global suppliers with modern consumers and commercial buyers through transparent cross-border fulfillment.",
    href: "https://looklify.vercel.app",
    isExternal: true,
    contactEmail: "trade@elitebangagroup.com",
  },
  {
    id: "it-solutions",
    slug: "it-solutions",
    companyName: "Elitebanga IT Solutions Ltd.",
    flagshipBrand: "Elitebanga IT Solutions",
    categoryBadge: "Information Technology",
    logoSrc: "/logos/eb_it.jpeg",
    brandLogoSrc: "/logos/eb_it.jpeg",
    monogram: "IT",
    tagline: "Secure software, cloud, and managed technology solutions.",
    shortDescription:
      "Elitebanga IT Solutions Ltd. delivers digital engineering and dependable technology infrastructure across the Group and for enterprise partners.",
    isExternal: false,
    contactEmail: "it@elitebangagroup.com",
  },
  {
    id: "the-bengal-meridian",
    slug: "media-communications",
    companyName: "Meridian Media & Communications Ltd.",
    flagshipBrand: "The Bengal Meridian",
    categoryBadge: "MEDIA & COMMUNICATIONS",
    logoSrc: "/logos/eb_media.jpeg",
    brandLogoSrc: "/brands/brand_tbm.jpg",
    monogram: "MC",
    tagline:
      "Independent digital journalism and public-interest communications.",
    shortDescription:
      "The Bengal Meridian delivers credible bilingual news and current affairs coverage for Bangladesh and global audiences.",
    isExternal: false,
    contactEmail: "media@elitebangagroup.com",
  },
  {
    id: "mamar-kettle",
    slug: "restaurant-franchise",
    companyName: "Elitebanga Restaurant Franchise",
    flagshipBrand: "Mamar Kettle",
    categoryBadge: "HOSPITALITY & QSR FRANCHISE",
    logoSrc: "/logos/eb_restaurant.jpeg",
    brandLogoSrc: "/brands/brand_kettle.jpeg",
    monogram: "RF",
    tagline: "Heritage tea and artisanal snack cart franchise.",
    shortDescription:
      "Mamar Kettle modernizes Bengali tea culture with hygienic quick-service carts and scalable franchise operations.",
    isExternal: false,
    contactEmail: "franchise@elitebangagroup.com",
  },
];

export const LEADERSHIP_PROFILES = [
  {
    name: "Board of Directors & Corporate Governance",
    role: "Institutional Oversight & Strategic Stewardship",
    bio: "Elitebanga Group is guided by an institutional governance framework dedicated to ethical stewardship, disciplined capital allocation, and transparent corporate accountability. Strategic decisions across the Group prioritize sustainable long-term growth, strict regulatory compliance, and enduring trust with partners and communities.",
  },
  {
    name: "Subsidiary Executive Management",
    role: "Operational Excellence & Value Creation",
    bio: "Each operating concern across Food & Beverage, Artisanal Fashion, Global Trade, Media & Communications, and Restaurant Franchising is led by experienced executive management teams focused on quality assurance, supply-chain precision, continuous innovation, and dependable service delivery nationwide.",
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: "2024",
    badge: "FOUNDATION",
    title: "Inception of Elitebanga Group & Food Venture",
    description:
      "Founded in 2024 in Pabna, Elitebanga Group initiated operations in the Food & Beverage sector with pure spices, quality essentials, and direct-from-origin sourcing foundations.",
  },
  {
    year: "2025",
    badge: "BRAND & TRADE EXPANSION",
    title: "Launch of Jomidar & Looklify",
    description:
      "Formally launched flagship consumer food brand Jomidar under Elitebanga Food & Beverage Ltd., alongside cross-border commerce and international sourcing through Elitebanga Global Trade Limited (Looklify).",
  },
  {
    year: "2026",
    badge: "HERITAGE FASHION",
    title: "Expansion into Artisanal Fashions",
    description:
      "Expanded into handcrafted Bangladeshi heritage apparel and contemporary ethnic fashion through Shilpalay under Elitebanga Fashions Limited, celebrating local artisan craftsmanship.",
  },
  {
    year: "2027",
    badge: "ECOSYSTEM & HORIZON",
    title: "Media, Restaurant Franchising & Social Impact",
    description:
      "Scaling nationwide operations while advancing strategic initiatives across independent digital news & media via Meridian Media & Communications Ltd. (The Bengal Meridian), quick-service restaurant franchising (Mamar Kettle), and structured community welfare through One World Hands.",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    slug: "jomidar-expands-direct-agricultural-sourcing-bangladesh",
    date: "November 2026",
    dateBn: "নভেম্বর ২০২৬",
    category: "Brand Launch",
    categoryBn: "ব্র্যান্ড লঞ্চ",
    subsidiary: "Elitebanga Food & Beverage Ltd.",
    title: "Jomidar Expands Direct-from-Origin Agricultural Sourcing Across Northern Bangladesh",
    titleBn: "উত্তর বাংলাদেশে সরাসরি কৃষি উৎস নেটওয়ার্ক সম্প্রসারণ করেছে জমিদার",
    summary:
      "New farmer cooperative alliances strengthen Jomidar's ingredient traceability, fair farm-gate pricing, and nationwide distribution readiness.",
    summaryBn:
      "নতুন কৃষক সমবায় অংশীদারিত্ব জমিদারের উপাদানের বিশুদ্ধতা, ন্যায্য মূল্য এবং দেশব্যাপী সরবরাহ সক্ষমতা আরও শক্তিশালী করেছে।",
    body: [
      "Elitebanga Food & Beverage Ltd. has announced a major expansion of its direct-from-origin agricultural sourcing network across northern Bangladesh to support growing nationwide demand for its flagship brand, Jomidar.",
      "Through direct agreements with regional farming cooperatives, Jomidar secures single-origin spices and heirloom culinary staples straight from harvest—eliminating unnecessary middlemen while ensuring fair farm-gate compensation for local growers.",
      "Every harvested lot undergoes strict moisture control, laboratory purity screening, and ISO-aligned hygienic packaging before entering Jomidar's national retail and HoReCa distribution channels.",
    ],
    bodyBn: [
      "এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেড তার ফ্ল্যাগশিপ ব্র্যান্ড জমিদারের দেশব্যাপী ক্রমবর্ধমান চাহিদা পূরণে উত্তর বাংলাদেশে সরাসরি কৃষি উৎস নেটওয়ার্ক সম্প্রসারণের ঘোষণা দিয়েছে।",
      "আঞ্চলিক কৃষক সমবায়ের সাথে সরাসরি চুক্তির মাধ্যমে জমিদার খাঁটি মসলা ও ঐতিহ্যবাহী খাদ্যপণ্য সরাসরি মাঠ থেকে সংগ্রহ করছে—যাতে কৃষকরা ন্যায্য মূল্য পান এবং ভোক্তারা পান শতভাগ বিশুদ্ধতা।",
      "প্রতিটি ব্যাচ কঠোর মান নিয়ন্ত্রণ, আর্দ্রতা পরীক্ষা এবং স্বাস্থ্যসম্মত প্যাকেজিংয়ের মাধ্যমে দেশব্যাপী খুচরা ও প্রাতিষ্ঠানিক বাজারে সরবরাহ করা হচ্ছে।",
    ],
  },
  {
    id: "news-2",
    slug: "shilpalay-artisanal-heritage-panjabi-collection",
    date: "October 2026",
    dateBn: "অক্টোবর ২০২৬",
    category: "Brand Launch",
    categoryBn: "ব্র্যান্ড লঞ্চ",
    subsidiary: "Elitebanga Fashions Limited",
    title: "Shilpalay Unveils Artisanal Heritage Panjabi Collection Supporting Local Weavers",
    titleBn: "দেশীয় তাঁতশিল্পীদের পাশে দাঁড়িয়ে শিল্পালয়ের নতুন ঐতিহ্যবাহী পাঞ্জাবি কালেকশন",
    summary:
      "Our latest seasonal line deepens direct income pathways for master craftsmen across traditional Bangladeshi handloom clusters while expanding diaspora fulfillment.",
    summaryBn:
      "নতুন এই কালেকশন ঐতিহ্যবাহী তাঁতশিল্পীদের সরাসরি আয়ের সুযোগ বাড়ানোর পাশাপাশি দেশ-বিদেশে গ্রাহকদের হাতে নান্দনিক পাঞ্জাবি পৌঁছে দিচ্ছে।",
    body: [
      "Elitebanga Fashions Limited has unveiled Shilpalay's newest Artisanal Heritage Panjabi collection, crafted in collaboration with master handloom weavers and embroidery artisans across Bangladesh.",
      "Focusing on breathable fine cottons, subtle hand-stitched motifs, and precision contemporary tailoring, the collection reflects Shilpalay's mission to make heritage Bangladeshi menswear effortless for festive and formal occasions alike.",
      "Customers across Bangladesh and the global diaspora can explore the complete seasonal lineup directly through Shilpalay's live digital storefront.",
    ],
    bodyBn: [
      "এলিটবঙ্গ ফ্যাশনস লিমিটেড দেশের ঐতিহ্যবাহী তাঁত ও সূচিশিল্পীদের সাথে যৌথভাবে শিল্পালয়ের নতুন আর্টিসানাল হেরিটেজ পাঞ্জাবি কালেকশন উন্মোচন করেছে।",
      "আরামদায়ক সুতি কাপড়, সূক্ষ্ম কারুকাজ এবং আধুনিক টেইলরিংয়ের সমন্বয়ে তৈরি এই কালেকশন উৎসব ও প্রাতিষ্ঠানিক অনুষ্ঠানের জন্য অনন্য।",
      "দেশ ও প্রবাসের গ্রাহকরা শিল্পালয়ের লাইভ অনলাইন প্ল্যাটফর্ম থেকে সরাসরি নতুন কালেকশন সংগ্রহ করতে পারবেন।",
    ],
  },
  {
    id: "news-3",
    slug: "one-world-hands-bilingual-community-education-welfare-drive",
    date: "September 2026",
    dateBn: "সেপ্টেম্বর ২০২৬",
    category: "CSR & Community",
    categoryBn: "সিএসআর ও কমিউনিটি",
    subsidiary: "One World Hands",
    title: "One World Hands Scales Bilingual Community Education & Welfare Drive",
    titleBn: "দেশজুড়ে শিক্ষা ও মানবিক সহায়তা কার্যক্রম সম্প্রসারণ করেছে One World Hands",
    summary:
      "Elitebanga Group's CSR arm broadens grassroots literacy, youth mentorship, and seasonal humanitarian relief programs across underserved communities.",
    summaryBn:
      "এলিটবঙ্গ গ্রুপের সামাজিক কল্যাণ উদ্যোগ One World Hands সুবিধাবঞ্চিত এলাকায় শিক্ষা, তরুণদের দক্ষতা উন্নয়ন এবং মৌসুমী ত্রাণ কার্যক্রম জোরদার করেছে।",
    body: [
      "One World Hands, the flagship humanitarian and social welfare initiative of Elitebanga Group, has expanded its bilingual community education and seasonal relief programs to reach additional underserved districts.",
      "Key initiatives include distributing school supplies and educational stipends for first-generation learners, conducting youth digital literacy workshops, and maintaining transparent field-verified case tracking for winter and emergency relief.",
      "Through its bilingual English and Bangla portal, One World Hands continues to build an accountable bridge between community needs and structured social support.",
    ],
    bodyBn: [
      "এলিটবঙ্গ গ্রুপের ফ্ল্যাগশিপ মানবিক উদ্যোগ One World Hands দেশের আরও নতুন সুবিধাবঞ্চিত জেলায় শিক্ষা ও সামাজিক কল্যাণ কার্যক্রম সম্প্রসারণ করেছে।",
      "এর আওতায় শিক্ষার্থীদের মাঝে শিক্ষা উপকরণ ও বৃত্তি বিতরণ, তরুণদের ডিজিটাল দক্ষতা কর্মশালা এবং স্বচ্ছ যাচাইয়ের মাধ্যমে শীতবস্ত্র ও জরুরি ত্রাণ সহায়তা প্রদান করা হচ্ছে।",
      "ইংরেজি ও বাংলা দ্বিভাষিক প্ল্যাটফর্মের মাধ্যমে One World Hands স্বচ্ছ ও জবাবদিহিমূলক মানবিক সহায়তা নিশ্চিত করছে।",
    ],
  },
  {
    id: "news-4",
    slug: "looklify-strengthens-cross-border-fulfillment-corridors",
    date: "August 2026",
    dateBn: "আগস্ট ২০২৬",
    category: "Corporate",
    categoryBn: "কর্পোরেট",
    subsidiary: "Elitebanga Global Trade Limited",
    title: "Looklify Strengthens Cross-Border Fulfillment Corridors for B2B & Retail",
    titleBn: "বিটুবি ও খুচরা বাণিজ্যে ক্রস-বর্ডার সরবরাহ করিডোর জোরদার করেছে Looklify",
    summary:
      "New international sourcing alliances improve catalog reliability and accelerate customs clearance for modern commerce buyers.",
    summaryBn:
      "নতুন আন্তর্জাতিক সোর্সিং অংশীদারিত্ব পণ্যের প্রাপ্যতা বাড়িয়েছে এবং দ্রুত কাস্টমস ও ডেলিভারি প্রক্রিয়া নিশ্চিত করছে।",
    body: [
      "Elitebanga Global Trade Limited has finalized new international supplier and logistics partnerships to expand cross-border fulfillment speed on its flagship commerce platform, Looklify.",
      "The upgraded trade corridors reduce transit lead times and strengthen end-to-end order visibility for both individual online shoppers and institutional wholesale procurement partners.",
      "This milestone reinforces Elitebanga Group's commitment to connecting Bangladesh with transparent, modern international trade infrastructure.",
    ],
    bodyBn: [
      "এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেড তার ফ্ল্যাগশিপ প্ল্যাটফর্ম Looklify-এর আন্তর্জাতিক সরবরাহ গতি বাড়াতে নতুন গ্লোবাল সাপ্লায়ার ও লজিস্টিকস অংশীদারিত্ব সম্পন্ন করেছে।",
      "এই নতুন ট্রেড করিডোরের ফলে পণ্য পরিবহনের সময় কমেছে এবং খুচরা ও প্রাতিষ্ঠানিক ক্রেতাদের জন্য অর্ডার ট্র্যাকিং আরও স্বচ্ছ হয়েছে।",
      "এটি বাংলাদেশকে আধুনিক আন্তর্জাতিক বাণিজ্যের সাথে যুক্ত করার ক্ষেত্রে এলিটবঙ্গ গ্রুপের অঙ্গীকারকে আরও দৃঢ় করেছে।",
    ],
  },
  {
    id: "news-5",
    slug: "elitebanga-group-multi-subsidiary-quality-governance",
    date: "July 2026",
    dateBn: "জুলাই ২০২৬",
    category: "Corporate",
    categoryBn: "কর্পোরেট",
    subsidiary: "Elitebanga Group",
    title: "Elitebanga Group Strengthens Multi-Subsidiary Quality & Supply Chain Governance",
    titleBn: "সকল অঙ্গপ্রতিষ্ঠানে সমন্বিত মান নিয়ন্ত্রণ ও সাপ্লাই চেইন সুশাসন জোরদার করেছে এলিটবঙ্গ গ্রুপ",
    summary:
      "Unified operational benchmarks across the Group's five operating subsidiaries accelerate partner turnaround and reliability.",
    summaryBn:
      "গ্রুপের পাঁচটি অঙ্গপ্রতিষ্ঠানে সমন্বিত মানদণ্ড পরিবেশক ও গ্রাহকদের আস্থা আরও সুদৃঢ় করেছে।",
    body: [
      "Elitebanga Group has completed a group-wide governance review establishing unified quality assurance, vendor compliance, and operating benchmarks across all five subsidiaries.",
      "By harmonizing operating and compliance standards across Food & Beverage, Fashions, Global Trade, Media & Communications, and Restaurant Franchising, the Group ensures partners experience consistent institutional reliability.",
    ],
    bodyBn: [
      "এলিটবঙ্গ গ্রুপ তার পাঁচটি অঙ্গপ্রতিষ্ঠানে সমন্বিত মান নিয়ন্ত্রণ, ভেন্ডর কমপ্লায়েন্স এবং কার্যক্রমের মানদণ্ড নিশ্চিত করতে গ্রুপ-ব্যাপী সুশাসন পর্যালোচনা সম্পন্ন করেছে।",
      "খাদ্য ও পানীয়, ফ্যাশন, গ্লোবাল ট্রেড, গণমাধ্যম ও রেস্টুরেন্ট ফ্র্যাঞ্চাইজিতে অভিন্ন পরিচালন ও কমপ্লায়েন্স মানদণ্ড চালুর মাধ্যমে অংশীদারদের জন্য ধারাবাহিক প্রাতিষ্ঠানিক নির্ভরযোগ্যতা নিশ্চিত করা হয়।",
    ],
  },
  {
    id: "news-6",
    slug: "elitebanga-group-workplace-safety-sustainable-packaging",
    date: "June 2026",
    dateBn: "জুন ২০২৬",
    category: "CSR & Community",
    categoryBn: "সিএসআর ও কমিউনিটি",
    subsidiary: "Elitebanga Group",
    title: "Elitebanga Group Advances Workplace Safety & Sustainable Packaging Standards",
    titleBn: "কর্মক্ষেত্রের নিরাপত্তা ও পরিবেশবান্ধব প্যাকেজিং মানদণ্ডে নতুন অগ্রগতি",
    summary:
      "Group-wide ESG audits introduce recyclable packaging initiatives and enhanced occupational health benchmarks across all operating units.",
    summaryBn:
      "গ্রুপ-ব্যাপী ইএসজি অডিটের মাধ্যমে রিসাইক্লেবল প্যাকেজিং এবং উন্নত কর্মক্ষেত্র নিরাপত্তা ব্যবস্থা চালু করা হয়েছে।",
    body: [
      "As part of its annual environmental and workplace stewardship review, Elitebanga Group has introduced updated occupational safety checklists and recyclable packaging targets across its operational facilities.",
      "The program prioritizes safe working environments for warehouse teams and partner handloom artisans while progressively lowering single-use plastic footprint across consumer SKUs.",
    ],
    bodyBn: [
      "বার্ষিক পরিবেশ ও কর্মক্ষেত্র নিরাপত্তা পর্যালোচনার অংশ হিসেবে এলিটবঙ্গ গ্রুপ তার সকল কার্যক্রমে উন্নত নিরাপত্তা মানদণ্ড এবং রিসাইক্লেবল প্যাকেজিং লক্ষ্যমাত্রা চালু করেছে।",
      "এই উদ্যোগের মাধ্যমে কর্মী ও তাঁতশিল্পীদের নিরাপদ কর্মপরিবেশ নিশ্চিত করার পাশাপাশি ভোক্তাপণ্যে প্লাস্টিকের ব্যবহার ক্রমান্বয়ে কমানো হচ্ছে।",
    ],
  },
];

export function getNewsBySlug(slug: string): NewsItem | undefined {
  return NEWS_ITEMS.find((item) => item.slug === slug);
}

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "role-1",
    title: "Regional Distribution Manager",
    subsidiary: "Elitebanga Food & Beverage Ltd. (Jomidar)",
    department: "Sales & Distribution",
    location: "Dhaka / Nationwide",
    type: "Full-Time",
  },
  {
    id: "role-2",
    title: "Cross-Border Trade Operations Specialist",
    subsidiary: "Elitebanga Global Trade Limited (Looklify)",
    department: "Supply Chain",
    location: "Dhaka / Remote",
    type: "Full-Time",
  },
  {
    id: "role-3",
    title: "Textile Production & Quality Assurance Lead",
    subsidiary: "Elitebanga Fashions Limited (Shilpalay)",
    department: "Production",
    location: "Dhaka",
    type: "Full-Time",
  },
  {
    id: "role-4",
    title: "Food Quality Assurance & Compliance Officer",
    subsidiary: "Elitebanga Food & Beverage Ltd. (Jomidar)",
    department: "Quality Assurance",
    location: "Dhaka",
    type: "Full-Time",
  },
  {
    id: "role-5",
    title: "Community Programs Coordinator",
    subsidiary: "One World Hands (CSR)",
    department: "Social Impact",
    location: "Dhaka / Field",
    type: "Full-Time",
  },
  {
    id: "role-6",
    title: "Corporate Finance & Audit Analyst",
    subsidiary: "Elitebanga Group Headquarters",
    department: "Finance",
    location: "Dhaka",
    type: "Full-Time",
  },
];
