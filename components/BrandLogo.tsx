"use client";

import React from "react";
import Image from "next/image";
import { BUSINESS_INFO } from "@/lib/data/business";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "w-[144px] h-[44px]",
  md: "w-[172px] h-[52px]",
  lg: "w-[240px] h-[74px]",
};

const IMG_SIZE_CLASSES = {
  sm: "w-[162px] h-[162px]",
  md: "w-[192px] h-[192px]",
  lg: "w-[268px] h-[268px]",
};

/**
 * Frames the square JT Srvcs. JPG logo cleanly so the horizontal wordmark
 * renders at crisp, natural proportions without shrinking inside extra vertical whitespace.
 */
export default function BrandLogo({
  size = "sm",
  className = "",
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden bg-white select-none shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      <Image
        src={BUSINESS_INFO.assets.logo}
        alt="JT Srvcs. — Juan Transport Services"
        width={400}
        height={400}
        priority={size === "sm"}
        className={`max-w-none object-contain ${IMG_SIZE_CLASSES[size]}`}
        referrerPolicy="no-referrer"
      />
    </span>
  );
}
