"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Globe, Mail, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BUSINESS_INFO } from "@/lib/data/business";
import { AppLink, useAppNavigation } from "./NavigationContext";
import BrandLogo from "./BrandLogo";
import MotionPreferenceSelector from "./MotionPreferenceSelector";
import { useLanguage } from "./LanguageContext";
import {
  LUXURY_EASE,
  MagneticAction,
  ScrollProgressBar,
  useDeviceMotionTier,
} from "./motion/MotionPrimitives";

export default function Navbar() {
  const { pathname } = useAppNavigation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const motionCfg = useDeviceMotionTier();
  const { t, language, openLanguageModal, languages } = useLanguage();

  const currentLangObj = languages.find((l) => l.code === language) || languages[0];

  const navLinks = [
    { href: "/", label: t.navHome, index: "01" },
    { href: "/fleet", label: t.navFleet, index: "02" },
    { href: "/services", label: t.navServices, index: "03" },
    { href: "/about", label: t.navAbout, index: "04" },
    { href: "/contact", label: t.navContact, index: "05" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add("drawer-open");
    } else {
      document.body.classList.remove("drawer-open");
    }
    return () => document.body.classList.remove("drawer-open");
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <ScrollProgressBar />

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-zinc-200/90 shadow-xs"
            : "bg-white/98 backdrop-blur-xs border-b border-zinc-200"
        }`}
      >
        <motion.div
          initial={motionCfg.reduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 * motionCfg.durationScale, ease: LUXURY_EASE }}
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8 transition-[height] duration-300 ${
            scrolled ? "h-14 sm:h-16" : "h-14 sm:h-20"
          }`}
        >
          {/* Zone 1: Brand Wordmark Logo */}
          <AppLink
            href="/"
            onClick={() => setMobileOpen(false)}
            aria-label="Juan Transport Services — Home"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 rounded-sm transition-transform duration-200 hover:opacity-90"
          >
            <BrandLogo size="sm" className="origin-left scale-90 sm:scale-100" />
          </AppLink>

          {/* Zone 2: Clean Single-Line Navigation Links (Tablet & Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <AppLink
                  key={item.href}
                  href={item.href}
                  className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 ${
                    active
                      ? "text-zinc-950 font-semibold"
                      : "text-zinc-600 hover:text-zinc-950 editorial-link"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      aria-hidden="true"
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-zinc-950"
                    />
                  )}
                </AppLink>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action & Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Language Selector Trigger */}
            <button
              type="button"
              onClick={openLanguageModal}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 border border-zinc-200 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:border-zinc-950 hover:bg-zinc-50 active:scale-95 transition-all shrink-0 cursor-pointer"
              title={t.navSelectLanguage}
              aria-label={t.navSelectLanguage}
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-600" />
              <span className="text-sm">{currentLangObj?.flag}</span>
              <span className="hidden lg:inline text-xs font-semibold text-zinc-800">
                {currentLangObj?.label}
              </span>
            </button>

            <MagneticAction strength={4} className="hidden sm:inline-block">
              <AppLink
                href="/book"
                className="group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-zinc-950 text-white text-xs sm:text-sm font-semibold tracking-tight rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
              >
                <span>{t.navBookNow}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </AppLink>
            </MagneticAction>

            {/* Compact mobile Book shortcut when < 640px */}
            <AppLink
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="sm:hidden inline-flex items-center gap-1.5 px-3 py-2 min-h-10 bg-zinc-950 text-white text-xs font-semibold rounded-md active:scale-[0.97] transition-transform whitespace-nowrap shrink-0"
            >
              <span>{t.navBookNow}</span>
            </AppLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-zinc-200 text-zinc-950 hover:bg-zinc-100 active:scale-95 transition-all"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Dedicated Mobile Luxury Fullscreen Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: LUXURY_EASE }}
            className="md:hidden fixed inset-0 z-[55] bg-zinc-950 text-white flex flex-col justify-between overflow-y-auto"
          >
            {/* Top Drawer Bar */}
            <div className="px-5 h-16 border-b border-zinc-800/90 flex items-center justify-between shrink-0">
              <div className="bg-white px-2.5 py-1 rounded-sm inline-flex items-center justify-center">
                <BrandLogo size="sm" />
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-md border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-600 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Staggered Links */}
            <nav
              aria-label="Mobile navigation"
              className="px-5 py-8 flex-1 flex flex-col justify-center gap-2"
            >
              <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-500 mb-3">
                Navigation · {BUSINESS_INFO.serviceCoverage}
              </p>

              {navLinks.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={
                      motionCfg.reduced ? false : { opacity: 0, x: -14 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.04 + idx * 0.045,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <AppLink
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-center justify-between px-4 py-3.5 rounded-md border transition-colors ${
                        active
                          ? "bg-white text-zinc-950 border-white font-semibold"
                          : "bg-zinc-900/50 text-zinc-200 border-zinc-800/80 hover:border-zinc-600"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-mono-tabular text-xs ${
                            active ? "text-zinc-500" : "text-zinc-500"
                          }`}
                        >
                          {item.index}
                        </span>
                        <span className="font-display text-lg tracking-tight">
                          {item.label}
                        </span>
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 ${
                          active ? "text-zinc-950" : "text-zinc-500"
                        }`}
                        aria-hidden="true"
                      />
                    </AppLink>
                  </motion.div>
                );
              })}

              <motion.div
                initial={motionCfg.reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: 0.28,
                  ease: LUXURY_EASE,
                }}
                className="pt-5 space-y-2.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openLanguageModal();
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 bg-zinc-900 border border-zinc-800 text-white rounded-md hover:bg-zinc-800 transition-colors"
                >
                  <div className="flex items-center gap-2.5 text-xs font-semibold">
                    <Globe className="w-4 h-4 text-zinc-400" />
                    <span>{t.navSelectLanguage}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                    <span>{currentLangObj?.flag} {currentLangObj?.nativeName}</span>
                  </div>
                </button>

                <AppLink
                  href="/book"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white text-zinc-950 text-sm font-semibold rounded-md active:scale-[0.98] transition-transform"
                >
                  <span>{t.navBookNow}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
              </motion.div>
            </nav>

            {/* Drawer Direct Contact Footer & Motion Preference */}
            <div className="px-5 py-5 border-t border-zinc-800/90 space-y-3 bg-zinc-900/40 shrink-0">
              <MotionPreferenceSelector variant="drawer" />

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-2">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center gap-2 font-mono-tabular font-semibold text-white"
                >
                  <Phone className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.mailtoHref}
                  className="inline-flex items-center gap-2 text-zinc-300"
                >
                  <Mail className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>
              <div className="flex items-center gap-4 text-xs text-zinc-400">
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  <span>Instagram ({BUSINESS_INFO.instagramHandle})</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
