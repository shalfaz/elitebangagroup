import type { Metadata } from "next";
import { Hind_Siliguri, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { BrandLogoMarquee } from "@/components/BrandLogoMarquee";
import { Footer } from "@/components/Footer";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elitebangagroup.com"),
  title: {
    default: "Elitebanga Group | Building Tomorrow's Enterprises, Rooted in Heritage",
    template: "%s | Elitebanga Group",
  },
  description:
    "Elitebanga Group is a diversified Bangladeshi conglomerate spanning Food & Beverage, Artisanal Fashion, Global Trade, Media & Communications, Restaurant Franchising, and Community Stewardship.",
  keywords: [
    "Elitebanga Group",
    "Bangladeshi Conglomerate",
    "Jomidar",
    "Shilpalay",
    "Looklify",
    "One World Hands",
    "The Bengal Meridian",
    "Mamar Kettle",
  ],
  icons: {
    icon: [
      { url: "/logos/ebg_favicon.png", type: "image/png" },
    ],
    shortcut: "/logos/ebg_favicon.png",
    apple: "/logos/ebg_favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "bn_BD",
    siteName: "Elitebanga Group",
    title: "Elitebanga Group | Building Tomorrow's Enterprises, Rooted in Heritage",
    description:
      "A diversified Bangladeshi conglomerate uniting Food & Beverage, Artisanal Fashion, Global Trade, Media & Communications, Restaurant Franchising, and Community Stewardship.",
    images: [
      {
        url: "/images/hero-heritage.jpg",
        width: 1200,
        height: 630,
        alt: "Elitebanga Group Corporate Headquarters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elitebanga Group | Diversified Bangladeshi Conglomerate",
    description:
      "Connecting Food & Beverage, Artisanal Fashion, Global Trade, Media & Communications, Restaurant Franchising, and Community Stewardship across Bangladesh and beyond.",
    images: ["/images/hero-heritage.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${hindSiliguri.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#334155]">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 pt-16 md:pt-20">{children}</main>
          <BrandLogoMarquee />
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
