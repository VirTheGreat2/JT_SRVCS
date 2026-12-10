"use client";

import React, { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS_INFO } from "@/lib/data/business";
import {
  buildBookingSummaryText,
  buildMailtoUrl,
  buildWhatsAppBookingUrl,
  getBookingCompletionProgress,
  TRIP_TYPE_OPTIONS,
  validateBookingForm,
  VEHICLE_CATEGORY_OPTIONS,
  type BookingFormData,
  type BookingValidationErrors,
} from "@/lib/booking";
import { LUXURY_EASE, useDeviceMotionTier } from "./motion/MotionPrimitives";

interface BookingFormProps {
  initialVehicleCategory?: string;
  initialTripType?: string;
  initialAdditionalRequests?: string;
}

const emptySubscribe = () => () => {};

export default function BookingForm({
  initialVehicleCategory = "",
  initialTripType = "",
  initialAdditionalRequests = "",
}: BookingFormProps) {
  const motionCfg = useDeviceMotionTier();

  const [formData, setFormData] = useState<BookingFormData>(() => ({
    fullName: "",
    contactNumber: "",
    email: "",
    vehicleCategory: initialVehicleCategory,
    passengers: "1",
    travelDate: "",
    pickupTime: "",
    pickupLocation: "",
    destination: "",
    tripType: initialTripType,
    additionalRequests: initialAdditionalRequests,
  }));

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedData, setSubmittedData] = useState<BookingFormData | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const todayStr = useSyncExternalStore(
    emptySubscribe,
    () => new Date().toISOString().split("T")[0],
    () => ""
  );

  const progress = getBookingCompletionProgress(formData);

  const updateField = (key: keyof BookingFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateBookingForm(formData, todayStr);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmittedData(null);
      return;
    }
    setErrors({});
    setSubmittedData({ ...formData });
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(
        buildBookingSummaryText(submittedData)
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    "w-full px-4 py-3 min-h-12 text-base border border-zinc-400 rounded-md bg-white text-zinc-950 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zinc-950/20 focus:border-zinc-950";

  return (
    <AnimatePresence mode="wait">
      {submittedData ? (
        <motion.div
          key="booking-submitted"
          initial={motionCfg.reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={motionCfg.reduced ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: LUXURY_EASE }}
          role="status"
          aria-live="polite"
          className="bg-white border border-zinc-200 p-5 sm:p-8 space-y-6"
        >
          <div className="flex items-start gap-4 pb-5 border-b border-zinc-200">
            <div className="w-11 h-11 bg-zinc-950 text-white flex items-center justify-center rounded-sm shrink-0">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Booking Request Ready
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                Review &amp; Send Your Booking Request
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                This form prepares a{" "}
                <strong className="text-zinc-950">Booking Request</strong> (not
                an instant confirmed reservation). Rates, exact vehicle
                assignment, and schedule availability will be confirmed directly
                by {BUSINESS_INFO.name}.
              </p>
            </div>
          </div>

          {/* Summary Output */}
          <div className="bg-zinc-50 border border-zinc-200 p-5">
            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-zinc-800 leading-relaxed">
              {buildBookingSummaryText(submittedData)}
            </pre>
          </div>

          {/* Send Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href={buildMailtoUrl(submittedData)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-11 bg-zinc-950 text-white text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Send via Email</span>
            </a>

            <a
              href={buildWhatsAppBookingUrl(submittedData)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-11 border border-zinc-300 bg-white text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:border-zinc-950 active:scale-[0.98] transition-all"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-11 border border-zinc-300 bg-zinc-50 text-zinc-950 text-xs sm:text-sm font-semibold rounded-md hover:bg-zinc-100 active:scale-[0.98] transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied Summary</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-600">
            <p>
              Need immediate assistance? Call{" "}
              <a
                href={BUSINESS_INFO.telHref}
                className="font-semibold text-zinc-950 underline font-mono-tabular"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>{" "}
              (WhatsApp availability on this number subject to team
              confirmation).
            </p>

            <button
              type="button"
              onClick={() => setSubmittedData(null)}
              className="text-xs font-semibold text-zinc-950 editorial-link self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer py-1.5"
            >
              Edit Request Details
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="booking-form"
          initial={motionCfg.reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={motionCfg.reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: LUXURY_EASE }}
          onSubmit={handleSubmit}
          noValidate
          className="bg-white border border-zinc-300 p-5 sm:p-8 space-y-8 shadow-sm"
        >
          {/* Header + Progress Indicator */}
          <div className="space-y-4 pb-5 border-b-2 border-zinc-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950">
                  Booking &amp; Quote Request Form
                </h2>
                <p className="text-xs sm:text-sm text-zinc-800 font-medium mt-1">
                  All vehicle bookings include a professional driver. Complete
                  your trip details below to receive a customized quote.
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 shrink-0">
                <ShieldCheck
                  className="w-4 h-4 text-zinc-950"
                  aria-hidden="true"
                />
                <span>With Professional Driver</span>
              </span>
            </div>

            {/* Clean Step Completion Bar */}
            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-700">
                <div className="flex items-center gap-3">
                  <span
                    className={
                      progress.sectionsReady.contact
                        ? "font-bold text-zinc-950"
                        : "font-semibold text-zinc-700"
                    }
                  >
                    01. Contact
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      progress.sectionsReady.selection
                        ? "font-bold text-zinc-950"
                        : "font-semibold text-zinc-700"
                    }
                  >
                    02. Vehicle &amp; Trip
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      progress.sectionsReady.itinerary
                        ? "font-bold text-zinc-950"
                        : "font-semibold text-zinc-700"
                    }
                  >
                    03. Schedule &amp; Route
                  </span>
                </div>
                <span className="font-mono-tabular text-zinc-950 font-semibold">
                  {progress.completedCount}/{progress.totalRequired} required
                </span>
              </div>

              <div className="h-1 w-full bg-zinc-100 overflow-hidden">
                <motion.div
                  className="h-full bg-zinc-950 origin-left"
                  initial={false}
                  animate={{ scaleX: progress.percent / 100 }}
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                />
              </div>
            </div>
          </div>

          <AnimatePresence>
            {Object.keys(errors).length > 0 && (
              <motion.div
                initial={motionCfg.reduced ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={motionCfg.reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                role="alert"
                className="bg-red-50 border border-red-200 text-red-900 px-4 py-3 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <AlertCircle
                  className="w-4 h-4 text-red-700 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold">
                    Please review the {Object.keys(errors).length} highlighted{" "}
                    {Object.keys(errors).length === 1 ? "field" : "fields"}{" "}
                    below before submitting.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 01. Passenger Contact Details */}
          <fieldset className="space-y-4">
            <legend className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-950 bg-white pr-2">
              01. Passenger Contact Details
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-fullName"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Full Name <span className="text-red-700">*</span>
                </label>
                <input
                  id="booking-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Juan Dela Cruz"
                  value={formData.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  className={`${inputBase} ${
                    errors.fullName
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-700 font-medium">{errors.fullName}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="booking-contactNumber"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Contact Number <span className="text-red-700">*</span>
                </label>
                <input
                  id="booking-contactNumber"
                  name="contactNumber"
                  type="tel"
                  autoComplete="tel"
                  placeholder="0917-000-0000"
                  value={formData.contactNumber}
                  onChange={(e) => updateField("contactNumber", e.target.value)}
                  aria-invalid={Boolean(errors.contactNumber)}
                  className={`${inputBase} font-mono-tabular ${
                    errors.contactNumber
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                />
                {errors.contactNumber && (
                  <p className="text-xs text-red-700 font-medium">{errors.contactNumber}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Email Address <span className="text-red-700">*</span>
                </label>
                <input
                  id="booking-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  className={`${inputBase} ${
                    errors.email
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-700 font-medium">{errors.email}</p>
                )}
              </div>
            </div>
          </fieldset>

          {/* 02. Vehicle, Trip Type, Passengers */}
          <fieldset className="space-y-4 pt-6 border-t-2 border-zinc-300">
            <legend className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-950 bg-white px-2">
              02. Vehicle Category &amp; Trip Type
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-vehicleCategory"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Preferred Vehicle Category{" "}
                  <span className="text-red-700">*</span>
                </label>
                <select
                  id="booking-vehicleCategory"
                  name="vehicleCategory"
                  value={formData.vehicleCategory}
                  onChange={(e) =>
                    updateField("vehicleCategory", e.target.value)
                  }
                  aria-invalid={Boolean(errors.vehicleCategory)}
                  className={`${inputBase} ${
                    errors.vehicleCategory
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                >
                  <option value="">Select vehicle category</option>
                  {VEHICLE_CATEGORY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.vehicleCategory && (
                  <p className="text-xs text-red-700 font-medium">
                    {errors.vehicleCategory}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="booking-tripType"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Type of Trip <span className="text-red-700">*</span>
                </label>
                <select
                  id="booking-tripType"
                  name="tripType"
                  value={formData.tripType}
                  onChange={(e) => updateField("tripType", e.target.value)}
                  aria-invalid={Boolean(errors.tripType)}
                  className={`${inputBase} ${
                    errors.tripType
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                >
                  <option value="">Select type of trip</option>
                  {TRIP_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.tripType && (
                  <p className="text-xs text-red-700 font-medium">{errors.tripType}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="booking-passengers"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Number of Passengers <span className="text-red-700">*</span>
                </label>
                <input
                  id="booking-passengers"
                  name="passengers"
                  type="number"
                  min={1}
                  step={1}
                  value={formData.passengers}
                  onChange={(e) => updateField("passengers", e.target.value)}
                  aria-invalid={Boolean(errors.passengers)}
                  className={`${inputBase} font-mono-tabular ${
                    errors.passengers
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                />
                {errors.passengers && (
                  <p className="text-xs text-red-700 font-medium">{errors.passengers}</p>
                )}
              </div>
            </div>
          </fieldset>

          {/* 03. Schedule, Route & Additional Instructions */}
          <fieldset className="space-y-5 pt-6 border-t-2 border-zinc-300">
            <legend className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-950 bg-white px-2">
              03. Schedule, Route &amp; Instructions
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-travelDate"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Travel Date <span className="text-red-700">*</span>
                </label>
                <input
                  id="booking-travelDate"
                  name="travelDate"
                  type="date"
                  min={todayStr}
                  value={formData.travelDate}
                  onChange={(e) => updateField("travelDate", e.target.value)}
                  aria-invalid={Boolean(errors.travelDate)}
                  className={`${inputBase} font-mono-tabular ${
                    errors.travelDate
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                />
                {errors.travelDate && (
                  <p className="text-xs text-red-700 font-medium">{errors.travelDate}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="booking-pickupTime"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Preferred Pick-Up Time <span className="text-red-700">*</span>
                </label>
                <input
                  id="booking-pickupTime"
                  name="pickupTime"
                  type="time"
                  value={formData.pickupTime}
                  onChange={(e) => updateField("pickupTime", e.target.value)}
                  aria-invalid={Boolean(errors.pickupTime)}
                  className={`${inputBase} font-mono-tabular ${
                    errors.pickupTime
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                />
                {errors.pickupTime && (
                  <p className="text-xs text-red-700 font-medium">{errors.pickupTime}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="booking-pickupLocation"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Pick-Up Location <span className="text-red-700">*</span>
                </label>
                <input
                  id="booking-pickupLocation"
                  name="pickupLocation"
                  type="text"
                  placeholder="e.g., NAIA Terminal 3, Quezon City, or Sta. Cruz, Laguna"
                  value={formData.pickupLocation}
                  onChange={(e) =>
                    updateField("pickupLocation", e.target.value)
                  }
                  aria-invalid={Boolean(errors.pickupLocation)}
                  className={`${inputBase} ${
                    errors.pickupLocation
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                />
                {errors.pickupLocation && (
                  <p className="text-xs text-red-700 font-medium">
                    {errors.pickupLocation}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="booking-destination"
                  className="block text-xs font-bold text-zinc-950"
                >
                  Destination / Drop-Off Location{" "}
                  <span className="text-red-700">*</span>
                </label>
                <input
                  id="booking-destination"
                  name="destination"
                  type="text"
                  placeholder="e.g., BGC Hotel, Tagaytay, Clark, or Baguio"
                  value={formData.destination}
                  onChange={(e) => updateField("destination", e.target.value)}
                  aria-invalid={Boolean(errors.destination)}
                  className={`${inputBase} ${
                    errors.destination
                      ? "border-red-600 focus:border-red-700 focus:ring-red-200"
                      : "border-zinc-400"
                  }`}
                />
                {errors.destination && (
                  <p className="text-xs text-red-700 font-medium">{errors.destination}</p>
                )}
              </div>
            </div>

            {/* Additional Requests / Instructions */}
            <div className="space-y-1.5">
              <label
                htmlFor="booking-additionalRequests"
                className="block text-xs font-bold text-zinc-950"
              >
                Additional Requests / Instructions
              </label>
              <textarea
                id="booking-additionalRequests"
                name="additionalRequests"
                rows={4}
                placeholder="Share preferred vehicle color (e.g., White or Black Alphard), luggage notes, corporate Sales Invoice billing details, or multi-stop itinerary notes."
                value={formData.additionalRequests}
                onChange={(e) =>
                  updateField("additionalRequests", e.target.value)
                }
                className="w-full px-4 py-3 min-h-28 text-base border border-zinc-400 rounded-md bg-white text-zinc-950 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zinc-950/20 focus:border-zinc-950"
              />
            </div>
          </fieldset>

          {/* Submit Bar */}
          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-zinc-500">
              Direct desk:{" "}
              <a
                href={BUSINESS_INFO.telHref}
                className="font-semibold text-zinc-900 underline font-mono-tabular"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>{" "}
              · {BUSINESS_INFO.email}
            </p>

            <button
              type="submit"
              className="group w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-6 py-3 bg-zinc-950 text-white text-sm font-semibold rounded-md hover:bg-zinc-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Submit Booking Request</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
