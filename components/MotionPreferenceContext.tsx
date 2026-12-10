"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { MotionConfig } from "motion/react";
import {
  getMotionStatusSummary,
  MOTION_PREFERENCE_STORAGE_KEY,
  parseStoredMotionMode,
  resolveReducedMotion,
  type MotionPreferenceMode,
} from "@/lib/motion-preference";

export type ViewportTier = "mobile" | "tablet" | "desktop";

interface MotionPreferenceContextValue {
  mode: MotionPreferenceMode;
  setMode: (next: MotionPreferenceMode) => void;
  osPrefersReduced: boolean;
  effectiveReduced: boolean;
  hasMounted: boolean;
  tier: ViewportTier;
  canHover: boolean;
  statusSummary: string;
}

const MotionPreferenceContext =
  createContext<MotionPreferenceContextValue | null>(null);

function subscribeMount(callback: () => void) {
  // Dispatches on next tick so client mounts cleanly
  const id = requestAnimationFrame(callback);
  return () => cancelAnimationFrame(id);
}

function subscribeMedia(callback: () => void) {
  const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
  window.addEventListener("resize", callback, { passive: true });
  motionMq.addEventListener("change", callback);
  hoverMq.addEventListener("change", callback);
  return () => {
    window.removeEventListener("resize", callback);
    motionMq.removeEventListener("change", callback);
    hoverMq.removeEventListener("change", callback);
  };
}

export function MotionPreferenceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const hasMounted = useSyncExternalStore(
    subscribeMount,
    () => true,
    () => false
  );

  const osPrefersReduced = useSyncExternalStore(
    subscribeMedia,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const tier = useSyncExternalStore(
    subscribeMedia,
    (): ViewportTier => {
      const w = window.innerWidth;
      if (w < 768) return "mobile";
      if (w < 1280) return "tablet";
      return "desktop";
    },
    (): ViewportTier => "desktop"
  );

  const canHover = useSyncExternalStore(
    subscribeMedia,
    () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    () => true
  );

  // User-explicit override mode
  const [explicitMode, setExplicitMode] =
    useState<MotionPreferenceMode | null>(null);

  // Sync with localStorage on client
  const storedMode = useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      return () => window.removeEventListener("storage", callback);
    },
    (): MotionPreferenceMode => {
      try {
        const stored = window.localStorage.getItem(
          MOTION_PREFERENCE_STORAGE_KEY
        );
        return parseStoredMotionMode(stored);
      } catch {
        return "system";
      }
    },
    (): MotionPreferenceMode => "system"
  );

  const mode = explicitMode ?? storedMode;

  const setMode = useCallback((next: MotionPreferenceMode) => {
    setExplicitMode(next);
    try {
      window.localStorage.setItem(MOTION_PREFERENCE_STORAGE_KEY, next);
      window.dispatchEvent(new Event("storage"));
    } catch {
      // Ignore private storage errors
    }
  }, []);

  const effectiveReduced = resolveReducedMotion(mode, osPrefersReduced);

  useEffect(() => {
    if (!hasMounted) return;
    document.documentElement.dataset.motionMode = effectiveReduced
      ? "reduced"
      : "full";
  }, [hasMounted, effectiveReduced]);

  const statusSummary = getMotionStatusSummary(mode, osPrefersReduced);

  const value = useMemo<MotionPreferenceContextValue>(
    () => ({
      mode,
      setMode,
      osPrefersReduced,
      effectiveReduced,
      hasMounted,
      tier,
      canHover,
      statusSummary,
    }),
    [
      mode,
      setMode,
      osPrefersReduced,
      effectiveReduced,
      hasMounted,
      tier,
      canHover,
      statusSummary,
    ]
  );

  const motionConfigReduced = hasMounted && effectiveReduced ? "always" : "never";

  return (
    <MotionPreferenceContext.Provider value={value}>
      <MotionConfig reducedMotion={motionConfigReduced}>{children}</MotionConfig>
    </MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  const ctx = useContext(MotionPreferenceContext);
  if (!ctx) {
    throw new Error(
      "useMotionPreference must be used within MotionPreferenceProvider"
    );
  }
  return ctx;
}
