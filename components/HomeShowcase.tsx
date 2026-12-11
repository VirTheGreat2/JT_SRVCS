"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CalendarRange,
  Compass,
  FileCheck2,
  Heart,
  Mail,
  MapPin,
  Moon,
  Phone,
  Plane,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { BUSINESS_INFO, WHY_CHOOSE_ITEMS } from "@/lib/data/business";
import { FLEET_ENTRIES, type FleetUnitEntry } from "@/lib/data/fleet";
import {
  TRANSPORT_SERVICES,
  type ServiceIconName,
} from "@/lib/data/services";
import { useBookingNavigation } from "./InquiryContext";
import { AppLink } from "./NavigationContext";
import BrandLogo from "./BrandLogo";
import VehicleCard from "./VehicleCard";
import VehicleDetailModal from "./VehicleDetailModal";
import BibleVerseSection from "./BibleVerseSection";
import MobileFleetCarousel from "./MobileFleetCarousel";
import { getFleetVisualAsset } from "./fleetImages";
import {
  ClipImageReveal,
  EditorialLineReveal,
  EditorialReveal,
  ExpandingRule,
  LUXURY_EASE,
  MagneticAction,
  ParallaxFrame,
  PerspectiveStage,
  useDeviceMotionTier,
} from "./motion/MotionPrimitives";

function ServiceIconSmall({ name }: { name: ServiceIconName }) {
  const cls =
    "w-4 h-4 text-zinc-900 transition-transform duration-300 group-hover:scale-110";
  switch (name) {
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "moon":
      return <Moon className={cls} aria-hidden="true" />;
    case "calendar-range":
      return <CalendarRange className={cls} aria-hidden="true" />;
    case "map-pin":
      return <MapPin className={cls} aria-hidden="true" />;
    case "plane":
      return <Plane className={cls} aria-hidden="true" />;
    case "sun":
      return <Sun className={cls} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={cls} aria-hidden="true" />;
    case "heart":
      return <Heart className={cls} aria-hidden="true" />;
  }
}

