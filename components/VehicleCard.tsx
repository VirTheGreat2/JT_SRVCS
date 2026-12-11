"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Camera, ShieldCheck, Users } from "lucide-react";
import type { FleetUnitEntry } from "@/lib/data/fleet";
import { useLanguage } from "./LanguageContext";
import { useBookingNavigation } from "./InquiryContext";
import { getFleetVisualAsset, getActualUnitPhotos } from "./fleetImages";
import UnitPhotosModal from "./UnitPhotosModal";
import {
  ClipImageReveal,
  LUXURY_EASE,
  useDeviceMotionTier,
} from "./motion/MotionPrimitives";

interface VehicleCardProps {
  vehicle: FleetUnitEntry;
  onViewDetails?: (vehicle: FleetUnitEntry) => void;
  index?: number;
}

export default function VehicleCard({
  vehicle,
  onViewDetails,
  index = 0,
}: VehicleCardProps) {
  const { t } = useLanguage();
  const { goToBooking } = useBookingNavigation();
  const motionCfg = useDeviceMotionTier();
  const studioAsset = getFleetVisualAsset(vehicle);
  const unitPhotos = getActualUnitPhotos(vehicle.id);
  const [isPhotosOpen, setIsPhotosOpen] = useState(false);

  const handleRequestQuote = () => {
    goToBooking({ vehicleCategory: vehicle.bookingCategoryValue });
  };

  return (
    <motion.article
      initial={
        motionCfg.reduced
          ? false
          : { opacity: 0, y: motionCfg.distancePx }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.52 * motionCfg.durationScale,
        delay: Math.min(index, 5) * 0.05 * motionCfg.durationScale,
        ease: LUXURY_EASE,
      }}
      className="group relative bg-white border border-zinc-200 flex flex-col justify-between transition-all duration-300 hover:border-zinc-950 md:hover:-translate-y-0.5 md:hover:shadow-md"
    >
      <div>
        {/* Studio Monochrome Category Visual with Curtain Reveal & Smooth Clip Zoom */}
        <ClipImageReveal
          delay={Math.min(index, 4) * 0.04}
          className="h-52 sm:h-56 bg-zinc-950 border-b border-zinc-200 overflow-hidden"
        >
          <Image
            src={vehicle.photoPath ?? studioAsset.src}
            alt={studioAsset.alt}
            fill
            priority={index < 2}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-700 ease-out md:group-hover:scale-105"
            referrerPolicy="no-referrer"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-zinc-950/90 via-zinc-950/35 to-transparent"
          />

          <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono-tabular">
            <span className="px-1.5 py-0.5 bg-zinc-950/65 text-zinc-200 tracking-wider rounded-xs">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="px-2 py-0.5 bg-zinc-950/65 text-zinc-200 rounded-xs">
              {vehicle.primaryCategory}
            </span>
          </div>

          <p className="absolute bottom-3 left-3.5 right-3.5 text-[11px] text-zinc-300 truncate">
            {studioAsset.visualCaption}
          </p>
        </ClipImageReveal>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-zinc-500">
              {vehicle.primaryCategory} · {t.withProfessionalDriver}
            </p>
            <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950">
              {vehicle.name}
            </h3>
          </div>

          <p className="text-sm text-zinc-600 leading-relaxed">
            {vehicle.summary}
          </p>

          {/* Structured Key Specifications */}
          <dl className="pt-3 border-t border-zinc-200 space-y-2 text-xs">
            <div className="flex items-start justify-between gap-4">
              <dt className="text-zinc-500 shrink-0">Listed Models</dt>
              <dd className="text-right font-medium text-zinc-900">
                {vehicle.modelsListed.join(" · ")}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4">
              <dt className="text-zinc-500 shrink-0 inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                <span>{t.seatingCapacityLabel}</span>
              </dt>
              <dd className="text-right font-medium text-zinc-900 font-mono-tabular">
                {vehicle.seatingCapacity ?? "Confirmed upon inquiry"}
              </dd>
            </div>

            {vehicle.interiorFeature && (
              <div className="flex items-start justify-between gap-4">
                <dt className="text-zinc-500 shrink-0">{t.interiorLabel}</dt>
                <dd className="text-right font-medium text-zinc-900">
                  {vehicle.interiorFeature}
                </dd>
              </div>
            )}

            {vehicle.others && (
              <div className="flex items-start justify-between gap-4">
                <dt className="text-zinc-500 shrink-0">{t.othersLabel}</dt>
                <dd className="text-right font-medium text-zinc-900">
                  {vehicle.others}
                </dd>
              </div>
            )}

            {vehicle.colorsAvailable && vehicle.colorsAvailable.length > 0 && (
              <div className="flex items-center justify-between gap-4">
                <dt className="text-zinc-500 shrink-0">{t.colorLabel}</dt>
                <dd className="flex items-center gap-3 font-medium text-zinc-900">
                  {vehicle.colorsAvailable.map((color) => (
                    <span
                      key={color.label}
                      className="inline-flex items-center gap-1.5"
                    >
                      <span
                        aria-hidden="true"
                        className="w-3 h-3 rounded-full border border-zinc-300"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.label}</span>
                    </span>
                  ))}
                </dd>
              </div>
            )}

            <div className="flex items-start justify-between gap-4">
              <dt className="text-zinc-500 shrink-0 inline-flex items-center gap-1">
                <ShieldCheck
                  className="w-3.5 h-3.5 text-zinc-400"
                  aria-hidden="true"
                />
                <span>{t.driverIncludedLabel}</span>
              </dt>
              <dd className="text-right font-semibold text-zinc-950">
                {t.driverIncludedValue}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Footer Actions (Touch-Friendly >= 44px Targets) */}
      <div className="px-5 sm:px-6 py-4 border-t border-zinc-200 bg-zinc-50/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {onViewDetails && (
            <button
              type="button"
              onClick={() => onViewDetails(vehicle)}
              className="text-xs font-semibold text-zinc-700 hover:text-zinc-950 editorial-link py-2 min-h-10 transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.viewDetails}
            </button>
          )}

          {unitPhotos && unitPhotos.length > 0 && (
            <button
              type="button"
              onClick={() => setIsPhotosOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-10 bg-white border border-zinc-300 text-zinc-900 text-xs font-semibold rounded-md hover:border-zinc-950 hover:bg-zinc-100 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer shadow-2xs"
            >
              <Camera className="w-3.5 h-3.5 text-zinc-700" aria-hidden="true" />
              <span>{t.actualUnitPhotos}</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleRequestQuote}
          className="group/btn inline-flex items-center gap-2 px-4 py-2.5 min-h-11 bg-zinc-950 text-white text-xs font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>
            {vehicle.isGeneralCategoryInquiry
              ? t.navInquireNow
              : t.navBookNow}
          </span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>

      <UnitPhotosModal
        vehicleName={vehicle.name}
        images={unitPhotos}
        isOpen={isPhotosOpen}
        onClose={() => setIsPhotosOpen(false)}
      />
    </motion.article>
  );
}
