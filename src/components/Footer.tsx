import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GroupLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#090D16] text-slate-300 dark:border-amber-500/20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <GroupLogo variant="dark" />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400 text-justify">
              A diversified Bangladeshi business conglomerate uniting local
              heritage with modern FMCG, cross-border commerce, proprietary
              financial technology, and community stewardship.
            </p>
          </div>

          {/* Corporate Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold tracking-wider text-[#D4AF37] uppercase">
              Corporate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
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
                <Link href="/media" className="transition-colors hover:text-white">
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
            <h3 className="font-heading text-xs font-bold tracking-wider text-[#D4AF37] uppercase">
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
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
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
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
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
            <h3 className="font-heading text-xs font-bold tracking-wider text-[#D4AF37] uppercase">
              Impact &amp; Inquiries
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://one-world-hands.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>One World Hands (CSR)</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                </a>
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
                  href="/contribute#wellbeing"
                  className="transition-colors hover:text-white"
                >
                  Workplace Safety &amp; Wellbeing
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-semibold text-[#D4AF37] transition-colors hover:text-[#E5C158]"
                >
                  B2B &amp; Corporate Inquiries →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 Elitebanga Group. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>Dhaka, Bangladesh</span>
            <span className="h-1 w-1 rounded-full bg-[#D4AF37]" />
            <span>Governed internally by KoriKhata (কড়িখাঁটি)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
