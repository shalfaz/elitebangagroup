import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GroupLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t-2 border-[#C59B27] bg-[#0B2240] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <GroupLogo size="footer" />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300 text-justify">
              A diversified Bangladeshi business conglomerate uniting local
              heritage with modern FMCG, cross-border commerce, proprietary
              financial technology, and community stewardship.
            </p>

            <div className="mt-5 space-y-2 text-xs text-slate-300">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E5C158]" />
                <span>Elitebanga Group Corporate House, Dhaka, Bangladesh</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#E5C158]" />
                <span>partnerships@elitebangagroup.com</span>
              </p>
            </div>
          </div>

          {/* Corporate Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold tracking-wider text-[#E5C158] uppercase">
              Corporate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/about#vision-mission"
                  className="transition-colors hover:text-white"
                >
                  Vision &amp; Mission
                </Link>
              </li>
              <li>
                <Link
                  href="/about#leadership"
                  className="transition-colors hover:text-white"
                >
                  Leadership
                </Link>
              </li>
              <li>
                <Link
                  href="/about#milestones"
                  className="transition-colors hover:text-white"
                >
                  Milestones
                </Link>
              </li>
              <li>
                <Link
                  href="/media"
                  className="transition-colors hover:text-white"
                >
                  News &amp; Media
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="transition-colors hover:text-white"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Concerns & Subsidiaries */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-wider text-[#E5C158] uppercase">
              Our Concerns
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/businesses#jomidar"
                  className="transition-colors hover:text-white"
                >
                  Elitebanga Food &amp; Beverage (Jomidar)
                </Link>
              </li>
              <li>
                <a
                  href="https://shilpalay.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>Elitebanga Fashions (Shilpalay)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E5C158]" />
                </a>
              </li>
              <li>
                <Link
                  href="/businesses#toiletries"
                  className="transition-colors hover:text-white"
                >
                  Elitebanga Toiletries Ltd.
                </Link>
              </li>
              <li>
                <a
                  href="https://looklify.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>Global Trade (Looklify)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E5C158]" />
                </a>
              </li>
              <li>
                <Link
                  href="/businesses#korikhata"
                  className="transition-colors hover:text-white"
                >
                  Tech Ecosystem (KoriKhata)
                </Link>
              </li>
            </ul>
          </div>

          {/* CSR & Inquiries */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-wider text-[#E5C158] uppercase">
              Impact &amp; Inquiries
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/contribute#community"
                  className="transition-colors hover:text-white"
                >
                  Community — One World Hands
                </Link>
              </li>
              <li>
                <Link
                  href="/contribute#sustainability"
                  className="transition-colors hover:text-white"
                >
                  Sustainability &amp; Environment
                </Link>
              </li>
              <li>
                <Link
                  href="/contribute#safety"
                  className="transition-colors hover:text-white"
                >
                  Workplace Safety &amp; Wellbeing
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-semibold text-[#E5C158] transition-colors hover:text-white"
                >
                  B2B &amp; Corporate Inquiries →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-slate-300 sm:flex-row">
          <p>© 2026 Elitebanga Group. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>Dhaka, Bangladesh</span>
            <span className="h-1 w-1 rounded-full bg-[#C59B27]" />
            <span>Governed internally by KoriKhata (কড়িখাঁটি)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
