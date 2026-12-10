"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUp } from "lucide-react";
import { useMotionPreference, type ViewportTier } from "../MotionPreferenceContext";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
export const MASK_EASE = [0.16, 1, 0.3, 1] as const;

export interface DeviceMotionConfig {
  tier: ViewportTier;
  reduced: boolean;
  canHover: boolean;
  enableParallax: boolean;
  durationScale: number;
  distancePx: number;
  hasMounted: boolean;
}

/**
 * Deterministic SSR-safe motion hook backed by MotionPreferenceProvider.
 * Returns identical values on SSR and first hydration pass, then updates smoothly post-mount.
 */
export function useDeviceMotionTier(): DeviceMotionConfig {
  const { tier, effectiveReduced, canHover, hasMounted } = useMotionPreference();

  if (!hasMounted) {
    return {
      tier: "desktop",
      reduced: false,
      canHover: true,
      enableParallax: false,
      durationScale: 1,
      distancePx: 32,
      hasMounted: false,
    };
  }

  if (effectiveReduced) {
    return {
      tier,
      reduced: true,
      canHover: false,
      enableParallax: false,
      durationScale: 0.45,
      distancePx: 0,
      hasMounted: true,
    };
  }

  if (tier === "mobile") {
    return {
      tier,
      reduced: false,
      canHover: false,
      enableParallax: false,
      durationScale: 0.82,
      distancePx: 24,
      hasMounted: true,
    };
  }

  if (tier === "tablet") {
    return {
      tier,
      reduced: false,
      canHover,
      enableParallax: true,
      durationScale: 0.92,
      distancePx: 30,
      hasMounted: true,
    };
  }

  return {
    tier,
    reduced: false,
    canHover,
    enableParallax: true,
    durationScale: 1,
    distancePx: 38,
    hasMounted: true,
  };
}

/**
 * Reliable progressive-enhancement scroll reveal hook.
 * - SSR & first hydration render are 100% readable (never stuck at opacity 0).
 * - Immediately after mount, below-the-fold sections arm their entrance state and cleanly trigger
 *   via IntersectionObserver as the visitor scrolls into view on any viewport width.
 */
export function useScrollReveal(
  ref: React.RefObject<HTMLElement | null>,
  {
    immediate = false,
    replay = false,
  }: { immediate?: boolean; replay?: boolean } = {}
) {
  const motionCfg = useDeviceMotionTier();
  // "armed" -> waiting to animate cleanly when scrolled into view
  // "visible" -> animated into final resting composition
  const [phase, setPhase] = useState<"armed" | "visible">(
    immediate ? "visible" : "armed"
  );

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight * 0.95
          ) {
            setPhase("visible");
            if (!replay) {
              observer.disconnect();
            }
          } else if (replay && entry.boundingClientRect.top > window.innerHeight) {
            setPhase("armed");
          }
        }
      },
      {
        threshold: 0.04,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, immediate, replay]);

  return { phase, motionCfg };
}

/**
 * Masked line-by-line editorial typography reveal.
 * Renders identical deterministic DOM across SSR & hydration.
 */
