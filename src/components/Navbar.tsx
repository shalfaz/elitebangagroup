"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/corporate";
import { GroupLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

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
      className="sticky top-0 z-50 w-full border-b border-[#C59B27]/25 bg-[#0B2240] shadow-md shadow-[#0B2240]/20"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 md:h-24 lg:px-8">
        {/* Far Left: Golden Brand Logo */}
        <Link
          href="/"
          className="shrink-0 py-1 focus:outline-none"
          onClick={() => {
            setActiveDropdown(null);
            setMobileOpen(false);
          }}
        >
          <GroupLogo size="nav" />
        </Link>

        {/* Far Right: Single-Line Horizontal Desktop Navigation */}
        <nav
          aria-label="Primary Corporate Navigation"
          className="hidden lg:flex lg:items-center lg:gap-6 xl:gap-8"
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
                  className={`whitespace-nowrap py-2 text-sm font-semibold tracking-tight transition-colors ${
                    active
                      ? "text-[#D4AF37]"
                      : "text-white/90 hover:text-[#D4AF37]"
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
                <Link
                  href={item.href}
                  onClick={() => setActiveDropdown(null)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold tracking-tight transition-colors ${
                    active || isOpen
                      ? "text-[#D4AF37]"
                      : "text-white/90 hover:text-[#D4AF37]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-[#D4AF37]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </Link>

                {/* Minimal Title-Only Dropdown strictly left-0 beneath its own trigger */}
                {isOpen && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-60 rounded-xl border border-[#C59B27]/25 bg-[#0B2240] py-1.5 shadow-2xl shadow-black/40">
                      {item.dropdown?.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block px-4 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-[#D4AF37]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#C59B27]/25 bg-[#0B2240] px-4 pb-6 pt-3 shadow-2xl lg:hidden">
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
                        ? "bg-white/10 text-[#D4AF37]"
                        : "text-white/90 hover:bg-white/5 hover:text-[#D4AF37]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between rounded-lg hover:bg-white/5">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex-1 px-3.5 py-2.5 text-sm font-semibold ${
                        active ? "text-[#D4AF37]" : "text-white/90"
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
                      className="p-2.5 text-white/75 hover:text-[#D4AF37]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isExpanded ? "rotate-180 text-[#D4AF37]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="mt-1 ml-3 space-y-0.5 border-l border-[#D4AF37]/40 pl-3">
                      {item.dropdown?.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-[#D4AF37]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
