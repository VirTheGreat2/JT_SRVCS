"use client";

import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  CalendarRange,
  Compass,
  FileText,
  Heart,
  MapPin,
  Moon,
  Plane,
  Sun,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data/business";
import {
  TRANSPORT_SERVICES,
  type ServiceIconName,
} from "@/lib/data/services";
import { useBookingNavigation } from "./InquiryContext";
import { AppLink } from "./NavigationContext";
import {
  EditorialLineReveal,
  EditorialReveal,
  ExpandingRule,
  LUXURY_EASE,
  useDeviceMotionTier,
} from "./motion/MotionPrimitives";

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const cls =
    "w-5 h-5 text-zinc-900 transition-transform duration-300 group-hover:scale-110";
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

export default function ServicesShowcase() {
  const { goToBooking } = useBookingNavigation();
  const motionCfg = useDeviceMotionTier();

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-5">
          <EditorialReveal immediate>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              Corporate, Leisure &amp; Event Mobility ·{" "}
              {BUSINESS_INFO.serviceCoverage}
            </p>
          </EditorialReveal>

          <h1 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-tight leading-[1.08] text-balance-head max-w-3xl">
            <EditorialLineReveal immediate delay={0.08}>
              Chauffeured Transport Services
            </EditorialLineReveal>
            <EditorialLineReveal immediate delay={0.16}>
              for Every Journey
            </EditorialLineReveal>
          </h1>

          <ExpandingRule immediate delay={0.22} className="bg-zinc-800 max-w-xl" />

          <EditorialReveal immediate delay={0.26}>
            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
              All eight core services include a professional driver—serving
              individuals, families, corporate teams, and special occasions
              across Metro Manila (NCR) and Luzon.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* 8 Advertised Services Editorial Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRANSPORT_SERVICES.map((service, idx) => (
            <motion.article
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
                delay: (idx % 2) * 0.06 * motionCfg.durationScale,
                ease: LUXURY_EASE,
              }}
              className="group relative border border-zinc-200 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300 hover:border-zinc-950"
            >
              {/* Animated Top Hairline Accent */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-zinc-950 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
              />

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tabular text-xs font-semibold text-zinc-400">
                    {service.index}
                  </span>
                  <div className="w-10 h-10 bg-zinc-100 border border-zinc-200 flex items-center justify-center rounded-sm transition-colors group-hover:bg-zinc-200/80">
                    <ServiceIcon name={service.iconName} />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-zinc-500">
                    {service.recommendedFor} · With Professional Driver
                  </p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                    {service.title}
                  </h2>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-200">
                  <p className="text-xs font-semibold text-zinc-900 mb-1">
                    Customer Benefit
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {service.benefit}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-4">
                <AppLink
                  href="/fleet"
                  className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 editorial-link py-2 min-h-10"
                >
                  Browse Vehicles
                </AppLink>

                <button
                  type="button"
                  onClick={() =>
                    goToBooking({ tripType: service.tripTypeValue })
                  }
                  className="group/btn inline-flex items-center gap-2 px-4 py-2.5 min-h-11 bg-zinc-950 text-white text-xs font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Corporate Readiness & Sales Invoice Callout */}
        <EditorialReveal className="mt-10 bg-zinc-950 text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
              <FileText className="w-4 h-4 text-zinc-300" aria-hidden="true" />
              <span>Corporate Service &amp; Formal Documentation</span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              DTI &amp; BIR Registered with Official Sales Invoices
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {BUSINESS_INFO.facebookDescription} Contact us directly for
              corporate event scheduling, multi-vehicle delegation quotes, or
              official invoice requirements.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => goToBooking({ tripType: "Corporate Event" })}
              className="group inline-flex items-center gap-2 px-5 py-3 min-h-11 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-200 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
            >
              <span>Request Corporate Quote</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </EditorialReveal>
      </section>
    </div>
  );
}