export default function HomeShowcase() {
  const { goToBooking } = useBookingNavigation();
  const [detailVehicle, setDetailVehicle] = useState<FleetUnitEntry | null>(
    null
  );
  const motionCfg = useDeviceMotionTier();

  const featuredModels = FLEET_ENTRIES.filter(
    (entry) => !entry.isGeneralCategoryInquiry
  );
  const additionalCategories = FLEET_ENTRIES.filter(
    (entry) => entry.isGeneralCategoryInquiry
  );

  const [spotlightId, setSpotlightId] = useState<string>(
    featuredModels[0]?.id || "toyota-alphard-executive-lounge"
  );

  const spotlightVehicle =
    featuredModels.find((v) => v.id === spotlightId) ?? featuredModels[0];
  const spotlightAsset = getFleetVisualAsset(spotlightVehicle);

  return (
    <div className="bg-white text-zinc-950">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative bg-zinc-950 text-white border-b border-zinc-800 overflow-hidden">
        {/* Subtle Architectural Grid Accent Lines (Desktop/Tablet) */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:py-16 lg:py-20">
          {/* Top Editorial Bar */}
          <motion.div
            initial={motionCfg.reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45 * motionCfg.durationScale,
              ease: LUXURY_EASE,
            }}
            className="hidden sm:flex flex-wrap items-center justify-between gap-4 pb-6 sm:pb-8"
          >
            <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase text-zinc-400">
              <span className="text-zinc-200 font-semibold">
                {BUSINESS_INFO.shortBrand}
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                /
              </span>
              <span>Chauffeured Fleet · {BUSINESS_INFO.serviceCoverage}</span>
            </div>

            <a
              href={BUSINESS_INFO.telHref}
              className="inline-flex items-center gap-2 text-xs font-mono-tabular text-zinc-300 hover:text-white transition-colors editorial-link"
            >
              <Phone className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </motion.div>

          <ExpandingRule immediate delay={0.08} className="hidden sm:block bg-zinc-800 mb-8 sm:mb-12" />

          {/* Split Editorial Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-7">
              <div className="space-y-5 sm:space-y-6">
                <h1 className="font-display text-[clamp(2.25rem,5vw,4.1rem)] font-extrabold tracking-tight leading-[1.03] text-balance-head">
                  <EditorialLineReveal immediate delay={0.12}>
                    Your Journey,
                  </EditorialLineReveal>
                  <EditorialLineReveal immediate delay={0.2}>
                    Our Commitment.
                  </EditorialLineReveal>
                </h1>

                <EditorialReveal immediate delay={0.28}>
                  <p className="text-xs sm:text-sm md:text-base font-medium text-zinc-200 tracking-wide">
                    {BUSINESS_INFO.tagline}
                  </p>
                </EditorialReveal>

                <EditorialReveal immediate delay={0.34}>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
                    Premier provider of corporate service, tours, and airport
                    transfers across Metro Manila and Luzon. Travel comfortably
                    with a dedicated professional driver—never self-drive.
                  </p>
                </EditorialReveal>
              </div>

              <EditorialReveal
                immediate
                delay={0.42}
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1"
              >
                <MagneticAction strength={5} className="sm:inline-block">
                  <AppLink
                    href="/book"
                    className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-200 active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    <span>Book Now</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </AppLink>
                </MagneticAction>

                <AppLink
                  href="/fleet"
                  className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 border border-zinc-700 text-white text-xs sm:text-sm font-semibold rounded-md hover:border-white hover:bg-white/5 active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <span>Explore Our Fleet</span>
                  <ArrowRight
                    className="w-4 h-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                    aria-hidden="true"
                  />
                </AppLink>
              </EditorialReveal>
            </div>

            {/* Right Framed Banner Image (Masked + Subtle Desktop Scroll Parallax) */}
            <div className="lg:col-span-6 flex items-stretch">
              <ClipImageReveal
                immediate
                delay={0.18}
                className="w-full min-h-[220px] sm:min-h-[340px] lg:min-h-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto bg-zinc-900 border border-zinc-800"
              >
                <ParallaxFrame offset={18} className="w-full h-full">
                  <Image
                    src={BUSINESS_INFO.assets.banner}
                    alt="Juan Transport Services — Monochrome Toyota van cockpit with JT Srvcs. branding"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </ParallaxFrame>

                {/* Measured Dark Edge Scrim + Corner Caption */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zinc-950/80 via-zinc-950/30 to-transparent"
                />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] text-zinc-300 font-mono-tabular">
                  <span>JT Srvcs. Executive Cockpit</span>
                  <span>Driver Included</span>
                </div>
              </ClipImageReveal>
            </div>
          </div>

          {/* 4-Column Anchor Bar & Scroll Cue */}
          <div className="mt-10 sm:mt-12 pt-8 border-t border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 text-xs">
            <EditorialReveal immediate delay={0.44} className="space-y-1">
              <p className="text-zinc-400 uppercase tracking-wider text-[11px]">
                Service Model
              </p>
              <p className="text-sm font-semibold text-white">
                With Professional Driver
              </p>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.48} className="space-y-1">
              <p className="text-zinc-400 uppercase tracking-wider text-[11px]">
                Documentation
              </p>
              <p className="text-sm font-semibold text-white">
                DTI & BIR · Official Sales Invoices
              </p>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.52} className="space-y-1">
              <p className="text-zinc-400 uppercase tracking-wider text-[11px]">
                Coverage & Bases
              </p>
              <p className="text-sm font-semibold text-white">
                NCR & Luzon (Laguna · QC)
              </p>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.56} className="space-y-1">
              <p className="text-zinc-400 uppercase tracking-wider text-[11px]">
                Direct Booking Line
              </p>
              <a
                href={BUSINESS_INFO.telHref}
                className="inline-block text-sm font-semibold text-white font-mono-tabular hover:underline"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </EditorialReveal>
          </div>

          {/* Subtle Scroll Cue */}
          {!motionCfg.reduced && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="hidden sm:flex items-center justify-end gap-2 pt-6 text-[11px] tracking-widest uppercase text-zinc-500"
            >
              <span>Scroll to explore</span>
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.span>
            </motion.div>
          )}
        </div>
      </section>

      {/* SECTION A: COMPANY INTRODUCTION (EDITORIAL STYLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-zinc-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-4">
            <ClipImageReveal className="border border-zinc-200 bg-zinc-50 px-6 py-10 flex flex-col items-center justify-center gap-4">
              <div className="bg-white border border-zinc-200 px-5 py-4 shadow-xs">
                <BrandLogo size="lg" />
              </div>
              <p className="text-[11px] font-mono-tabular uppercase tracking-widest text-zinc-500">
                DTI & BIR Registered
              </p>
            </ClipImageReveal>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <EditorialReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Official Business Identity · {BUSINESS_INFO.shortBrand}
              </p>
            </EditorialReveal>

            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.12] text-zinc-950 text-balance-head">
              <EditorialLineReveal delay={0.05}>
                Chauffeured Cars & Vans Tailored for
              </EditorialLineReveal>
              <EditorialLineReveal delay={0.14}>
                Individuals, Families, and Businesses
              </EditorialLineReveal>
            </h2>

            <ExpandingRule delay={0.18} className="bg-zinc-200" />

            <EditorialReveal delay={0.22}>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
                {BUSINESS_INFO.facebookDescription} Every vehicle reservation is
                assigned with a professional driver so you travel with peace of
                mind across {BUSINESS_INFO.serviceCoverage}.
              </p>
            </EditorialReveal>

            <EditorialReveal
              delay={0.28}
              className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <p className="text-xs sm:text-sm font-medium text-zinc-900">
                {BUSINESS_INFO.promise}
              </p>
              <AppLink
                href="/about"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 editorial-link self-start sm:self-auto whitespace-nowrap"
              >
                <span>Read About Us</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </AppLink>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* SECTION B: OUR FLEET (INTERACTIVE SHOWCASE + LINEUP) */}
      <section className="bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <EditorialReveal className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Our Fleet Lineup
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
                Vehicles Operated With a Professional Driver
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.08}>
              <AppLink
                href="/fleet"
                className="group inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-950 text-white text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all self-start md:self-auto whitespace-nowrap"
              >
                <span>Explore Full Fleet (7 Categories)</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </AppLink>
            </EditorialReveal>
          </div>

          {/* Flagship Spotlight Stage with Desktop 3D Perspective Tilt */}
          <PerspectiveStage className="w-full">
            <EditorialReveal className="bg-zinc-950 text-white border border-zinc-800 overflow-hidden">
              {/* Switcher Tabs */}
              <div className="border-b border-zinc-800 px-4 sm:px-6 pt-4 pb-3 flex items-center gap-2 overflow-x-auto hide-scrollbar">
                {featuredModels.map((item) => {
                  const active = spotlightVehicle.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSpotlightId(item.id)}
                      className={`relative px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? "bg-white text-zinc-950"
                          : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              {/* Interactive Spotlight Stage */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={spotlightVehicle.id}
                  initial={
                    motionCfg.reduced ? false : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={motionCfg.reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.28 * motionCfg.durationScale,
                    ease: LUXURY_EASE,
                  }}
                  className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  {/* Studio Vehicle Stage */}
                  <div className="lg:col-span-7 relative min-h-[240px] sm:min-h-[340px] lg:min-h-[380px] bg-zinc-950 overflow-hidden group border-b lg:border-b-0 lg:border-r border-zinc-800">
                    <Image
                      src={spotlightAsset.src}
                      alt={spotlightAsset.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center transition-transform duration-700 ease-out md:group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent"
                    />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono-tabular text-zinc-300">
                      <span>{spotlightAsset.visualCaption}</span>
                      <span>With Professional Driver</span>
                    </div>
                  </div>

                  {/* Specs & Action Stage */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <p className="text-xs font-medium text-zinc-400">
                        {spotlightVehicle.primaryCategory} · Flagship Showcase
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                        {spotlightVehicle.name}
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {spotlightVehicle.summary}
                      </p>

                      <dl className="pt-4 border-t border-zinc-800 space-y-2.5 text-xs">
                        <div className="flex justify-between gap-4">
                          <dt className="text-zinc-400">Models</dt>
                          <dd className="text-right font-medium text-white">
                            {spotlightVehicle.modelsListed.join(" · ")}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-zinc-400">Seating Capacity</dt>
                          <dd className="text-right font-mono-tabular font-medium text-white">
                            {spotlightVehicle.seatingCapacity ??
                              "Confirmed upon inquiry"}
                          </dd>
                        </div>
                        {spotlightVehicle.interiorFeature && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-zinc-400">Interior</dt>
                            <dd className="text-right font-medium text-white">
                              {spotlightVehicle.interiorFeature}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          goToBooking({
                            vehicleCategory: spotlightVehicle.bookingCategoryValue,
                          })
                        }
                        className="group inline-flex items-center gap-2 px-5 py-2.5 min-h-11 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-200 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                      >
                        <span>Request a Quote</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setDetailVehicle(spotlightVehicle)}
                        className="inline-flex items-center px-4 py-2.5 min-h-11 border border-zinc-700 text-zinc-200 text-xs sm:text-sm font-medium rounded-md hover:border-white hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Unit Specs
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </EditorialReveal>
          </PerspectiveStage>

          {/* Dedicated Swipeable Mobile Fleet Showcase (md:hidden) */}
          <MobileFleetCarousel
            vehicles={FLEET_ENTRIES}
            onViewDetails={setDetailVehicle}
          />

          {/* Desktop & Tablet Multi-Column Card Grid (hidden md:block) */}
          <div className="hidden md:block space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredModels.map((vehicle, idx) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  index={idx}
                  onViewDetails={setDetailVehicle}
                />
              ))}
            </div>

            {/* Additional Fleet & Transport Categories Strip */}
            {additionalCategories.length > 0 && (
              <EditorialReveal className="bg-white border border-zinc-200 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-zinc-950">
                    Additional Fleet & Transport Categories
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Models, seating limits & schedules confirmed upon inquiry
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {additionalCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        goToBooking({ vehicleCategory: cat.bookingCategoryValue })
                      }
                      className="group text-left border border-zinc-200 bg-zinc-50 hover:border-zinc-950 hover:bg-white p-4 min-h-20 transition-all duration-200 flex flex-col justify-between gap-2 cursor-pointer active:scale-[0.98]"
                    >
                      <span className="font-display text-sm font-bold text-zinc-950">
                        {cat.name}
                      </span>
                      <span className="text-[11px] text-zinc-600 inline-flex items-center gap-1 group-hover:text-zinc-950">
                        <span>Inquire</span>
                        <ArrowRight
                          className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </EditorialReveal>
            )}
          </div>
        </div>
      </section>

      {/* SECTION C: OUR SERVICES (ALL 8 SERVICES WITH STAGGERED ENTRANCE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-10 border-b border-zinc-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <EditorialReveal className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Eight Chauffeured Services Across NCR & Luzon
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.08}>
            <AppLink
              href="/services"
              className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-950 editorial-link self-start md:self-auto whitespace-nowrap"
            >
              <span>View Detailed Service Guide</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </AppLink>
          </EditorialReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRANSPORT_SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={
                motionCfg.reduced
                  ? false
                  : { opacity: 0, y: motionCfg.distancePx }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.5 * motionCfg.durationScale,
                delay: idx * 0.045 * motionCfg.durationScale,
                ease: LUXURY_EASE,
              }}
              className="group relative border border-zinc-200 bg-white p-6 flex flex-col justify-between gap-5 hover:border-zinc-950 transition-colors duration-300"
            >
              {/* Animated Top Accent Line on Hover */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-zinc-950 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
              />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs text-zinc-400">
                    {service.index}
                  </span>
                  <div className="w-9 h-9 bg-zinc-100 border border-zinc-200 flex items-center justify-center rounded-sm transition-colors group-hover:bg-zinc-200/80">
                    <ServiceIconSmall name={service.iconName} />
                  </div>
                </div>
                <h3 className="font-display text-lg font-bold text-zinc-950">
                  {service.title}
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  goToBooking({ tripType: service.tripTypeValue })
                }
                className="text-left min-h-9 text-xs font-semibold text-zinc-950 inline-flex items-center gap-1.5 editorial-link self-start cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION D: WHY CHOOSE JUAN TRANSPORT & PROFESSIONAL DRIVER COMMITMENT */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <EditorialReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Why Choose Juan Transport
                </p>
              </EditorialReveal>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance-head">
                <EditorialLineReveal>
                  Professional Driver Service
                </EditorialLineReveal>
                <EditorialLineReveal delay={0.08}>
                  on Every Trip
                </EditorialLineReveal>
              </h2>

              <ExpandingRule className="bg-zinc-800" />

              <EditorialReveal delay={0.12}>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  We focus strictly on car and van rentals with a professional
                  driver. From early-morning airport pickups to multi-day
                  corporate itineraries, your driver handles navigation and
                  timing so you can focus on your work, family, or celebration.
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.18} className="pt-2">
                <MagneticAction strength={4}>
                  <AppLink
                    href="/book"
                    className="group inline-flex items-center gap-2 px-5 py-3 min-h-11 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-200 active:scale-[0.98] transition-all"
                  >
                    <span>Book With a Driver</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </AppLink>
                </MagneticAction>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <EditorialReveal
                  key={item.id}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 0.05}
                  className="border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-zinc-600 transition-colors p-6 space-y-2.5"
                >
                  <span className="font-mono-tabular text-xs text-zinc-400">
                    {item.index}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {item.description}
                  </p>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E: CORPORATE / GROUP MOBILITY & NCR/LUZON COVERAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-zinc-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <EditorialReveal
            direction="left"
            className="lg:col-span-6 border border-zinc-200 p-6 sm:p-8 space-y-5 hover:border-zinc-400 transition-colors"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <Building2
                className="w-4 h-4 text-zinc-900"
                aria-hidden="true"
              />
              <span>Corporate & Group Mobility</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
              Scaled for Delegations, Teams & Executive Guests
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Coordinate company events, team building outings, and VIP client
              arrivals with 6–8 seater Toyota Alphard Executive Lounge units,
              14-seater Highroof Toyota Grandia Tourer vans, Coasters, and
              charter buses—backed by DTI & BIR registration and official
              Sales Invoices.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  goToBooking({
                    vehicleCategory: "Toyota Grandia Tourer",
                    tripType: "Corporate Event",
                  })
                }
                className="group inline-flex items-center gap-2 px-5 py-2.5 min-h-11 bg-zinc-950 text-white text-xs font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Request Group / Corporate Quote</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </EditorialReveal>

          <EditorialReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-6 border border-zinc-200 bg-zinc-50 p-6 sm:p-8 space-y-5 hover:border-zinc-400 transition-colors"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              <MapPin className="w-4 h-4 text-zinc-900" aria-hidden="true" />
              <span>Service Coverage</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
              Serving {BUSINESS_INFO.serviceCoverage}
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Dispatched for Metro Manila (NCR) corporate runs, airport and
              hotel transfers, and regional destinations across Luzon. Displayed
              service bases include{" "}
              <strong className="text-zinc-950">Sta. Cruz, Laguna</strong> and{" "}
              <strong className="text-zinc-950">Quezon City</strong> (1116).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="bg-white border border-zinc-200 p-4">
                <p className="font-semibold text-zinc-950">
                  Sta. Cruz, Laguna
                </p>
                <p className="text-zinc-500 mt-0.5">Southern Luzon coverage</p>
              </div>
              <div className="bg-white border border-zinc-200 p-4">
                <p className="font-semibold text-zinc-950">Quezon City</p>
                <p className="text-zinc-500 mt-0.5">Metro Manila (NCR) hub</p>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* SECTION F: COMPANY GUIDING INSPIRATION (PHILIPPIANS 4:13) */}
      <BibleVerseSection tone="dark" />

      {/* SECTION G: OFFICIAL FACEBOOK TRUST INVITATION & FINAL BOOKING CTA */}
      <section className="bg-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <EditorialReveal className="bg-zinc-950 text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
                <ShieldCheck
                  className="w-4 h-4 text-zinc-300"
                  aria-hidden="true"
                />
                <span>Verified Official Channels</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-balance-head">
                Ready to Arrange Your Next Trip?
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
                View updates and recent trips directly on our official Facebook
                page, or submit a booking request now to receive availability
                and a tailored quote from Juan Transport Services.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400 pt-1">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-white font-mono-tabular"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={BUSINESS_INFO.mailtoHref}
                  className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-white"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>DTI & BIR Registered</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3 border border-zinc-700 text-white text-xs sm:text-sm font-semibold rounded-md hover:border-white hover:bg-white/5 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <span>View Facebook Page</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <MagneticAction strength={4} className="sm:inline-block">
                <AppLink
                  href="/book"
                  className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-200 active:scale-[0.98] transition-all whitespace-nowrap"
                >
                  <span>Book Now</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </AppLink>
              </MagneticAction>
            </div>
          </EditorialReveal>
        </div>
      </section>

      <VehicleDetailModal
        vehicle={detailVehicle}
        onClose={() => setDetailVehicle(null)}
      />
    </div>
  );
}
