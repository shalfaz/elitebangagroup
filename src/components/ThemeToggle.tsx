"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const toggleTheme = () => {
    const isCurrentlyDark = document.documentElement.classList.contains("dark");
    const nextDark = !isCurrentlyDark;
    if (nextDark) {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("elitebanga-theme", "dark");
      } catch {
        // Ignore storage errors
      }
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("elitebanga-theme", "light");
      } catch {
        // Ignore storage errors
      }
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle light / dark mode"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0B1120] transition-colors hover:border-[#C59B27]/60 hover:bg-slate-50 hover:text-[#C59B27] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] dark:border-amber-500/25 dark:bg-[#111827] dark:text-[#D4AF37] dark:hover:border-[#D4AF37]/60 dark:hover:bg-slate-800"
    >
      <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
    </button>
  );
}
