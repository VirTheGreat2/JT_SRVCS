"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data/business";
import { AppLink } from "./NavigationContext";
import BrandLogo from "./BrandLogo";
import BibleVerseSection from "./BibleVerseSection";
import {
  ClipImageReveal,
  EditorialLineReveal,
  EditorialReveal,
  ExpandingRule,
  ParallaxFrame,
} from "./motion/MotionPrimitives";

export default function AboutSection() {
  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <EditorialReveal immediate>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
                About {BUSINESS_INFO.name}
              </p>
            </EditorialReveal>

            <h1 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-tight leading-[1.08] text-balance-head">
              <EditorialLineReveal immediate delay={0.08}>
                Chauffeured Mobility Built on
              </EditorialLineReveal>
              <EditorialLineReveal immediate delay={0.16}>
                Comfort, Safety &amp; Trust
              </EditorialLineReveal>
            </h1>

            <ExpandingRule immediate delay={0.22} className="bg-zinc-800 max-w-lg" />

            <EditorialReveal immediate delay={0.26} className="space-y-2">
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                {BUSINESS_INFO.facebookDescription}
              </p>
              <p className="text-xs tracking-wide text-zinc-400">
                {BUSINESS_INFO.tagline}
              </p>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-5">
            <ClipImageReveal
              immediate
              delay={0.18}
              className="bg-white px-6 py-10 border border-zinc-800 flex items-center justify-center"
            >
              <BrandLogo size="lg" />
            </ClipImageReveal>
          </div>
        </div>
      </section>

      {/* Banner & Promise Editorial Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <ClipImageReveal className="border border-zinc-200 bg-zinc-950 aspect-[16/9]">
              <ParallaxFrame offset={18} className="w-full h-full">
                <Image
                  src={BUSINESS_INFO.assets.banner}
                  alt="Juan Transport Services — Monochrome passenger van interior dashboard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </ParallaxFrame>
            </ClipImageReveal>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <EditorialReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  Our Company Promise
                </p>
              </EditorialReveal>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance-head">
                <EditorialLineReveal delay={0.05}>
                  {BUSINESS_INFO.promise}
                </EditorialLineReveal>
              </h2>
            </div>

            <ExpandingRule className="bg-zinc-200" />

            <EditorialReveal delay={0.1}>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {BUSINESS_INFO.name} ({BUSINESS_INFO.shortBrand}) operates
                exclusively as a car and van rental provider with a professional
                driver. Rather than placing navigation, city traffic, or
                parking on our passengers, every trip is handled by a dedicated
                driver across {BUSINESS_INFO.serviceCoverage}.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.16}>
              <blockquote className="p-5 sm:p-6 bg-zinc-50 border border-zinc-200 space-y-1.5">
                <p className="font-display text-base sm:text-lg font-medium italic text-zinc-900">
                  &ldquo;{BUSINESS_INFO.quotation}&rdquo;
                </p>
                <footer className="text-xs text-zinc-500">
                  Company quotation displayed on the official Juan Transport
                  Services profile
                </footer>
              </blockquote>
            </EditorialReveal>
          </div>
        </div>

        {/* Who We Serve */}
        <div className="border-t border-zinc-200 pt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <EditorialReveal
              delay={0.02}
              className="border border-zinc-200 p-6 space-y-3 hover:border-zinc-950 transition-colors"
            >
              <Users className="w-5 h-5 text-zinc-900" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-zinc-950">
                Individuals &amp; Families
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Day tours, overnight trips, weekend getaways, airport transfers,
                and bridal car transport across NCR &amp; Luzon with reliable
                professional drivers.
              </p>
            </EditorialReveal>

            <EditorialReveal
              delay={0.08}
              className="border border-zinc-200 p-6 space-y-3 hover:border-zinc-950 transition-colors"
            >
              <FileCheck2
                className="w-5 h-5 text-zinc-900"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-bold text-zinc-950">
                Corporate &amp; Group Travel
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Positioned for corporate service, executive VIP transfers,
                company events, and team building—DTI &amp; BIR registered with
                official Sales Invoices.
              </p>
            </EditorialReveal>

            <EditorialReveal
              delay={0.14}
              className="border border-zinc-200 p-6 space-y-3 hover:border-zinc-950 transition-colors"
            >
              <MapPin className="w-5 h-5 text-zinc-900" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-zinc-950">
                Regional Bases &amp; Coverage
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Serving routes across {BUSINESS_INFO.serviceCoverage}, with
                displayed service locations in{" "}
                {BUSINESS_INFO.displayedLocations.join(" and ")}.
              </p>
            </EditorialReveal>
          </div>
        </div>

        {/* Company Bible Verse Presentation */}
        <BibleVerseSection tone="dark" />

        {/* Official Facebook Verification Invite + CTA */}
        <EditorialReveal className="bg-zinc-950 text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
              <ShieldCheck
                className="w-4 h-4 text-zinc-300"
                aria-hidden="true"
              />
              <span>Verify Updates Directly</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Follow Juan Transport Services on Facebook
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              View official company announcements and posts directly on our
              Facebook page, or submit a booking request to check vehicle
              availability and rates.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 border border-zinc-700 text-white text-xs sm:text-sm font-semibold rounded-md hover:border-white transition-colors whitespace-nowrap"
            >
              <span>Visit Facebook Page</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <AppLink
              href="/book"
              className="group inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-200 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span>Book Now</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </AppLink>
          </div>
        </EditorialReveal>
      </section>
    </div>
  );
}
