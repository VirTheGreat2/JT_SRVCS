"use client";

import React from "react";
import { BUSINESS_INFO } from "@/lib/data/business";
import {
  EditorialLineReveal,
  EditorialReveal,
  ExpandingRule,
} from "./motion/MotionPrimitives";

export default function BibleVerseSection({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const isDark = tone === "dark";

  return (
    <section
      aria-label="Company Guiding Quotation — Philippians 4:13"
      className={`relative overflow-hidden border-b ${
        isDark
          ? "bg-zinc-950 text-white border-zinc-800"
          : "bg-zinc-50 text-zinc-950 border-zinc-200"
      }`}
    >
      {/* Subtle Architectural Radial Luminance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 0%, rgba(9,9,11,0) 68%)"
            : "radial-gradient(circle at 50% 50%, rgba(9,9,11,0.04) 0%, rgba(250,250,250,0) 68%)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center space-y-8">
        <EditorialReveal className="flex items-center justify-center">
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.26em] ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            Guiding Inspiration · {BUSINESS_INFO.shortBrand}
          </span>
        </EditorialReveal>

        <div className="max-w-xs mx-auto">
          <ExpandingRule
            origin="center"
            className={isDark ? "bg-zinc-700" : "bg-zinc-300"}
          />
        </div>

        <blockquote className="space-y-6">
          <p className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold italic tracking-tight leading-[1.22] text-balance-head">
            <EditorialLineReveal delay={0.05}>
              &ldquo;I can do all things through him
            </EditorialLineReveal>
            <EditorialLineReveal delay={0.14}>
              who strengthens me.&rdquo;
            </EditorialLineReveal>
          </p>

          <EditorialReveal delay={0.24}>
            <footer className="space-y-1.5">
              <cite
                className={`not-italic block font-mono-tabular text-xs sm:text-sm font-semibold tracking-[0.32em] uppercase ${
                  isDark ? "text-zinc-200" : "text-zinc-900"
                }`}
              >
                Philippians 4:13
              </cite>
              <p
                className={`text-[11px] ${
                  isDark ? "text-zinc-500" : "text-zinc-500"
                }`}
              >
                Featured on the official Juan Transport Services profile
              </p>
            </footer>
          </EditorialReveal>
        </blockquote>

        <div className="max-w-xs mx-auto">
          <ExpandingRule
            origin="center"
            delay={0.28}
            className={isDark ? "bg-zinc-800" : "bg-zinc-300"}
          />
        </div>
      </div>
    </section>
  );
}
