"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { useAppNavigation } from "./NavigationContext";

export interface BookingPreset {
  vehicleCategory?: string;
  tripType?: string;
  additionalRequests?: string;
}

interface InquiryContextValue {
  preset: BookingPreset;
  presetVersion: number;
  goToBooking: (nextPreset?: BookingPreset) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const { navigate } = useAppNavigation();
  const [preset, setPreset] = useState<BookingPreset>({});
  const [presetVersion, setPresetVersion] = useState(0);

  const goToBooking = useCallback(
    (nextPreset: BookingPreset = {}) => {
      setPreset(nextPreset);
      setPresetVersion((v) => v + 1);

      const params = new URLSearchParams();
      if (nextPreset.vehicleCategory) {
        params.set("vehicle", nextPreset.vehicleCategory);
      }
      if (nextPreset.tripType) {
        params.set("trip", nextPreset.tripType);
      }
      const query = params.toString();
      navigate(query ? `/book?${query}` : "/book");
    },
    [navigate]
  );

  return (
    <InquiryContext.Provider value={{ preset, presetVersion, goToBooking }}>
      {children}
    </InquiryContext.Provider>
  );
}

export function useBookingNavigation() {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error(
      "useBookingNavigation must be used within InquiryProvider"
    );
  }
  return ctx;
}
