export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export interface BusinessVertical {
  id: string;
  verticalName: string;
  brandName: string;
  bengaliName?: string;
  categoryBadge: string;
  tagline: string;
  description: string;
  extendedOverview: string;
  focusAreas: string[];
  metrics: { label: string; value: string }[];
  href?: string;
  ctaLabel: string;
  isExternal: boolean;
  iconKey: "utensils" | "shirt" | "globe" | "database";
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
  category: string;
  title: string;
  summary: string;
}

export interface CareerRole {
  id: string;
  title: string;
  subsidiary: string;
  location: string;
  type: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "#top",
  },
  {
    label: "About Us",
    href: "#about",
    dropdown: [
      {
        label: "Who We Are",
        description: "Our corporate heritage, governance, and conglomerate ethos.",
        href: "#about",
      },
      {
        label: "Vision, Mission & Values",
        description: "Guiding principles shaping long-term enterprise value.",
        href: "#vision-mission",
      },
      {
        label: "Our Core Focus",
        description: "Operational excellence, digital scale, and heritage stewardship.",
        href: "#core-focus",
      },
      {
        label: "Leadership & Management",
        description: "Executive stewardship across our diversified verticals.",
        href: "#leadership",
      },
      {
        label: "Milestones",
        description: "Key inflection points in Elitebanga Group's growth journey.",
        href: "#milestones",
      },
    ],
  },
  {
    label: "Our Businesses",
    href: "#businesses",
    dropdown: [
      {
        label: "Food & Beverage — Jomidar",
        description: "Traditional culinary heritage crafted to modern food-safety standards.",
        href: "#business-jomidar",
      },
      {
        label: "Fashion & Apparel — Shilpalay",
        description: "Handcrafted traditional Panjabi and refined Bangladeshi menswear.",
        href: "#business-shilpalay",
      },
      {
        label: "Global Trade — Looklify",
        description: "Cross-border e-commerce and modern international trade infrastructure.",
        href: "#business-looklify",
      },
      {
        label: "Tech Ecosystem — KoriKhata",
        description: "Proprietary multi-tenant financial ledger & operations backbone.",
        href: "#business-korikhata",
      },
    ],
  },
  {
    label: "What We Contribute",
    href: "#contribute",
    dropdown: [
      {
        label: "One World Hands (Community)",
        description: "Bilingual community development and social welfare initiative.",
        href: "#contribute-owh",
      },
      {
        label: "Sustainability & Environment",
        description: "Responsible sourcing, waste reduction, and greener supply chains.",
        href: "#contribute-sustainability",
      },
      {
        label: "Workplace Safety & Wellbeing",
        description: "Dignified workspaces, artisan welfare, and employee health.",
        href: "#contribute-wellbeing",
      },
    ],
  },
  {
    label: "News & Media",
    href: "#news",
  },
  {
    label: "Careers",
    href: "#careers",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export const HERO_METRICS = [
  { value: "4+", label: "Strategic Verticals" },
  { value: "64", label: "Districts Nationwide Reach" },
  { value: "100%", label: "Tech-Driven Operations" },
  { value: "B2B & Global", label: "Cross-Border Commerce" },
];

export const BUSINESS_VERTICALS: BusinessVertical[] = [
  {
    id: "jomidar",
    verticalName: "Elitebanga Food & Beverage",
    brandName: "Jomidar",
    categoryBadge: "Food & Beverage",
    tagline: "Authentic heritage flavors engineered for modern nationwide distribution.",
    description:
      "Jomidar brings time-honored Bangladeshi culinary traditions to contemporary households and institutional buyers through rigorously sourced ingredients, hygienic processing, and reliable cold- and dry-chain logistics.",
    extendedOverview:
      "Operating under Elitebanga Food & Beverage, Jomidar partners directly with regional agricultural cooperatives across Bangladesh to preserve heirloom spice profiles, artisanal staples, and traditional beverages. Every batch is governed by strict quality assurance protocols and traceable inventory via KoriKhata, making Jomidar a trusted partner for national retailers, HoReCa buyers, and regional distributors.",
    focusAreas: [
      "Direct-from-origin agricultural sourcing",
      "Quality-certified hygienic processing",
      "Nationwide retail & HoReCa distribution",
      "Heritage consumer staples & beverages",
    ],
    metrics: [
      { label: "Quality Standard", value: "ISO-Aligned QA" },
      { label: "Supply Channel", value: "B2B & Retail" },
    ],
    ctaLabel: "Learn More",
    isExternal: false,
    iconKey: "utensils",
  },
  {
    id: "shilpalay",
    verticalName: "Elitebanga Fashion",
    brandName: "Shilpalay",
    categoryBadge: "Fashion & Apparel",
    tagline: "Handcrafted traditional Panjabi and elevated heritage menswear.",
    description:
      "Shilpalay celebrates Bangladesh's storied textile artistry by uniting master weavers and contemporary tailoring. Each Panjabi and festive garment reflects refined craftsmanship built for discerning domestic and diaspora audiences.",
    extendedOverview:
      "Shilpalay operates a vertically integrated design-to-retail studio that preserves handloom motifs, fine cotton weaves, and intricate embroidery while delivering consistent sizing and modern fulfillment.",
    focusAreas: [
      "Artisanal handloom & fine cotton Panjabis",
      "Small-batch heritage embroidery",
      "Direct-to-consumer digital storefront",
      "Ethical artisan compensation & craft preservation",
    ],
    metrics: [
      { label: "Flagship Craft", value: "Bespoke Panjabi" },
      { label: "Channel", value: "Live D2C Platform" },
    ],
    href: "https://shilpalay.vercel.app",
    ctaLabel: "Visit Platform",
    isExternal: true,
    iconKey: "shirt",
  },
  {
    id: "looklify",
    verticalName: "Elitebanga Global Trade",
    brandName: "Looklify",
    categoryBadge: "Global Trade",
    tagline: "Cross-border modern e-commerce and international sourcing gateway.",
    description:
      "Looklify bridges high-demand global markets with curated consumer and commercial goods. Built for speed, transparency, and seamless cross-border fulfillment, Looklify powers Elitebanga Group's international commerce footprint.",
    extendedOverview:
      "Combining vetted international supplier networks with agile last-mile logistics, Looklify simplifies cross-border trade for modern consumers and wholesale partners alike.",
    focusAreas: [
      "Cross-border e-commerce & global catalog",
      "Verified international supplier sourcing",
      "Streamlined customs & fulfillment workflows",
      "Data-driven merchandising & demand analytics",
    ],
    metrics: [
      { label: "Footprint", value: "Cross-Border" },
      { label: "Channel", value: "Live Trade Platform" },
    ],
    href: "https://looklify.vercel.app",
    ctaLabel: "Visit Platform",
    isExternal: true,
    iconKey: "globe",
  },
  {
    id: "korikhata",
    verticalName: "Internal Tech Backbone",
    brandName: "KoriKhata",
    bengaliName: "কড়িখাঁটি",
    categoryBadge: "Enterprise Tech",
    tagline: "Proprietary multi-tenant financial ledger & operations management platform.",
    description:
      "KoriKhata (কড়িখাঁটি) is Elitebanga Group's in-house digital core—delivering real-time double-entry accounting, multi-subsidiary treasury visibility, inventory reconciliation, and audit-ready financial governance across every business unit.",
    extendedOverview:
      "Purpose-built for diversified Bangladeshi conglomerates, KoriKhata unifies financial operations across Jomidar, Shilpalay, Looklify, and One World Hands inside a secure multi-tenant architecture. Role-based access controls, automated ledger reconciliation, supplier payables, and executive BI dashboards ensure institutional-grade financial discipline at scale.",
    focusAreas: [
      "Multi-tenant group financial ledger",
      "Real-time subsidiary treasury & P&L",
      "Inventory & supply-chain reconciliation",
      "Audit-ready compliance & role governance",
    ],
    metrics: [
      { label: "Architecture", value: "Multi-Tenant SaaS" },
      { label: "Coverage", value: "100% Group Entities" },
    ],
    ctaLabel: "Learn More",
    isExternal: false,
    iconKey: "database",
  },
];

export const LEADERSHIP_PROFILES = [
  {
    name: "Board of Directors & Group Executive Committee",
    role: "Corporate Governance & Capital Allocation",
    bio: "Elitebanga Group is steered by an executive leadership council committed to disciplined capital allocation, institutional transparency, and generational value creation. Each vertical operates with dedicated operational leadership backed by centralized finance, legal, and technology stewardship.",
  },
  {
    name: "Subsidiary Managing Leadership",
    role: "Vertical Execution & Partner Growth",
    bio: "Our subsidiary leaders combine deep domain expertise in FMCG distribution, Bangladeshi textile craftsmanship, cross-border commerce, and enterprise software engineering—ensuring every Elitebanga brand competes on quality, reliability, and measurable partner outcomes.",
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: "2021",
    badge: "Foundation",
    title: "Establishment of Elitebanga Group",
    description:
      "Founded in Dhaka with a long-term mandate to modernize heritage Bangladeshi commerce through disciplined governance and technology.",
  },
  {
    year: "2022",
    badge: "Heritage & Apparel",
    title: "Launch of Shilpalay & Jomidar Supply Chain",
    description:
      "Introduced handcrafted Panjabi collections under Shilpalay while building direct agricultural sourcing partnerships for Jomidar Food & Beverage.",
  },
  {
    year: "2024",
    badge: "Global & Digital",
    title: "Looklify Global Trade & KoriKhata Rollout",
    description:
      "Expanded into cross-border e-commerce with Looklify and deployed KoriKhata (কড়িখাঁটি) as the unified multi-tenant accounting backbone.",
  },
  {
    year: "2025–2026",
    badge: "Social Impact",
    title: "Scaling One World Hands & Nationwide B2B Network",
    description:
      "Institutionalized bilingual community development programs through One World Hands while accelerating B2B distribution and strategic partnerships.",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-1",
    date: "November 2026",
    category: "Enterprise Tech",
    title: "KoriKhata (কড়িখাঁটি) Unifies Real-Time Financial Governance Across All Group Subsidiaries",
    summary:
      "Elitebanga Group completes full multi-tenant rollout of its proprietary ledger platform, reducing month-end reconciliation cycles by over 60%.",
  },
  {
    id: "news-2",
    date: "October 2026",
    category: "Global Trade",
    title: "Looklify Expands Cross-Border Fulfillment Corridors for B2B and Retail Buyers",
    summary:
      "New international sourcing partnerships strengthen Looklify's catalog reliability and accelerate customs clearance for modern commerce.",
  },
  {
    id: "news-3",
    date: "September 2026",
    category: "Heritage Fashion",
    title: "Shilpalay Unveils Artisanal Heritage Panjabi Collection Supporting Local Weavers",
    summary:
      "The latest seasonal line deepens direct income opportunities for master craftsmen across traditional Bangladeshi weaving clusters.",
  },
  {
    id: "news-4",
    date: "August 2026",
    category: "Social Impact",
    title: "One World Hands Launches Bilingual Community Education & Welfare Drive",
    summary:
      "Elitebanga Group's CSR arm expands grassroots literacy, youth mentorship, and seasonal relief programs across underserved communities.",
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "role-1",
    title: "Regional Distribution Manager",
    subsidiary: "Jomidar — Food & Beverage",
    location: "Dhaka / Nationwide",
    type: "Full-Time",
  },
  {
    id: "role-2",
    title: "Full-Stack Systems Engineer (KoriKhata)",
    subsidiary: "Elitebanga Tech Ecosystem",
    location: "Dhaka (Hybrid)",
    type: "Full-Time",
  },
  {
    id: "role-3",
    title: "Cross-Border Trade Operations Specialist",
    subsidiary: "Looklify — Global Trade",
    location: "Dhaka / Remote",
    type: "Full-Time",
  },
  {
    id: "role-4",
    title: "Textile Production & Quality Lead",
    subsidiary: "Shilpalay — Fashion",
    location: "Dhaka",
    type: "Full-Time",
  },
];
