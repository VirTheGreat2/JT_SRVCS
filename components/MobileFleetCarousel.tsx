"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { FleetUnitEntry } from "@/lib/data/fleet";
import { useBookingNavigation } from "./InquiryContext";
import { getFleetVisualAsset } from "./fleetImages";
import { LUXURY_EASE, useDeviceMotionTier } from "./motion/MotionPrimitives";

interface MobileFleetCarouselProps {
  vehicles: FleetUnitEntry[];
  onViewDetails: (vehicle: FleetUnitEntry) => void;
}

export default function MobileFleetCarousel({
  vehicles,
  onViewDetails,
}: MobileFleetCarouselProps) {
  const { goToBooking } = useBookingNavigation();
  const motionCfg = useDeviceMotionTier();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  if (vehicles.length === 0) return null;

  const safeIndex = Math.min(activeIndex, vehicles.length - 1);
  const current = vehicles[safeIndex];
  const asset = getFleetVisualAsset(current);

  const goToIndex = (nextIdx: number) => {
    const wrapped = (nextIdx + vehicles.length) % vehicles.length;
    setDirection(wrapped >= safeIndex ? 1 : -1);
    setActiveIndex(wrapped);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % vehicles.length);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      setDirection(-1);
      setActiveIndex((prev) => (prev - 1 + vehicles.length) % vehicles.length);
    }
  };

  return (
    <div className="md:hidden space-y-4">
      {/* Compact Scrollable Quick-Select Category Pills */}
      <div
        role="tablist"
        aria-label="Mobile fleet swipe categories"
        className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar pb-1"
      >
        {vehicles.map((unit, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={unit.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => goToIndex(idx)}
              className={`px-3 py-2 min-h-10 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCurrent
                  ? "bg-zinc-950 text-white"
                  : "bg-white border border-zinc-200 text-zinc-700"
              }`}
            >
              {unit.name}
            </button>
          );
        })}
      </div>

      {/* Swipeable Studio Card Deck */}
      <div className="relative bg-zinc-950 text-white border border-zinc-800 overflow-hidden">
        <div className="px-4 py-3 border-b border-zinc-800/90 flex items-center justify-between text-[11px] font-mono-tabular text-zinc-400">
          <span>Swipe left or right to browse</span>
          <span className="text-white font-semibold">
            {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(vehicles.length).padStart(2, "0")}
          </span>
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            drag={motionCfg.reduced ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            onDragEnd={handleDragEnd}
            initial={
              motionCfg.reduced
                ? { opacity: 0.7 }
                : { opacity: 0, x: direction * 36 }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              motionCfg.reduced
                ? { opacity: 0.7 }
                : { opacity: 0, x: direction * -36 }
            }
            transition={{
              duration: (motionCfg.reduced ? 0.16 : 0.32) * motionCfg.durationScale,
              ease: LUXURY_EASE,
            }}
            className="touch-pan-y cursor-grab active:cursor-grabbing"
          >
            {/* Vehicle Photography Stage */}
            <div className="relative h-52 bg-zinc-950 overflow-hidden border-b border-zinc-800">
              <Image
                src={current.photoPath ?? asset.src}
                alt={asset.alt}
                fill
                sizes="100vw"
                className="object-cover object-center pointer-events-none select-none"
                referrerPolicy="no-referrer"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent"
              />
              <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono-tabular">
                <span className="px-2 py-0.5 bg-zinc-950/75 text-zinc-200 rounded-xs">
                  {current.primaryCategory}
                </span>
                <span className="px-2 py-0.5 bg-zinc-950/75 text-zinc-200 rounded-xs">
                  Driver Included
                </span>
              </div>
              <p className="absolute bottom-2.5 left-3.5 right-3.5 text-[11px] font-mono-tabular text-zinc-300 truncate">
                {asset.visualCaption}
              </p>
            </div>

            {/* Concise Visual Card Body */}
            <div className="p-4 sm:p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  {current.name}
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                  {current.summary}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="bg-zinc-900 border border-zinc-800 p-2.5 space-y-0.5">
                  <p className="text-zinc-400 inline-flex items-center gap-1">
                    <Users className="w-3 h-3" aria-hidden="true" />
                    <span>Capacity</span>
                  </p>
                  <p className="font-mono-tabular font-semibold text-white truncate">
                    {current.seatingCapacity ?? "Confirmed on inquiry"}
                  </p>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-2.5 space-y-0.5">
                  <p className="text-zinc-400 inline-flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                    <span>Service Mode</span>
                  </p>
                  <p className="font-semibold text-white truncate">
                    Professional Driver
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onViewDetails(current)}
                  className="px-3.5 py-2.5 min-h-11 border border-zinc-700 text-zinc-200 text-xs font-semibold rounded-md hover:border-white active:scale-[0.98] transition-all cursor-pointer shrink-0"
                >
                  Specs
                </button>

                <button
                  type="button"
                  onClick={() =>
                    goToBooking({
                      vehicleCategory: current.bookingCategoryValue,
                    })
                  }
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-11 bg-white text-zinc-950 text-xs font-semibold rounded-md active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {current.isGeneralCategoryInquiry
                      ? "Inquire Availability"
                      : "Request a Quote"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Step Controls */}
        <div className="px-4 py-3 border-t border-zinc-800 bg-zinc-900/50 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goToIndex(safeIndex - 1)}
            aria-label="Previous vehicle"
            className="w-10 h-10 rounded-md border border-zinc-700 text-zinc-200 flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-1.5" aria-hidden="true">
            {vehicles.map((v, idx) => (
              <span
                key={v.id}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === safeIndex ? "w-5 bg-white" : "w-1.5 bg-zinc-700"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goToIndex(safeIndex + 1)}
            aria-label="Next vehicle"
            className="w-10 h-10 rounded-md border border-zinc-700 text-zinc-200 flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
