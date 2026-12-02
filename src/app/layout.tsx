import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/Navbar";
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

export const metadata: Metadata = {
  title: {
    default: "Elitebanga Group | Building Tomorrow's Enterprises, Rooted in Heritage",
    template: "%s | Elitebanga Group",
  },
  description:
    "Elitebanga Group is a diversified Bangladeshi conglomerate spanning Food & Beverage (Jomidar), Fashions (Shilpalay), Toiletries, Global Trade (Looklify), Enterprise Tech (KoriKhata), and Social Impact (One World Hands).",
  keywords: [
    "Elitebanga Group",
    "Bangladeshi Conglomerate",
    "Jomidar",
    "Shilpalay",
    "Elitebanga Toiletries",
    "Looklify",
    "KoriKhata",
    "One World Hands",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#334155]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
