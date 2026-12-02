export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export interface BusinessConcern {
  id: string;
  companyName: string;
  flagshipBrand: string;
  bengaliName?: string;
  categoryBadge: string;
  logoSrc: string;
  brandLogoSrc?: string;
  monogram: string;
  tagline: string;
  shortDescription: string;
  extendedOverview: string;
  focusAreas: string[];
  metrics: { label: string; value: string }[];
  href?: string;
  ctaLabel: string;
  isExternal: boolean;
  contactEmail: string;
  iconKey: "utensils" | "shirt" | "sparkles" | "globe" | "database";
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
  category: "Press Release" | "Brand Story" | "Enterprise Tech" | "Social Impact";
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
      {
        label: "Who We Are",
        description: "Our corporate heritage, governance, and conglomerate ethos.",
        href: "/about#who-we-are",
      },
      {
        label: "Vision, Mission & Values",
        description: "Guiding principles shaping long-term enterprise value.",
        href: "/about#vision-mission",
      },
      {
        label: "Our Core Focus",
        description: "Operational excellence, digital scale, and heritage stewardship.",
        href: "/about#core-focus",
      },
      {
        label: "Leadership & Management",
        description: "Executive stewardship across our diversified concerns.",
        href: "/about#leadership",
      },
      {
        label: "Corporate Milestones",
        description: "Key inflection points in Elitebanga Group's growth journey.",
        href: "/about#milestones",
      },
    ],
  },
  {
    label: "Our Businesses",
    href: "/businesses",
    dropdown: [
      {
        label: "Elitebanga Food & Beverage — Jomidar",
        description: "Traditional culinary heritage engineered for national scale.",
        href: "/businesses#jomidar",
      },
      {
        label: "Elitebanga Fashions — Shilpalay",
        description: "Handcrafted traditional Panjabi and elevated menswear.",
        href: "/businesses#shilpalay",
      },
      {
        label: "Elitebanga Toiletries Ltd.",
        description: "Modern consumer hygiene and personal care essentials.",
        href: "/businesses#toiletries",
      },
      {
        label: "Elitebanga Global Trade — Looklify",
        description: "Cross-border e-commerce and international sourcing gateway.",
        href: "/businesses#looklify",
      },
      {
        label: "Tech Ecosystem — KoriKhata",
        description: "Proprietary multi-tenant financial ledger & ERP backbone.",
        href: "/businesses#korikhata",
      },
    ],
  },
  {
    label: "What We Contribute",
    href: "/contribute",
    dropdown: [
      {
        label: "One World Hands (Community)",
        description: "Bilingual community development and social welfare initiative.",
        href: "/contribute#one-world-hands",
      },
      {
        label: "Sustainability & Environment",
        description: "Responsible sourcing, waste reduction, and greener supply chains.",
        href: "/contribute#sustainability",
      },
      {
        label: "Workplace Safety & Wellbeing",
        description: "Dignified workspaces, artisan welfare, and employee health.",
        href: "/contribute#wellbeing",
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

export const CORPORATE_STATS = [
  { value: "5", label: "Strategic Business Concerns" },
  { value: "64", label: "Districts Nationwide Reach" },
  { value: "100%", label: "KoriKhata Digital Governance" },
  { value: "Global", label: "Cross-Border Trade Network" },
];

export const BUSINESS_CONCERNS: BusinessConcern[] = [
  {
    id: "jomidar",
    companyName: "Elitebanga Food & Beverage Ltd.",
    flagshipBrand: "Jomidar",
    categoryBadge: "Food & Beverage",
    logoSrc: "/logos/eb-fnb.png",
    brandLogoSrc: "/logos/jomidar.png",
    monogram: "JM",
    tagline: "Authentic heritage flavors crafted to modern national food-safety standards.",
    shortDescription:
      "Jomidar brings time-honored Bangladeshi culinary staples and traditional beverages to contemporary households and institutional buyers through traceable sourcing and hygienic processing.",
    extendedOverview:
      "Operating as Elitebanga Food & Beverage Ltd., our flagship brand Jomidar partners directly with regional agricultural cooperatives across Bangladesh to preserve heirloom spice profiles, artisanal pantry essentials, and refreshing beverages. Every batch is governed by ISO-aligned quality assurance and real-time KoriKhata inventory controls—making Jomidar a dependable partner for national distributors, supermarkets, and HoReCa institutions.",
    focusAreas: [
      "Direct-from-origin agricultural procurement",
      "ISO-aligned hygienic processing & QA",
      "Nationwide retail & HoReCa distribution",
      "Heritage consumer staples & beverages",
    ],
    metrics: [
      { label: "Flagship Brand", value: "Jomidar" },
      { label: "Distribution", value: "B2B & Retail" },
    ],
    ctaLabel: "Company Profile",
    isExternal: false,
    contactEmail: "fnb@elitebangagroup.com",
    iconKey: "utensils",
  },
  {
    id: "shilpalay",
    companyName: "Elitebanga Fashions Limited",
    flagshipBrand: "Shilpalay",
    categoryBadge: "Fashion & Apparel",
    logoSrc: "/logos/eb-fashion.png",
    brandLogoSrc: "/logos/shilpalay.png",
    monogram: "SH",
    tagline: "Handcrafted traditional Panjabi and refined Bangladeshi heritage menswear.",
    shortDescription:
      "Shilpalay celebrates Bangladesh's storied textile artistry by uniting master weavers with precision contemporary tailoring for discerning domestic and diaspora patrons.",
    extendedOverview:
      "Elitebanga Fashions Limited operates Shilpalay as a vertically integrated heritage apparel studio. By combining handloom fabrics, fine cotton weaves, and intricate embroidery with modern sizing consistency and direct-to-consumer fulfillment, Shilpalay preserves artisanal livelihoods while elevating Bangladeshi menswear.",
    focusAreas: [
      "Handcrafted signature Panjabi collections",
      "Fine cotton & heritage handloom weaves",
      "Direct-to-consumer digital storefront",
      "Ethical artisan compensation & craft preservation",
    ],
    metrics: [
      { label: "Flagship Brand", value: "Shilpalay" },
      { label: "Platform", value: "Live Storefront" },
    ],
    href: "https://shilpalay.vercel.app",
    ctaLabel: "Visit Platform",
    isExternal: true,
    contactEmail: "fashions@elitebangagroup.com",
    iconKey: "shirt",
  },
  {
    id: "toiletries",
    companyName: "Elitebanga Toiletries Ltd.",
    flagshipBrand: "Consumer & Personal Care",
    categoryBadge: "Toiletries & FMCG",
    logoSrc: "/logos/eb-toiletries.png",
    monogram: "ET",
    tagline: "Everyday hygiene, home care, and personal wellness formulated for modern families.",
    shortDescription:
      "Elitebanga Toiletries Ltd. develops accessible, dermatologically thoughtful personal care and household hygiene products engineered for high-velocity nationwide distribution.",
    extendedOverview:
      "As Elitebanga Group's dedicated FMCG personal and home care division, Elitebanga Toiletries Ltd. focuses on consistent formulation standards, safe ingredient sourcing, and scalable packaging. Built to serve urban and regional retail networks alike, the division bridges everyday affordability with dependable institutional quality.",
    focusAreas: [
      "Personal hygiene & daily skin care",
      "Household cleaning & sanitation essentials",
      "Quality-tested formulations & packaging",
      "High-velocity nationwide FMCG trade",
    ],
    metrics: [
      { label: "Division", value: "Consumer Care" },
      { label: "Channel", value: "National FMCG" },
    ],
    ctaLabel: "Division Profile",
    isExternal: false,
    contactEmail: "toiletries@elitebangagroup.com",
    iconKey: "sparkles",
  },
  {
    id: "looklify",
    companyName: "Elitebanga Global Trade",
    flagshipBrand: "Looklify",
    categoryBadge: "Global Trade",
    logoSrc: "/logos/eb-trade.png",
    brandLogoSrc: "/logos/looklify.png",
    monogram: "LK",
    tagline: "Cross-border modern e-commerce and international sourcing gateway.",
    shortDescription:
      "Looklify connects global suppliers with modern consumers and commercial buyers through transparent pricing, curated merchandising, and streamlined cross-border fulfillment.",
    extendedOverview:
      "Elitebanga Global Trade powers international commerce through Looklify—combining vetted cross-border supplier partnerships, demand analytics, and agile logistics to unlock global consumer and wholesale markets.",
    focusAreas: [
      "Cross-border e-commerce & global catalog",
      "Verified international supplier sourcing",
      "Streamlined customs & last-mile logistics",
      "Data-driven merchandising & B2B sourcing",
    ],
    metrics: [
      { label: "Flagship Platform", value: "Looklify" },
      { label: "Reach", value: "Cross-Border" },
    ],
    href: "https://looklify.vercel.app",
    ctaLabel: "Visit Platform",
    isExternal: true,
    contactEmail: "trade@elitebangagroup.com",
    iconKey: "globe",
  },
  {
    id: "korikhata",
    companyName: "Elitebanga Tech Ecosystem",
    flagshipBrand: "KoriKhata",
    bengaliName: "কড়িখাঁটি",
    categoryBadge: "Enterprise Tech",
    logoSrc: "/logos/eb-tech.png",
    brandLogoSrc: "/logos/korikhata.png",
    monogram: "KK",
    tagline: "Proprietary multi-tenant financial ledger & enterprise operations ERP.",
    shortDescription:
      "KoriKhata (কড়িখাঁটি) is Elitebanga Group's in-house digital core—delivering real-time double-entry accounting, multi-subsidiary treasury visibility, and audit-ready financial governance.",
    extendedOverview:
      "Engineered specifically for diversified Bangladeshi conglomerates, KoriKhata unifies financial operations across Food & Beverage, Fashions, Toiletries, Global Trade, and One World Hands inside a secure multi-tenant architecture. Role-based access controls, automated ledger reconciliation, supplier payables, and executive BI dashboards ensure institutional financial discipline at scale.",
    focusAreas: [
      "Multi-tenant group financial ledger",
      "Real-time subsidiary treasury & P&L",
      "Inventory & supply-chain reconciliation",
      "Audit-ready compliance & role governance",
    ],
    metrics: [
      { label: "Architecture", value: "Multi-Tenant ERP" },
      { label: "Coverage", value: "100% Group Units" },
    ],
    ctaLabel: "Platform Overview",
    isExternal: false,
    contactEmail: "tech@elitebangagroup.com",
    iconKey: "database",
  },
];

export const LEADERSHIP_PROFILES = [
  {
    name: "Board of Directors & Group Executive Council",
    role: "Corporate Governance & Strategic Capital Allocation",
    bio: "Elitebanga Group is steered by an executive leadership council committed to disciplined capital allocation, institutional transparency, and generational value creation. Each concern operates with dedicated operational autonomy backed by centralized treasury, compliance, and technology stewardship.",
  },
  {
    name: "Subsidiary Managing Leadership",
    role: "Vertical Execution & Partner Excellence",
    bio: "Our subsidiary leaders unite deep domain mastery across FMCG food processing, toiletries manufacturing, Bangladeshi textile craftsmanship, cross-border trade, and enterprise software engineering—ensuring every Elitebanga brand competes on uncompromising quality and partner trust.",
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: "2021",
    badge: "Foundation",
    title: "Establishment of Elitebanga Group",
    description:
      "Founded in Dhaka with an institutional mandate to modernize heritage Bangladeshi commerce through disciplined corporate governance and technology.",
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
    badge: "Global & Tech Core",
    title: "Looklify Global Trade & KoriKhata Rollout",
    description:
      "Expanded into cross-border e-commerce with Looklify and deployed KoriKhata (কড়িখাঁটি) as the unified multi-tenant ERP and accounting backbone.",
  },
  {
    year: "2025–2026",
    badge: "FMCG & Impact",
    title: "Elitebanga Toiletries & One World Hands Expansion",
    description:
      "Launched Elitebanga Toiletries Ltd. for nationwide personal care distribution while scaling bilingual community programs through One World Hands.",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    date: "November 2026",
    category: "Enterprise Tech",
    subsidiary: "KoriKhata (কড়িখাঁটি)",
    title: "KoriKhata Unifies Real-Time Financial Governance Across All Five Group Concerns",
    summary:
      "Elitebanga Group completes full multi-tenant ERP rollout across Food & Beverage, Fashions, Toiletries, and Global Trade—cutting month-end reconciliation cycles by over 60%.",
  },
  {
    id: "news-2",
    date: "October 2026",
    category: "Press Release",
    subsidiary: "Elitebanga Toiletries Ltd.",
    title: "Elitebanga Toiletries Ltd. Announces Nationwide Distribution Expansion Plan",
    summary:
      "The Group's consumer and personal care division establishes regional warehousing partnerships to serve retail pharmacies and general trade outlets across all 64 districts.",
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
    subsidiary: "Looklify — Global Trade",
    title: "Looklify Strengthens Cross-Border Fulfillment Corridors for B2B & Retail",
    summary:
      "New international sourcing alliances improve catalog reliability and accelerate customs clearance for modern commerce buyers.",
  },
  {
    id: "news-6",
    date: "June 2026",
    category: "Brand Story",
    subsidiary: "Jomidar — Food & Beverage",
    title: "Jomidar Deepens Direct-from-Origin Agricultural Partnerships Across Northern Bangladesh",
    summary:
      "Working directly with farmer cooperatives ensures superior ingredient traceability, fair farm-gate pricing, and consistent culinary authenticity.",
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
    title: "FMCG Brand & Trade Marketing Lead",
    subsidiary: "Elitebanga Toiletries Ltd.",
    department: "Brand Management",
    location: "Dhaka",
    type: "Full-Time",
  },
  {
    id: "role-3",
    title: "Full-Stack Systems Engineer (KoriKhata)",
    subsidiary: "Elitebanga Tech Ecosystem",
    department: "Engineering",
    location: "Dhaka (Hybrid)",
    type: "Full-Time",
  },
  {
    id: "role-4",
    title: "Cross-Border Trade Operations Specialist",
    subsidiary: "Elitebanga Global Trade (Looklify)",
    department: "Supply Chain",
    location: "Dhaka / Remote",
    type: "Full-Time",
  },
  {
    id: "role-5",
    title: "Textile Production & Quality Assurance Lead",
    subsidiary: "Elitebanga Fashions Limited (Shilpalay)",
    department: "Production",
    location: "Dhaka",
    type: "Full-Time",
  },
  {
    id: "role-6",
    title: "Community Programs Coordinator",
    subsidiary: "One World Hands (CSR)",
    department: "Social Impact",
    location: "Dhaka / Field",
    type: "Full-Time",
  },
];
