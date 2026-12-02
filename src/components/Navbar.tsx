"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/corporate";
import { GroupLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 ${
        scrolled
          ? "border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md dark:border-amber-500/20 dark:bg-[#090D16]/95"
          : "border-slate-200/70 bg-white/95 backdrop-blur-sm dark:border-amber-500/15 dark:bg-[#090D16]/95"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Theme-Aware Brand Logo */}
        <Link
          href="/"
          className="focus:outline-none"
          onClick={() => {
            setActiveDropdown(null);
            setMobileOpen(false);
          }}
        >
          <GroupLogo variant="auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Corporate Navigation"
          className="hidden xl:flex xl:items-center xl:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const hasDropdown = Boolean(item.dropdown?.length);
            const isOpen = activeDropdown === item.label;
            const active = isRouteActive(item.href);

            if (!hasDropdown) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setActiveDropdown(null)}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#C59B27]/12 font-semibold text-[#926F12] dark:bg-[#D4AF37]/15 dark:text-[#D4AF37]"
                      : "text-slate-700 hover:bg-slate-100/80 hover:text-[#0B1120] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-[#D4AF37]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={() => setActiveDropdown(null)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                      active || isOpen
                        ? "bg-[#C59B27]/12 font-semibold text-[#926F12] dark:bg-[#D4AF37]/15 dark:text-[#D4AF37]"
                        : "text-slate-700 hover:bg-slate-100/80 hover:text-[#0B1120] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-[#D4AF37]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Mega-Menu Dropdown Panel */}
                {isOpen && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[460px] rounded-xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/10 dark:border-amber-500/20 dark:bg-[#111827] dark:shadow-black/50">
                      <div className="mb-2 flex items-center justify-between border-b border-slate-100 px-3 pb-2.5 dark:border-slate-800">
                        <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          {item.label}
                        </span>
                        <Link
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="text-xs font-semibold text-[#926F12] hover:underline dark:text-[#D4AF37]"
                        >
                          View All →
                        </Link>
                      </div>
                      <div className="grid grid-cols-1 gap-1">
                        {item.dropdown?.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setActiveDropdown(null)}
                            className="group/item flex flex-col rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/70"
                          >
                            <span className="text-sm font-semibold text-[#0B1120] group-hover/item:text-[#926F12] dark:text-slate-100 dark:group-hover/item:text-[#D4AF37]">
                              {sub.label}
                            </span>
                            <span className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                              {sub.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle + Partner CTA + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#0B1120] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] focus-visible:ring-offset-2 dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
          >
            <span>Partner With Us</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B1120] hover:bg-slate-50 xl:hidden dark:border-amber-500/25 dark:bg-[#111827] dark:text-slate-200"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-xl xl:hidden dark:border-amber-500/20 dark:bg-[#090D16]">
          <div className="mx-auto max-w-7xl space-y-1">
            {NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const isExpanded = mobileAccordion === item.label;
              const active = isRouteActive(item.href);

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#C59B27]/12 text-[#926F12] dark:bg-[#D4AF37]/15 dark:text-[#D4AF37]"
                        : "text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex-1 px-3.5 py-2.5 text-sm font-semibold ${
                        active
                          ? "text-[#926F12] dark:text-[#D4AF37]"
                          : "text-slate-800 dark:text-slate-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion(isExpanded ? null : item.label)
                      }
                      aria-label={`Toggle ${item.label} submenu`}
                      className="p-2.5 text-slate-500 dark:text-slate-400"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="mt-1 ml-3 space-y-1 border-l-2 border-[#C59B27]/40 pl-3 dark:border-[#D4AF37]/40">
                      {item.dropdown?.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-[#926F12] dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-[#D4AF37]"
                        >
                          <div className="font-medium">{sub.label}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {sub.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1120] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1E293B] dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
              >
                <span>Partner With Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