export function EditorialLineReveal({
  children,
  delay = 0,
  immediate = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const { phase, motionCfg } = useScrollReveal(ref, { immediate });

  const animateState =
    phase === "armed"
      ? motionCfg.reduced
        ? { opacity: 0.25, y: 0, skewY: 0 }
        : { opacity: 0.01, y: "105%", skewY: 1.5 }
      : { opacity: 1, y: "0%", skewY: 0 };

  return (
    <span ref={ref} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block origin-bottom-left"
        initial={
          immediate && !motionCfg.reduced
            ? { opacity: 0.9, y: "22%", skewY: 0.6 }
            : false
        }
        animate={animateState}
        transition={{
          duration: (motionCfg.reduced ? 0.22 : 0.72) * motionCfg.durationScale,
          delay: delay * motionCfg.durationScale,
          ease: MASK_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Editorial block reveal with directional glides or scale depth.
 */
export function EditorialReveal({
  children,
  delay = 0,
  direction = "up",
  immediate = false,
  replay = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale" | "none";
  immediate?: boolean;
  replay?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { phase, motionCfg } = useScrollReveal(ref, { immediate, replay });

  const d = motionCfg.distancePx;
  const hiddenPose = motionCfg.reduced
    ? { opacity: 0.25, x: 0, y: 0, scale: 1 }
    : direction === "up"
    ? { opacity: 0, y: d, x: 0, scale: 1 }
    : direction === "left"
    ? { opacity: 0, x: -d, y: 0, scale: 1 }
    : direction === "right"
    ? { opacity: 0, x: d, y: 0, scale: 1 }
    : direction === "scale"
    ? { opacity: 0, x: 0, y: Math.round(d * 0.4), scale: 0.96 }
    : { opacity: 0, x: 0, y: 0, scale: 1 };

  const visiblePose = { opacity: 1, x: 0, y: 0, scale: 1 };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={
        immediate && !motionCfg.reduced
          ? { opacity: 0.85, y: 12, x: 0, scale: 1 }
          : false
      }
      animate={phase === "armed" ? hiddenPose : visiblePose}
      transition={{
        duration: (motionCfg.reduced ? 0.25 : 0.64) * motionCfg.durationScale,
        delay: delay * motionCfg.durationScale,
        ease: LUXURY_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Architectural horizontal rule expansion (origin-left or origin-center GPU scaleX).
 */
export function ExpandingRule({
  className = "bg-zinc-200",
  delay = 0,
  immediate = false,
  origin = "left",
}: {
  className?: string;
  delay?: number;
  immediate?: boolean;
  origin?: "left" | "center";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { phase, motionCfg } = useScrollReveal(ref, { immediate });

  const originClass = origin === "center" ? "origin-center" : "origin-left";

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`h-px w-full ${originClass} ${className}`}
      initial={immediate && !motionCfg.reduced ? { scaleX: 0.3 } : false}
      animate={
        phase === "armed" && !motionCfg.reduced ? { scaleX: 0 } : { scaleX: 1 }
      }
      transition={{
        duration: (motionCfg.reduced ? 0.2 : 0.78) * motionCfg.durationScale,
        delay: delay * motionCfg.durationScale,
        ease: MASK_EASE,
      }}
    />
  );
}

/**
 * Cinematic image reveal supporting directional wipes and curtain shutter opens.
 */
export function ClipImageReveal({
  children,
  delay = 0,
  immediate = false,
  variant = "curtain",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  immediate?: boolean;
  variant?: "curtain" | "wipe-left" | "wipe-right" | "iris";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { phase, motionCfg } = useScrollReveal(ref, { immediate });

  const getHiddenClip = () => {
    if (motionCfg.reduced) {
      return { opacity: 0.25, clipPath: "inset(0% 0% 0% 0%)", scale: 1 };
    }
    switch (variant) {
      case "wipe-left":
        return { opacity: 0.1, clipPath: "inset(0% 100% 0% 0%)", scale: 1.07 };
      case "wipe-right":
        return { opacity: 0.1, clipPath: "inset(0% 0% 0% 100%)", scale: 1.07 };
      case "iris":
        return { opacity: 0.1, clipPath: "inset(10% 10% 10% 10%)", scale: 1.08 };
      case "curtain":
      default:
        return { opacity: 0.1, clipPath: "inset(12% 0% 12% 0%)", scale: 1.06 };
    }
  };

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      initial={
        immediate && !motionCfg.reduced
          ? { opacity: 0.85, clipPath: "inset(4% 0% 4% 0%)", scale: 1.03 }
          : false
      }
      animate={
        phase === "armed"
          ? getHiddenClip()
          : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
      }
      transition={{
        duration: (motionCfg.reduced ? 0.25 : 0.88) * motionCfg.durationScale,
        delay: delay * motionCfg.durationScale,
        ease: MASK_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked vertical depth parallax container.
 * Uses GPU transforms cleanly on Desktop (full offset) & Tablet (gentle dampened offset).
 */
export function ParallaxFrame({
  children,
  offset = 24,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const motionCfg = useDeviceMotionTier();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const activeOffset =
    !motionCfg.hasMounted || motionCfg.reduced
      ? 0
      : motionCfg.tier === "desktop"
      ? offset
      : motionCfg.tier === "tablet"
      ? Math.round(offset * 0.5)
      : 0;

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-activeOffset, activeOffset]
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={activeOffset > 0 ? { y } : undefined}
        className="relative w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Interactive 3D perspective stage for flagship vehicle showcase on Desktop,
 * smoothly degrading to clean touch press feedback on Tablet/Mobile.
 */
export function PerspectiveStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const motionCfg = useDeviceMotionTier();
  const ref = useRef<HTMLDivElement | null>(null);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 200, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 200, damping: 24 });

  const enableTilt =
    motionCfg.hasMounted &&
    !motionCfg.reduced &&
    motionCfg.canHover &&
    motionCfg.tier === "desktop";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYRaw.set(nx * 4.5);
    rotateXRaw.set(-ny * 3.5);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        ref={ref}
        style={enableTilt ? { rotateX, rotateY } : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Restrained cursor-responsive container for primary desktop CTAs.
 * Deterministic DOM container matching SSR & client identically.
 */
export function MagneticAction({
  children,
  strength = 5,
  className = "inline-block",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const motionCfg = useDeviceMotionTier();
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.5 });

  const isInteractive =
    motionCfg.hasMounted && motionCfg.canHover && !motionCfg.reduced;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isInteractive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(relX * strength * 2);
    rawY.set(relY * strength * 2);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={isInteractive ? { x, y } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Razor-thin luxury monochrome top scroll progress indicator.
 * Always rendered with identical DOM on SSR & hydration to eliminate mismatch errors.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const motionCfg = useDeviceMotionTier();

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        opacity: motionCfg.hasMounted && motionCfg.reduced ? 0 : 1,
      }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-zinc-950 origin-left z-[60] pointer-events-none transition-opacity duration-200"
    />
  );
}

/**
 * Subtle Back-to-Top button appearing smoothly only after scrolling deep down the page.
 */
export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const motionCfg = useDeviceMotionTier();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleTop = () => {
    window.scrollTo({
      top: 0,
      behavior: motionCfg.reduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2, ease: LUXURY_EASE }}
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-zinc-950/90 backdrop-blur-md text-white border border-zinc-700/80 shadow-lg flex items-center justify-center hover:bg-zinc-900 hover:border-zinc-500 active:scale-95 transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
