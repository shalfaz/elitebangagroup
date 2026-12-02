"use client";

import { useState } from "react";
import Image from "next/image";

interface GroupLogoProps {
  /** Use "dark" for always-dark surfaces like the Footer, or "auto" for theme-aware Navbar */
  variant?: "auto" | "dark";
}

function CrestFallback({ forceDark }: { forceDark?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border shadow-xs ${
          forceDark
            ? "border-[#D4AF37]/40 bg-[#111827]"
            : "border-[#C59B27]/40 bg-[#0B1120] dark:border-[#D4AF37]/40 dark:bg-[#111827]"
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Royal Shield & E Monogram */}
          <path
            d="M18 3L30 7.5V17.5C30 24.8 24.9 30.8 18 33C11.1 30.8 6 24.8 6 17.5V7.5L18 3Z"
            stroke="#D4AF37"
            strokeWidth="1.75"
          />
          <path
            d="M12.5 11.5H23.5V14.2H15.7V16.6H22V19.2H15.7V21.8H23.5V24.5H12.5V11.5Z"
            fill="#D4AF37"
          />
        </svg>
      </span>
      <div className="flex flex-col">
        <span
          className={`font-heading text-base font-extrabold tracking-tight leading-none ${
            forceDark ? "text-white" : "text-[#0B1120] dark:text-white"
          }`}
        >
          ELITEBANGA
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.24em] uppercase leading-none ${
            forceDark
              ? "text-[#D4AF37]"
              : "text-[#926F12] dark:text-[#D4AF37]"
          }`}
        >
          Group of Companies
        </span>
      </div>
    </div>
  );
}

export function GroupLogo({ variant = "auto" }: GroupLogoProps) {
  const [lightError, setLightError] = useState(false);
  const [darkError, setDarkError] = useState(false);

  if (variant === "dark") {
    if (darkError) {
      return <CrestFallback forceDark />;
    }
    return (
      <div className="relative flex h-10 items-center">
        <Image
          src="/logos/elitebanga-dark.png"
          alt="Elitebanga Group"
          width={180}
          height={42}
          unoptimized
          priority
          onError={() => setDarkError(true)}
          className="h-10 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-10 items-center">
      {/* Light mode logo */}
      <div className="block dark:hidden">
        {lightError ? (
          <CrestFallback />
        ) : (
          <Image
            src="/logos/elitebanga-light.png"
            alt="Elitebanga Group"
            width={180}
            height={42}
            unoptimized
            priority
            onError={() => setLightError(true)}
            className="h-10 w-auto object-contain"
          />
        )}
      </div>

      {/* Dark mode logo */}
      <div className="hidden dark:block">
        {darkError ? (
          <CrestFallback forceDark />
        ) : (
          <Image
            src="/logos/elitebanga-dark.png"
            alt="Elitebanga Group"
            width={180}
            height={42}
            unoptimized
            priority
            onError={() => setDarkError(true)}
            className="h-10 w-auto object-contain"
          />
        )}
      </div>
    </div>
  );
}

interface SubsidiaryLogoProps {
  src: string;
  alt: string;
  monogram: string;
  size?: "sm" | "md" | "lg";
}

export function SubsidiaryLogo({
  src,
  alt,
  monogram,
  size = "md",
}: SubsidiaryLogoProps) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === "sm"
      ? { box: "h-11 w-11", img: 36, text: "text-xs" }
      : size === "lg"
      ? { box: "h-16 w-16", img: 52, text: "text-base" }
      : { box: "h-13 w-13", img: 44, text: "text-sm" };

  if (failed) {
    return (
      <div
        className={`flex ${dims.box} shrink-0 items-center justify-center rounded-xl border border-[#C59B27]/35 bg-[#0B1120] font-heading ${dims.text} font-extrabold tracking-wider text-[#D4AF37] shadow-xs dark:border-[#D4AF37]/30 dark:bg-[#090D16]`}
        aria-label={alt}
      >
        {monogram}
      </div>
    );
  }

  return (
    <div
      className={`flex ${dims.box} shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs dark:border-amber-500/20 dark:bg-[#090D16]`}
    >
      <Image
        src={src}
        alt={alt}
        width={dims.img}
        height={dims.img}
        unoptimized
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
