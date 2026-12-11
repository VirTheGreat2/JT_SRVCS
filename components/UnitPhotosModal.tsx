"use client";

import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight, X, Camera } from "lucide-react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { LUXURY_EASE, useDeviceMotionTier } from "./motion/MotionPrimitives";

interface UnitPhotosModalProps {
  vehicleName: string;
  images: StaticImageData[] | null;
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
}

export default function UnitPhotosModal({
  vehicleName,
  images,
  isOpen,
  onClose,
  initialIndex = 0,
}: UnitPhotosModalProps) {
  const motionCfg = useDeviceMotionTier();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync index when modal opens or initialIndex changes
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
    }
  }, [isOpen, initialIndex]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  const photoCount = images?.length ?? 0;

  const handlePrev = useCallback(() => {
    if (!photoCount) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + photoCount) % photoCount);
  }, [photoCount]);

  const handleNext = useCallback(() => {
    if (!photoCount) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % photoCount);
  }, [photoCount]);

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  // Mobile swipe handler
  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -40 || info.velocity.x < -250) {
      handleNext();
    } else if (info.offset.x > 40 || info.velocity.x > 250) {
      handlePrev();
    }
  };

  if (!isOpen || !images || images.length === 0 || !mounted) return null;

  const activeImage = images[currentIndex];

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={motionCfg.reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={motionCfg.reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: LUXURY_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-zinc-950/95 backdrop-blur-md flex flex-col justify-between select-none overflow-hidden"
        >
          {/* Lightbox Header */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="px-4 sm:px-6 py-4 bg-zinc-950/80 border-b border-zinc-800/80 flex items-center justify-between gap-4 z-10 shrink-0"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <Camera className="w-4 h-4 text-zinc-300" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-semibold text-white truncate font-display">
                  {vehicleName}
                </h3>
                <p className="text-xs text-zinc-400 font-mono-tabular">
                  Actual Unit Photo Gallery
                </p>
              </div>
            </div>

            {/* Counter & Close */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-xs text-xs text-zinc-300 font-mono-tabular">
                {currentIndex + 1} / {photoCount}
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo gallery"
                className="w-10 h-10 flex items-center justify-center rounded-md border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Main Stage / Image Viewer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 w-full flex items-center justify-center p-2 sm:p-6 overflow-hidden min-h-0"
          >
            {/* Desktop Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="hidden sm:flex absolute left-4 sm:left-6 z-20 w-12 h-12 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/80 text-white items-center justify-center backdrop-blur-xs transition-all active:scale-95 cursor-pointer shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>

            {/* Image Container with Framer Motion Swipe */}
            <div className="relative w-full h-full max-w-5xl max-h-[80vh] flex items-center justify-center min-w-0 min-h-0 overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  drag={motionCfg.reduced ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={handleDragEnd}
                  initial={
                    motionCfg.reduced
                      ? { opacity: 0.8 }
                      : { opacity: 0, x: direction * 50 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    motionCfg.reduced
                      ? { opacity: 0.8 }
                      : { opacity: 0, x: direction * -50 }
                  }
                  transition={{
                    duration: (motionCfg.reduced ? 0.15 : 0.25) * motionCfg.durationScale,
                    ease: LUXURY_EASE,
                  }}
                  className="absolute inset-0 flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing"
                >
                  <Image
                    src={activeImage}
                    alt={`${vehicleName} actual unit photo ${currentIndex + 1}`}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    priority
                    className="object-contain select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Desktop Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="hidden sm:flex absolute right-4 sm:right-6 z-20 w-12 h-12 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/80 text-white items-center justify-center backdrop-blur-xs transition-all active:scale-95 cursor-pointer shadow-lg"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Footer & Navigation Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="px-4 py-3.5 bg-zinc-950/90 border-t border-zinc-800/80 flex items-center justify-between gap-4 z-10 shrink-0"
          >
            {/* Mobile Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="sm:hidden flex items-center gap-1.5 px-3.5 py-2 min-h-10 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-200 active:scale-95 transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Prev</span>
            </button>

            {/* Thumbnail Indicator Dots / Strip */}
            <div className="flex items-center gap-1.5 mx-auto overflow-x-auto hide-scrollbar max-w-[200px] sm:max-w-md py-1">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setDirection(idx >= currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  aria-label={`Go to photo ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? "w-6 bg-white"
                      : "w-2 bg-zinc-700 hover:bg-zinc-500"
                  }`}
                />
              ))}
            </div>

            {/* Mobile Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="sm:hidden flex items-center gap-1.5 px-3.5 py-2 min-h-10 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-200 active:scale-95 transition-transform cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
