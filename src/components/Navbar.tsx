"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { SUBSIDIARIES } from "@/data/corporate";
import { GroupLogo } from "./BrandLogo";

function LanguagePill() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex shrink-0 items-center rounded-full border border-[#C59B27]/45 bg-[#081A33] p-0.5 text-[11px] font-bold tracking-wide"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          lang === "en"
            ? "bg-[#C59B27] text-[#0B2240]"
            : "text-white/80 hover:text-white"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("bn")}
        aria-pressed={lang === "bn"}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          lang === "bn"
            ? "bg-[#C59B27] text-[#0B2240]"
            : "text-white/80 hover:text-white"
        }`}
      >
        বাং
      </button>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const navItems = [
    { key: "home", label: t.nav.home, href: "/" },
    {
      key: "about",
      label: t.nav.about,
      href: "/about",
      dropdown: [
        { label: t.nav.aboutSub.whoWeAre, href: "/about#who-we-are" },
        { label: t.nav.aboutSub.vision, href: "/about#vision" },
        { label: t.nav.aboutSub.coreFocus, href: "/about#core-focus" },
        { label: t.nav.aboutSub.leadership, href: "/about#leadership" },
        { label: t.nav.aboutSub.milestones, href: "/about#milestones" },
      ],
    },
    {
      key: "businesses",
      label: t.nav.businesses,
      href: "/businesses",
      dropdown: SUBSIDIARIES.map((subsidiary) => ({
        label:
          lang === "bn" ? subsidiary.companyNameBn : subsidiary.companyName,
        href: `/businesses/${subsidiary.slug}`,
      })),
    },
    {
      key: "contribute",
      label: t.nav.contribute,
      href: "/contribute",
      dropdown: [
        { label: t.nav.contributeSub.community, href: "/contribute#community" },
        {
          label: t.nav.contributeSub.sustainability,
          href: "/contribute#sustainability",
        },
        { label: t.nav.contributeSub.safety, href: "/contribute#safety" },
      ],
    },
    { key: "media", label: t.nav.media, href: "/media" },
    { key: "careers", label: t.nav.careers, href: "/careers" },
    { key: "contact", label: t.nav.contact, href: "/contact" },
  ];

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

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileAccordion(null);
  };

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-50 w-full border-b border-[#C59B27]/25 bg-[#0B2240] shadow-md shadow-[#0B2240]/25"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-20 lg:px-8">
        {/* Far Left: Golden Brand Logo */}
        <Link
          href="/"
          className="shrink-0 py-1 focus:outline-none"
          onClick={() => {
            setActiveDropdown(null);
            closeMobileMenu();
          }}
        >
          <GroupLogo size="nav" />
        </Link>

        {/* Desktop Single-Line Navigation + EN|বাং Switcher */}
        <div className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-7">
          <nav
            aria-label="Primary Corporate Navigation"
            className="flex items-center gap-5 xl:gap-7"
          >
            {navItems.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const isOpen = activeDropdown === item.key;
              const active = isRouteActive(item.href);

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setActiveDropdown(null)}
                    className={`whitespace-nowrap py-2 text-sm font-semibold leading-snug tracking-tight transition-colors ${
                      lang === "bn" ? "text-[13.5px]" : ""
                    } ${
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
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.key)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setActiveDropdown(null)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap py-2 text-sm font-semibold leading-snug tracking-tight transition-colors ${
                      lang === "bn" ? "text-[13.5px]" : ""
                    } ${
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
                            key={sub.href}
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

          <LanguagePill />
        </div>

        {/* Mobile Right Actions: EN|বাং Pill + Hamburger */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <LanguagePill />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] active:bg-white/10"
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
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#C59B27]/25 bg-[#0B2240] px-4 pb-6 pt-3 shadow-2xl md:max-h-[calc(100vh-5rem)] lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1">
            {navItems.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const isExpanded = mobileAccordion === item.key;
              const active = isRouteActive(item.href);

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className={`block rounded-lg px-4 py-3.5 text-sm font-semibold transition-colors ${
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
                <div key={item.key} className="rounded-lg">
                  <div className="flex items-center justify-between rounded-lg hover:bg-white/5">
                    <Link
                      href={item.href}
                      onClick={closeMobileMenu}
                      className={`flex-1 px-4 py-3.5 text-sm font-semibold ${
                        active ? "text-[#D4AF37]" : "text-white/90"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileAccordion(isExpanded ? null : item.key)
                      }
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-white/80 hover:text-[#D4AF37]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-[#D4AF37]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="mt-1 ml-4 space-y-0.5 border-l-2 border-[#D4AF37]/45 pl-3">
                      {item.dropdown?.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={closeMobileMenu}
                          className="block rounded-md px-4 py-3 text-sm font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-[#D4AF37]"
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
