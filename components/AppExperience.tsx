"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { useAppNavigation } from "./NavigationContext";
import { LUXURY_EASE, useDeviceMotionTier } from "./motion/MotionPrimitives";
import HomeShowcase from "./HomeShowcase";
import FleetShowroom from "./FleetShowroom";
import ServicesShowcase from "./ServicesShowcase";
import AboutSection from "./AboutSection";
import ContactHub from "./ContactHub";
import BookPageClient from "./BookPageClient";

const KNOWN_ROUTES = new Set([
  "/",
  "/fleet",
  "/services",
  "/about",
  "/book",
  "/inquire",
  "/contact",
]);

export default function AppExperience({
  fallbackChildren,
}: {
  fallbackChildren?: React.ReactNode;
}) {
  const { pathname } = useAppNavigation();
  const motionCfg = useDeviceMotionTier();

  const renderActiveRoute = () => {
    switch (pathname) {
      case "/":
        return <HomeShowcase />;
      case "/fleet":
        return <FleetShowroom />;
      case "/services":
        return <ServicesShowcase />;
      case "/about":
        return <AboutSection />;
      case "/book":
      case "/inquire":
        return <BookPageClient />;
      case "/contact":
        return <ContactHub />;
      default:
        return fallbackChildren ?? <HomeShowcase />;
    }
  };

  if (!KNOWN_ROUTES.has(pathname) && fallbackChildren) {
    return <>{fallbackChildren}</>;
  }

  const transitionDuration = motionCfg.reduced
    ? 0
    : 0.22 * motionCfg.durationScale;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={motionCfg.reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={motionCfg.reduced ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: transitionDuration, ease: LUXURY_EASE }}
      >
        {renderActiveRoute()}
      </motion.div>
    </AnimatePresence>
  );
}
