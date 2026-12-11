"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data/business";
import { useLanguage } from "./LanguageContext";
import { AppLink } from "./NavigationContext";
import BrandLogo from "./BrandLogo";
import MotionPreferenceSelector from "./MotionPreferenceSelector";
import {
  BackToTopButton,
  EditorialReveal,
  ExpandingRule,
} from "./motion/MotionPrimitives";

export default function Footer() {
  const { language, t, openLanguageModal, languages } = useLanguage();
  const currentLang = languages.find((l) => l.code === language) || languages[0];

  const footerNavLinks = [
    { href: "/", label: t.navHome },
    { href: "/fleet", label: t.navFleet },
    { href: "/services", label: t.navServices },
    { href: "/about", label: t.navAbout },
    { href: "/book", label: t.navBookNow },
    { href: "/contact", label: t.navContact },
  ];

  return (
    <>
      <footer className="bg-zinc-950 text-zinc-100 border-t border-zinc-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-14">
          {/* Editorial Top Signature Band */}
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="space-y-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
                Chauffeured Mobility · {BUSINESS_INFO.serviceCoverage}
              </p>
              <p className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                {BUSINESS_INFO.shortBrand}
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 tracking-wide">
                {BUSINESS_INFO.tagline}
              </p>
            </div>

            <AppLink
              href="/book"
              className="group inline-flex items-center gap-2.5 px-6 py-3 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-200 active:scale-[0.98] transition-all self-start lg:self-auto whitespace-nowrap"
            >
              <span>{t.navBookNow}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </AppLink>
          </EditorialReveal>

          <ExpandingRule className="bg-zinc-800 mb-12" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand Column */}
            <EditorialReveal delay={0.04} className="lg:col-span-5 space-y-5">
              <AppLink
                href="/"
                className="inline-block bg-white px-3 py-1.5 rounded-sm transition-transform duration-200 hover:opacity-95"
                aria-label="Juan Transport Services — Home"
              >
                <BrandLogo size="md" />
              </AppLink>

              <p className="text-sm leading-relaxed text-zinc-300 max-w-md">
                {BUSINESS_INFO.facebookDescription}
              </p>

              <p className="text-xs text-zinc-400 italic">
                &ldquo;{BUSINESS_INFO.promise}&rdquo;
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="w-3.5 h-3.5 text-zinc-400"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_INFO.displayedLocations.join(" · ")}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.footerCoverage}: {BUSINESS_INFO.serviceCoverage}</span>
              </div>
            </EditorialReveal>

            {/* Navigation Column */}
            <EditorialReveal delay={0.08} className="lg:col-span-2 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {t.footerQuickLinks}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {footerNavLinks.map((link) => (
                  <li key={link.href}>
                    <AppLink
                      href={link.href}
                      className="text-zinc-300 hover:text-white transition-colors editorial-link"
                    >
                      {link.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </EditorialReveal>

            {/* Services Column */}
            <EditorialReveal delay={0.12} className="lg:col-span-2 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {t.navServices}
              </h2>
              <ul className="space-y-2.5 text-sm text-zinc-300">
                <li>
                  <AppLink
                    href="/fleet"
                    className="hover:text-white transition-colors editorial-link"
                  >
                    Sedan &amp; MPV Units
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/fleet"
                    className="hover:text-white transition-colors editorial-link"
                  >
                    Toyota Grandia Tourer
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/fleet"
                    className="hover:text-white transition-colors editorial-link"
                  >
                    Toyota Alphard VIP
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/services"
                    className="hover:text-white transition-colors editorial-link"
                  >
                    {t.corporateTravel}
                  </AppLink>
                </li>
                <li>
                  <AppLink
                    href="/services"
                    className="hover:text-white transition-colors editorial-link"
                  >
                    {t.eventsDelegations}
                  </AppLink>
                </li>
              </ul>
            </EditorialReveal>

            {/* Contact Column */}
            <EditorialReveal delay={0.16} className="lg:col-span-3 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {t.footerContactUs}
              </h2>

              <div className="space-y-2.5 text-sm">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="group flex items-center gap-2 text-white font-semibold font-mono-tabular hover:text-zinc-300 transition-colors"
                >
                  <Phone
                    className="w-4 h-4 text-zinc-400 transition-transform duration-200 group-hover:scale-110 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS_INFO.mailtoHref}
                  className="group flex items-center gap-2 text-zinc-300 hover:text-white transition-colors break-all"
                >
                  <Mail
                    className="w-4 h-4 text-zinc-400 transition-transform duration-200 group-hover:scale-110 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-zinc-300">
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors editorial-link"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors editorial-link"
                >
                  <span>Instagram ({BUSINESS_INFO.instagramHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                Car &amp; van rental with a professional driver. Rates and unit
                availability are confirmed directly upon booking request.
              </p>
            </EditorialReveal>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-zinc-800">
            <MotionPreferenceSelector variant="footer" />
            <button
              type="button"
              onClick={openLanguageModal}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-zinc-300 border border-zinc-700 rounded bg-zinc-900/80 hover:bg-zinc-800 hover:text-white transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>Language: {currentLang.flag} {currentLang.label}</span>
            </button>
          </div>

          <ExpandingRule className="bg-zinc-800 my-6" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400">
            <span>{BUSINESS_INFO.copyright}</span>
            <span>
              Displayed locations:{" "}
              {BUSINESS_INFO.displayedLocations.join(" & ")} · Service Area:{" "}
              {BUSINESS_INFO.serviceCoverage}
            </span>
          </div>
        </div>
      </footer>

      <BackToTopButton />
    </>
  );
}
