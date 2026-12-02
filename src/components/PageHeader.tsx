import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageHeader({
  badge,
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/90 bg-[#F8FAFC] py-16 sm:py-20 dark:border-amber-500/15 dark:bg-[#0B101D]">
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-75"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#C59B27]/10 blur-3xl dark:bg-[#D4AF37]/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#0B1120] dark:hover:text-[#D4AF37]"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#926F12] dark:text-[#D4AF37]">
            {breadcrumb}
          </span>
        </nav>

        <span className="corporate-badge-gold">{badge}</span>

        <h1 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl lg:text-5xl dark:text-white">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300 text-justify">
          {description}
        </p>
      </div>
    </section>
  );
}
