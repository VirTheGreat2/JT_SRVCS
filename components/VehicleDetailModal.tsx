"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Camera, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { FleetUnitEntry } from "@/lib/data/fleet";
import { useLanguage } from "./LanguageContext";
import { useBookingNavigation } from "./InquiryContext";
import { getFleetVisualAsset, getActualUnitPhotos } from "./fleetImages";
import UnitPhotosModal from "./UnitPhotosModal";
import { LUXURY_EASE, useDeviceMotionTier } from "./motion/MotionPrimitives";

interface VehicleDetailModalProps {
  vehicle: FleetUnitEntry | null;
  onClose: () => void;
}

export default function VehicleDetailModal({
  vehicle,
  onClose,
}: VehicleDetailModalProps) {
  const { t } = useLanguage();
  const { goToBooking } = useBookingNavigation();
  const motionCfg = useDeviceMotionTier();
  const [isPhotosOpen, setIsPhotosOpen] = useState(false);

  useEffect(() => {
    if (!vehicle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [vehicle, onClose]);

  const visualAsset = vehicle ? getFleetVisualAsset(vehicle) : null;
  const unitPhotos = vehicle ? getActualUnitPhotos(vehicle.id) : null;

  return (
    <AnimatePresence>
      {vehicle && visualAsset && (
        <motion.div
          initial={motionCfg.reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={motionCfg.reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: LUXURY_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-zinc-950/80 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <motion.div
            initial={
              motionCfg.reduced
                ? false
                : { opacity: 0, y: 24, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              motionCfg.reduced
                ? undefined
                : { opacity: 0, y: 18, scale: 0.985 }
            }
            transition={{ duration: 0.26, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="vehicle-detail-title"
            className="bg-white text-zinc-950 border border-zinc-200 w-full max-w-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-5 sm:px-6 py-4 bg-zinc-950 text-white flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1">
                <p className="text-xs text-zinc-400">
                  {vehicle.primaryCategory} · {t.withProfessionalDriver}
                </p>
                <h2
                  id="vehicle-detail-title"
                  className="font-display text-xl sm:text-2xl font-bold tracking-tight"
                >
                  {vehicle.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={`Close details for ${vehicle.name}`}
                className="w-11 h-11 flex items-center justify-center border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto flex-1">
              {/* Studio Vehicle Preview */}
              <div className="relative h-52 sm:h-64 bg-zinc-950 border-b border-zinc-200 overflow-hidden">
                <Image
                  src={vehicle.photoPath ?? visualAsset.src}
                  alt={visualAsset.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-zinc-950/85 to-transparent"
                />
                <p className="absolute bottom-3 left-5 text-[11px] font-mono-tabular text-zinc-300">
                  {visualAsset.visualCaption}
                </p>

                {unitPhotos && unitPhotos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsPhotosOpen(true)}
                    className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-950/80 backdrop-blur-xs border border-zinc-700 hover:border-white text-white text-xs font-semibold rounded-md transition-all shadow-md cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
                    <span>{t.actualUnitPhotos}</span>
                  </button>
                )}
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {vehicle.summary}
                </p>

                <dl className="border-t border-b border-zinc-200 divide-y divide-zinc-200 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-zinc-500">Models / Classification</dt>
                    <dd className="font-medium text-zinc-950 text-right">
                      {vehicle.modelsListed.join(" · ")}
                    </dd>
                  </div>

                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-zinc-500">{t.seatingCapacityLabel}</dt>
                    <dd className="font-medium text-zinc-950 font-mono-tabular text-right">
                      {vehicle.seatingCapacity ?? "Confirmed upon inquiry"}
                    </dd>
                  </div>

                  {vehicle.interiorFeature && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-zinc-500">{t.interiorLabel}</dt>
                      <dd className="font-medium text-zinc-950 text-right">
                        {vehicle.interiorFeature}
                      </dd>
                    </div>
                  )}

                  {vehicle.others && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-zinc-500">{t.othersLabel}</dt>
                      <dd className="font-medium text-zinc-950 text-right">
                        {vehicle.others}
                      </dd>
                    </div>
                  )}

                  {vehicle.colorsAvailable && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-zinc-500">{t.colorLabel}</dt>
                      <dd className="font-medium text-zinc-950 text-right">
                        {vehicle.colorsAvailable.map((c) => c.label).join(" · ")}
                      </dd>
                    </div>
                  )}

                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-zinc-500">{t.driverIncludedLabel}</dt>
                    <dd className="font-semibold text-zinc-950 text-right inline-flex items-center gap-1.5">
                      <ShieldCheck
                        className="w-4 h-4 text-zinc-700"
                        aria-hidden="true"
                      />
                      <span>{t.driverIncludedValue}</span>
                    </dd>
                  </div>
                </dl>

                {vehicle.notes.length > 0 && (
                  <div className="bg-zinc-50 border border-zinc-200 p-4 space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-800">
                      {t.importantNotesTitle}
                    </p>
                    <ul className="space-y-1 text-xs text-zinc-800 list-disc pl-4">
                      {vehicle.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-6 py-4 border-t border-zinc-200 bg-zinc-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                {unitPhotos && unitPhotos.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsPhotosOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-11 bg-white border border-zinc-300 text-zinc-900 text-xs font-semibold rounded-md hover:border-zinc-950 hover:bg-zinc-100 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer shadow-2xs"
                  >
                    <Camera className="w-3.5 h-3.5 text-zinc-700" aria-hidden="true" />
                    <span>{t.actualUnitPhotos}</span>
                  </button>
                )}
                <p className="text-xs text-zinc-500">
                  Exact unit plate, driver details &amp; rates are confirmed
                  directly upon quote request.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const category = vehicle.bookingCategoryValue;
                  onClose();
                  goToBooking({ vehicleCategory: category });
                }}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 bg-zinc-950 text-white text-xs font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.bookThisVehicle}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
