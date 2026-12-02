export interface NavDropdownItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export type BrandSurface = "white" | "leaf-green" | "ocean-blue";

export interface SubsidiaryDetail {
  slug: string;
  companyName: string;
  statusBadge: string;
  categoryBadge: string;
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
    logoSrc: string;
    logoScaleClass?: string;
    surface: BrandSurface;
    tagline: string;
    story: string[];
    offerings: string[];
    websiteUrl?: string;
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

export interface NewsItem {
  id: string;
  date: string;
  category: "Press Release" | "Brand Story" | "Global Trade" | "Social Impact";
  subsidiary: string;
  title: string;
  summary: string;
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
      { label: "Vision, Mission & Values", href: "/about#vision-mission" },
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
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "Food & Beverage",
    companyLogoSrc: "/logos/ebg_food_logo.jpg",
    logoScaleClass: "h-28 md:h-32 scale-150",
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
      logoSrc: "/logos/ebf_band_jomider_logo.png",
      logoScaleClass: "scale-[2.05]",
      surface: "leaf-green",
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
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "Fashion & Apparel",
    companyLogoSrc: "/logos/ebf_logo.png",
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
      logoSrc: "/logos/ebg_brand_shilpalay_logo.png",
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
    statusBadge: "Active Operating Subsidiary",
    categoryBadge: "Global Trade",
    companyLogoSrc: "/logos/ebg_ebgtrade_logo.jpg",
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
      logoSrc: "/logos/ebg_brand_looklify_logo.png",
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
];

export function getSubsidiaryBySlug(slug: string): SubsidiaryDetail | undefined {
  return SUBSIDIARIES.find((item) => item.slug === slug);
}

/** 4 Brands & Initiatives for Infinite Marquee Slideshow Above Footer */
export const BRAND_MARQUEE_ITEMS: BrandMarqueeItem[] = [
  {
    id: "jomidar",
    name: "Jomidar",
    subtitle: "Food & Beverage",
    logoSrc: "/logos/ebf_band_jomider_logo.png",
    logoScaleClass: "scale-[2.25]",
    href: "/businesses/food-and-beverage",
    surface: "leaf-green",
  },
  {
    id: "shilpalay",
    name: "Shilpalay",
    subtitle: "Heritage Fashion",
    logoSrc: "/logos/ebg_brand_shilpalay_logo.png",
    href: "/businesses/fashions",
    surface: "white",
  },
  {
    id: "looklify",
    name: "Looklify",
    subtitle: "Global Trade",
    logoSrc: "/logos/ebg_brand_looklify_logo.png",
    href: "/businesses/global-trade",
    surface: "white",
  },
  {
    id: "one-world-hands",
    name: "One World Hands",
    subtitle: "Community & CSR",
    logoSrc: "/logos/ebg_community_owh_logo.png",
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
    logoSrc: "/logos/ebg_food_logo.jpg",
    brandLogoSrc: "/logos/ebf_band_jomider_logo.png",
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
    logoSrc: "/logos/ebf_logo.png",
    brandLogoSrc: "/logos/ebg_brand_shilpalay_logo.png",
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
    logoSrc: "/logos/ebg_ebgtrade_logo.jpg",
    brandLogoSrc: "/logos/ebg_brand_looklify_logo.png",
    monogram: "LK",
    tagline: "Cross-border modern e-commerce and international sourcing gateway.",
    shortDescription:
      "Looklify connects global suppliers with modern consumers and commercial buyers through transparent cross-border fulfillment.",
    href: "https://looklify.vercel.app",
    isExternal: true,
    contactEmail: "trade@elitebangagroup.com",
  },
];

export const LEADERSHIP_PROFILES = [
  {
    name: "Board of Directors & Group Executive Council",
    role: "Corporate Governance & Strategic Capital Allocation",
    bio: "Elitebanga Group is steered by an executive leadership council committed to disciplined capital allocation, institutional transparency, and generational value creation. Each concern operates with dedicated operational autonomy backed by centralized treasury, compliance, and supply-chain stewardship.",
  },
  {
    name: "Subsidiary Managing Leadership",
    role: "Vertical Execution & Partner Excellence",
    bio: "Our subsidiary leaders unite deep domain mastery across FMCG food processing, Bangladeshi textile craftsmanship, and cross-border international trade—ensuring every Elitebanga brand competes on uncompromising quality and partner trust.",
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: "2021",
    badge: "Foundation",
    title: "Establishment of Elitebanga Group",
    description:
      "Founded in Dhaka with an institutional mandate to modernize heritage Bangladeshi commerce through disciplined corporate governance and quality.",
  },
  {
    year: "2022",
    badge: "Heritage & Consumer",
    title: "Launch of Shilpalay & Jomidar Supply Chain",
    description:
      "Introduced handcrafted Panjabi collections under Elitebanga Fashions Limited while establishing direct agricultural sourcing networks for Jomidar.",
  },
  {
    year: "2024",
    badge: "Global Trade",
    title: "Launch of Elitebanga Global Trade & Looklify",
    description:
      "Expanded into cross-border e-commerce and international sourcing with Looklify, connecting global suppliers with domestic and regional markets.",
  },
  {
    year: "2025–2026",
    badge: "Scale & Impact",
    title: "Nationwide B2B Expansion & One World Hands",
    description:
      "Accelerated nationwide distribution across our operating subsidiaries while scaling bilingual community development programs through One World Hands.",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    date: "November 2026",
    category: "Press Release",
    subsidiary: "Elitebanga Food & Beverage Ltd.",
    title: "Jomidar Expands Direct-from-Origin Agricultural Sourcing Across Northern Bangladesh",
    summary:
      "New farmer cooperative alliances strengthen Jomidar's ingredient traceability, fair farm-gate pricing, and nationwide distribution readiness.",
  },
  {
    id: "news-2",
    date: "October 2026",
    category: "Global Trade",
    subsidiary: "Looklify — Global Trade",
    title: "Looklify Strengthens Cross-Border Fulfillment Corridors for B2B & Retail",
    summary:
      "New international sourcing alliances improve catalog reliability and accelerate customs clearance for modern commerce buyers.",
  },
  {
    id: "news-3",
    date: "September 2026",
    category: "Brand Story",
    subsidiary: "Shilpalay — Fashions",
    title: "Shilpalay Unveils Artisanal Heritage Panjabi Collection Supporting Local Weavers",
    summary:
      "Our latest seasonal line deepens direct income pathways for master craftsmen across traditional Bangladeshi handloom clusters while expanding diaspora fulfillment.",
  },
  {
    id: "news-4",
    date: "August 2026",
    category: "Social Impact",
    subsidiary: "One World Hands",
    title: "One World Hands Scales Bilingual Community Education & Welfare Drive",
    summary:
      "Elitebanga Group's CSR arm broadens grassroots literacy, youth mentorship, and seasonal humanitarian relief programs across underserved communities.",
  },
  {
    id: "news-5",
    date: "July 2026",
    category: "Press Release",
    subsidiary: "Elitebanga Group",
    title: "Elitebanga Group Strengthens Multi-Subsidiary Quality & Supply Chain Governance",
    summary:
      "Unified operational benchmarks across Food & Beverage, Fashions, and Global Trade accelerate partner turnaround and retail reliability.",
  },
  {
    id: "news-6",
    date: "June 2026",
    category: "Brand Story",
    subsidiary: "Elitebanga Group",
    title: "Elitebanga Group Advances Workplace Safety & Sustainable Packaging Standards",
    summary:
      "Group-wide ESG audits introduce recyclable packaging initiatives and enhanced occupational health benchmarks across all operating units.",
  },
];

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
