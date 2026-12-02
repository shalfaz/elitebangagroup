import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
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
  title: "Elitebanga Group | Building Tomorrow's Enterprises, Rooted in Heritage",
  description:
    "Elitebanga Group is a diversified Bangladeshi business conglomerate connecting Jomidar (Food & Beverage), Shilpalay (Fashion), Looklify (Global Trade), KoriKhata (Enterprise Tech), and One World Hands (Social Impact).",
  keywords: [
    "Elitebanga Group",
    "Bangladeshi Conglomerate",
    "Jomidar",
    "Shilpalay",
    "Looklify",
    "KoriKhata",
    "One World Hands",
    "B2B Bangladesh",
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('elitebanga-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 dark:bg-[#090E1A] dark:text-slate-50 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
