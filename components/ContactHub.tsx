"use client";

import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  BUSINESS_INFO,
  OWNER_VERIFICATION_ITEMS,
} from "@/lib/data/business";
import { AppLink } from "./NavigationContext";
import BrandLogo from "./BrandLogo";
import {
  EditorialLineReveal,
  EditorialReveal,
  ExpandingRule,
  LUXURY_EASE,
  useDeviceMotionTier,
} from "./motion/MotionPrimitives";

export default function ContactHub() {
  const motionCfg = useDeviceMotionTier();

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-5">
          <EditorialReveal immediate>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              {BUSINESS_INFO.name} · {BUSINESS_INFO.shortBrand}
            </p>
          </EditorialReveal>

          <h1 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-tight leading-[1.08] text-balance-head max-w-3xl">
            <EditorialLineReveal immediate delay={0.08}>
              Contact Our Dispatch &amp;
            </EditorialLineReveal>
            <EditorialLineReveal immediate delay={0.16}>
              Booking Desk
            </EditorialLineReveal>
          </h1>

          <ExpandingRule immediate delay={0.22} className="bg-zinc-800 max-w-xl" />

          <EditorialReveal immediate delay={0.26}>
            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
              Reach Juan Transport Services directly by phone, email, Facebook,
              Instagram, or submit a booking request for rates and vehicle
              availability across {BUSINESS_INFO.serviceCoverage}.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Contact Channels Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Phone */}
          <motion.div
            initial={
              motionCfg.reduced
                ? false
                : { opacity: 0, y: motionCfg.distancePx }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{
              duration: 0.48 * motionCfg.durationScale,
              ease: LUXURY_EASE,
            }}
            className="group relative border border-zinc-200 p-6 space-y-4 flex flex-col justify-between hover:border-zinc-950 transition-colors duration-300"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-zinc-950 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
            />

            <div className="space-y-2">
              <div className="w-10 h-10 bg-zinc-100 border border-zinc-200 flex items-center justify-center rounded-sm">
                <Phone
                  className="w-5 h-5 text-zinc-900 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 pt-2">
                Phone Line
              </p>
              <h2 className="font-display text-2xl font-bold text-zinc-950 font-mono-tabular">
                {BUSINESS_INFO.phoneDisplay}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600">
                Call directly for vehicle inquiries, quotes, and schedule
                coordination.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-11 bg-zinc-950 text-white text-xs font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-11 border border-zinc-300 text-zinc-950 text-xs font-semibold rounded-md hover:border-zinc-950 active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Message Us</span>
                </a>
              </div>
              <p className="text-[11px] text-zinc-500">
                Note: Confirm with our team if WhatsApp messaging is active on{" "}
                {BUSINESS_INFO.phoneDisplay}.
              </p>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={
              motionCfg.reduced
                ? false
                : { opacity: 0, y: motionCfg.distancePx }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{
              duration: 0.48 * motionCfg.durationScale,
              delay: 0.06 * motionCfg.durationScale,
              ease: LUXURY_EASE,
            }}
            className="group relative border border-zinc-200 p-6 space-y-4 flex flex-col justify-between hover:border-zinc-950 transition-colors duration-300"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-zinc-950 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
            />

            <div className="space-y-2">
              <div className="w-10 h-10 bg-zinc-100 border border-zinc-200 flex items-center justify-center rounded-sm">
                <Mail
                  className="w-5 h-5 text-zinc-900 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 pt-2">
                Email Address
              </p>
              <h2 className="font-display text-xl font-bold text-zinc-950 break-all">
                {BUSINESS_INFO.email}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600">
                Send corporate transport RFPs, multi-day tour itineraries, or
                Sales Invoice billing inquiries via email.
              </p>
            </div>

            <div className="pt-2">
              <a
                href={BUSINESS_INFO.mailtoHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-11 bg-zinc-950 text-white text-xs font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Email Juan Transport</span>
              </a>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={
              motionCfg.reduced
                ? false
                : { opacity: 0, y: motionCfg.distancePx }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{
              duration: 0.48 * motionCfg.durationScale,
              delay: 0.12 * motionCfg.durationScale,
              ease: LUXURY_EASE,
            }}
            className="group relative border border-zinc-200 p-6 space-y-4 flex flex-col justify-between md:col-span-2 lg:col-span-1 hover:border-zinc-950 transition-colors duration-300"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px] bg-zinc-950 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
            />

            <div className="space-y-2">
              <div className="w-10 h-10 bg-zinc-100 border border-zinc-200 flex items-center justify-center rounded-sm">
                <Globe
                  className="w-5 h-5 text-zinc-900 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 pt-2">
                Official Social Channels
              </p>
              <h2 className="font-display text-xl font-bold text-zinc-950">
                Facebook &amp; Instagram
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600">
                Visit our official Facebook page or message us via Instagram{" "}
                <span className="font-medium text-zinc-900">
                  {BUSINESS_INFO.instagramHandle}
                </span>
                .
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-11 bg-zinc-950 text-white text-xs font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all"
              >
                <span>Facebook</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-11 border border-zinc-300 text-zinc-950 text-xs font-semibold rounded-md hover:border-zinc-950 active:scale-[0.98] transition-all"
              >
                <span>{BUSINESS_INFO.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Locations & Coverage + Brand Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <EditorialReveal
            direction="left"
            className="lg:col-span-7 border border-zinc-200 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <MapPin
                  className="w-4 h-4 text-zinc-900"
                  aria-hidden="true"
                />
                <span>Service Area &amp; Displayed Locations</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-zinc-950">
                Serving {BUSINESS_INFO.serviceCoverage}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-zinc-50 border border-zinc-200 p-4 space-y-1">
                  <p className="text-xs font-semibold text-zinc-950">
                    Sta. Cruz, Laguna
                  </p>
                  <p className="text-xs text-zinc-600">
                    Displayed location on company advertisements
                  </p>
                </div>

                <div className="bg-zinc-50 border border-zinc-200 p-4 space-y-1">
                  <p className="text-xs font-semibold text-zinc-950">
                    {BUSINESS_INFO.facebookProfileLocation}
                  </p>
                  <p className="text-xs text-zinc-600">
                    Displayed Quezon City ad &amp; Facebook profile location
                  </p>
                </div>
              </div>

              <p className="text-xs text-zinc-500 leading-relaxed">
                Note: The locations above reflect cities displayed on company
                advertisements and profile details, not verified walk-in street
                office addresses. Official pick-up points and operating hours
                are coordinated directly upon booking request.
              </p>
            </div>

            <div>
              <AppLink
                href="/book"
                className="group inline-flex items-center gap-2 px-5 py-3 min-h-11 bg-zinc-950 text-white text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all"
              >
                <span>Request a Quote</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </AppLink>
            </div>
          </EditorialReveal>

          <EditorialReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-5 bg-zinc-950 text-white p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="bg-white px-4 py-2 inline-flex items-center justify-center self-start rounded-sm">
              <BrandLogo size="md" />
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-zinc-200">
                {BUSINESS_INFO.promise}
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {BUSINESS_INFO.tagline}
              </p>
            </div>
          </EditorialReveal>
        </div>

        {/* Owner Confirmation Notes */}
        <EditorialReveal className="bg-zinc-50 border border-zinc-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-600">
            <Info className="w-4 h-4 text-zinc-900" aria-hidden="true" />
            <span>Business Details &amp; Owner Confirmation Notes</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OWNER_VERIFICATION_ITEMS.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-zinc-200 p-4 space-y-1"
              >
                <p className="text-xs font-semibold text-zinc-950">
                  {item.topic}
                </p>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </EditorialReveal>
      </section>
    </div>
  );
}
