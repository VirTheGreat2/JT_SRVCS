"use client";

import React from "react";
import { FileCheck2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data/business";
import { useAppNavigation } from "./NavigationContext";
import { useBookingNavigation } from "./InquiryContext";
import BookingForm from "./BookingForm";
import {
  EditorialLineReveal,
  EditorialReveal,
  ExpandingRule,
} from "./motion/MotionPrimitives";

export default function BookPageClient() {
  const { searchParams } = useAppNavigation();
  const { preset, presetVersion } = useBookingNavigation();

  const urlVehicle = searchParams.get("vehicle") || "";
  const urlTrip = searchParams.get("trip") || "";

  const initialVehicleCategory = urlVehicle || preset.vehicleCategory || "";
  const initialTripType = urlTrip || preset.tripType || "";
  const initialAdditionalRequests = preset.additionalRequests || "";

  const formKey = `${presetVersion}-${initialVehicleCategory}-${initialTripType}`;

  return (
    <div className="bg-zinc-50 min-h-full">
      {/* Page Hero */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 space-y-5">
          <EditorialReveal immediate>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-400">
              Booking Request · {BUSINESS_INFO.serviceCoverage}
            </p>
          </EditorialReveal>

          <h1 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-tight leading-[1.08] text-balance-head max-w-3xl">
            <EditorialLineReveal immediate delay={0.08}>
              Request a Quote or Book With a
            </EditorialLineReveal>
            <EditorialLineReveal immediate delay={0.16}>
              Professional Driver
            </EditorialLineReveal>
          </h1>

          <ExpandingRule immediate delay={0.22} className="bg-zinc-800 max-w-xl" />

          <EditorialReveal immediate delay={0.26}>
            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
              Submit your trip schedule, passenger count, and preferred vehicle
              category. All submissions are processed as Booking Requests
              pending direct confirmation from {BUSINESS_INFO.name}.
            </p>
          </EditorialReveal>
        </div>
      </section>

      {/* Main Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-8">
            <BookingForm
              key={formKey}
              initialVehicleCategory={initialVehicleCategory}
              initialTripType={initialTripType}
              initialAdditionalRequests={initialAdditionalRequests}
            />
          </div>

          {/* Right: Guidance & Direct Fallback (Sticky on Desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <EditorialReveal
              delay={0.08}
              className="bg-white border border-zinc-200 p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-zinc-950">
                Direct Booking Support
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                Prefer speaking directly or coordinating urgent corporate
                schedules? Contact our dispatch desk using the official
                channels below.
              </p>

              <div className="space-y-3 pt-2 border-t border-zinc-200 text-sm">
                <a
                  href={BUSINESS_INFO.telHref}
                  className="group flex items-center gap-3 p-3.5 border border-zinc-200 hover:border-zinc-950 transition-colors"
                >
                  <Phone
                    className="w-4 h-4 text-zinc-900 transition-transform duration-200 group-hover:scale-110 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-zinc-500">Call Now</p>
                    <p className="font-semibold font-mono-tabular text-zinc-950">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.mailtoHref}
                  className="group flex items-center gap-3 p-3.5 border border-zinc-200 hover:border-zinc-950 transition-colors"
                >
                  <Mail
                    className="w-4 h-4 text-zinc-900 transition-transform duration-200 group-hover:scale-110 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Official Email</p>
                    <p className="font-semibold text-zinc-950 truncate">
                      {BUSINESS_INFO.email}
                    </p>
                  </div>
                </a>
              </div>
            </EditorialReveal>

            <EditorialReveal
              delay={0.14}
              className="bg-zinc-950 text-white p-6 space-y-4"
            >
              <h3 className="font-display text-base font-bold">
                What Happens Next
              </h3>
              <ul className="space-y-3 text-xs text-zinc-300 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Every quote includes a professional driver tailored to your
                    route and vehicle class.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileCheck2
                    className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Corporate bookings qualify for official Sales Invoices under
                    our DTI &amp; BIR registration.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Service covers NCR &amp; Luzon with displayed bases in Sta.
                    Cruz, Laguna and Quezon City.
                  </span>
                </li>
              </ul>
            </EditorialReveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
