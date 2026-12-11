"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data/business";
import { useLanguage } from "./LanguageContext";
import {
  FLEET_FILTER_TABS,
  type FleetFilterTab,
  type FleetUnitEntry,
} from "@/lib/data/fleet";
import { filterFleetEntries, getCategoryCounts } from "@/lib/fleet-utils";
import { AppLink } from "./NavigationContext";
import VehicleCard from "./VehicleCard";
import VehicleDetailModal from "./VehicleDetailModal";
import MobileFleetCarousel from "./MobileFleetCarousel";
import {
  EditorialLineReveal,
  EditorialReveal,
  ExpandingRule,
  LUXURY_EASE,
} from "./motion/MotionPrimitives";

export default function FleetShowroom() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] =
    useState<FleetFilterTab>("All Vehicles");
  const [detailVehicle, setDetailVehicle] = useState<FleetUnitEntry | null>(
    null
  );

  const counts = getCategoryCounts();
  const visibleVehicles = filterFleetEntries(selectedCategory);
  const activeTabInfo = FLEET_FILTER_TABS.find(
    (tab) => tab.id === selectedCategory
  );

  const getTabLabel = (id: FleetFilterTab, fallback: string) => {
    switch (id) {
      case "All Vehicles":
        return t.catAllVehicles;
      case "VIP Van":
        return t.catVIPVan;
      case "Van":
        return t.catVan;
      case "SUV":
        return t.catSUV;
      case "MPV":
        return t.catMPV;
      case "Sedan":
        return t.catSedan;
      case "Coaster":
        return t.catCoaster;
      case "Bus":
        return t.catBus;
      case "Premium/VIP":
        return t.catPremiumVIP;
      default:
        return fallback;
    }
  };

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-5">
          <EditorialReveal immediate>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              {BUSINESS_INFO.name} · {t.withProfessionalDriver}
            </p>
          </EditorialReveal>

          <h1 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-tight leading-[1.08] text-balance-head max-w-3xl">
            <EditorialLineReveal immediate delay={0.08}>
              {t.fleetTitle}
            </EditorialLineReveal>
            <EditorialLineReveal immediate delay={0.16}>
              Categories Across NCR &amp; Luzon
            </EditorialLineReveal>
          </h1>

          <ExpandingRule immediate delay={0.22} className="bg-zinc-800 max-w-xl" />

          <EditorialReveal immediate delay={0.26}>
            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
              {t.fleetSubtitle}
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Filter Bar & Fleet Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
        <div className="space-y-4">
          <div
            role="tablist"
            aria-label="Filter vehicles by category"
            className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pb-2.5 border-b border-zinc-200"
          >
            {FLEET_FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative px-4 py-2.5 min-h-11 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "text-white"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-950"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fleet-filter-pill"
                      aria-hidden="true"
                      transition={{ duration: 0.24, ease: LUXURY_EASE }}
                      className="absolute inset-0 bg-zinc-950 rounded-md"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center">
                    <span>{getTabLabel(tab.id, tab.label)}</span>
                    <span
                      className={`ml-1.5 font-mono-tabular text-[11px] ${
                        active ? "text-zinc-300" : "text-zinc-500"
                      }`}
                    >
                      ({counts[tab.id] ?? 0})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {activeTabInfo && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-zinc-600">
              <p>{activeTabInfo.description}</p>
              <p className="font-mono-tabular text-zinc-500 shrink-0">
                Showing {visibleVehicles.length}{" "}
                {visibleVehicles.length === 1 ? "option" : "options"}
              </p>
            </div>
          )}
        </div>

        {/* Mobile Swipeable Deck (md:hidden) */}
        <div key={`mobile-${selectedCategory}`} className="md:hidden">
          {visibleVehicles.length > 1 ? (
            <MobileFleetCarousel
              vehicles={visibleVehicles}
              onViewDetails={setDetailVehicle}
            />
          ) : (
            visibleVehicles.map((vehicle, idx) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                index={idx}
                onViewDetails={setDetailVehicle}
              />
            ))
          )}
        </div>

        {/* Tablet & Desktop Responsive Fleet Grid (hidden md:grid: 2 cols on tablet, 3 cols on desktop) */}
        <div
          key={`desktop-${selectedCategory}`}
          className="hidden md:grid md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {visibleVehicles.map((vehicle, idx) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              index={idx}
              onViewDetails={setDetailVehicle}
            />
          ))}
        </div>

        {/* Fleet Transparency Note & Direct Inquiry Band */}
        <EditorialReveal className="bg-zinc-50 border border-zinc-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-lg font-bold text-zinc-950">
              Custom Vehicle Brands &amp; Confirmed Seating Notes
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              We provide additional vehicle brands depending on your travel
              needs. Whether seating capacities include or exclude the driver,
              exact model variants (such as Expander / Toyota Grandia Tourer
              configurations), and current unit availability are confirmed
              directly by Juan Transport Services upon booking request.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.telHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-11 border border-zinc-300 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:border-zinc-950 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono-tabular">
                {BUSINESS_INFO.phoneDisplay}
              </span>
            </a>

            <AppLink
              href="/book"
              className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-11 bg-zinc-950 text-white text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span>{t.navBookNow}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </AppLink>
          </div>
        </EditorialReveal>
      </section>

      <VehicleDetailModal
        vehicle={detailVehicle}
        onClose={() => setDetailVehicle(null)}
      />
    </div>
  );
}
