"use client";

import { useState } from "react";
import Image from "next/image";

interface GroupLogoProps {
  size?: "nav" | "footer";
}

export function GroupLogo({ size = "nav" }: GroupLogoProps) {
  const heightClass = size === "footer" ? "h-14 sm:h-16" : "h-11 md:h-15";

  return (
    <div className="flex shrink-0 items-center">
      <Image
        src="/logos/ebg_logo.png"
        alt="Elitebanga Group"
        width={200}
        height={80}
        priority
        unoptimized
        className={`${heightClass} w-auto object-contain`}
      />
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
        className={`flex ${dims.box} shrink-0 items-center justify-center rounded-xl border border-[#C59B27]/35 bg-[#0B2240] font-heading ${dims.text} font-extrabold tracking-wider text-[#E5C158] shadow-xs`}
        aria-label={alt}
      >
        {monogram}
      </div>
    );
  }

  return (
    <div
      className={`flex ${dims.box} shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xs`}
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
