import { BUSINESS_INFO } from "./data/business";

export const VEHICLE_CATEGORY_OPTIONS = [
  "Sedan",
  "MPV",
  "Toyota Grandia Tourer",
  "Toyota Alphard Executive Lounge",
  "Toyota Hiace Super Grandia Elite",
  "SUV",
  "Van",
  "VIP Van",
  "Coaster",
  "Bus",
  "Other / Not Sure",
] as const;

export const TRIP_TYPE_OPTIONS = [
  "Day Tour",
  "Overnight Trip",
  "Multi-Day Trip",
  "Airport Transfer",
  "Hotel Transfer",
  "Pick-Up / Drop-Off",
  "Weekend Getaway",
  "Corporate Event",
  "Team Building",
  "Bridal Car Service",
  "Other",
] as const;

export interface BookingFormData {
  fullName: string;
  contactNumber: string;
  email: string;
  vehicleCategory: string;
  passengers: string;
  travelDate: string;
  pickupTime: string;
  pickupLocation: string;
  destination: string;
  tripType: string;
  additionalRequests: string;
}

export type BookingValidationErrors = Partial<
  Record<keyof BookingFormData, string>
>;

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (!/^[0-9+\s()-]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidEmailAddress(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function isValidTravelDate(
  dateStr: string,
  minDateStr?: string
): boolean {
  const trimmed = dateStr.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return false;
  const parsed = new Date(`${trimmed}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  const [y, m, d] = trimmed.split("-").map(Number);
  if (
    parsed.getFullYear() !== y ||
    parsed.getMonth() + 1 !== m ||
    parsed.getDate() !== d
  ) {
    return false;
  }
  if (minDateStr && trimmed < minDateStr) {
    return false;
  }
  return true;
}

export function validateBookingForm(
  data: BookingFormData,
  minDateStr?: string
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!isValidPhoneNumber(data.contactNumber)) {
    errors.contactNumber =
      "Please enter a valid contact number (e.g., 0917-590-1035).";
  }

  if (!isValidEmailAddress(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.vehicleCategory.trim()) {
    errors.vehicleCategory = "Please select a preferred vehicle category.";
  }

  const passengerCount = Number(data.passengers);
  if (
    !data.passengers.trim() ||
    !Number.isInteger(passengerCount) ||
    passengerCount < 1
  ) {
    errors.passengers = "Please enter at least 1 passenger.";
  }

  if (!data.travelDate.trim()) {
    errors.travelDate = "Please select your travel date.";
  } else if (!isValidTravelDate(data.travelDate, minDateStr)) {
    errors.travelDate = minDateStr
      ? "Please select today or a future travel date."
      : "Please enter a valid travel date.";
  }

  if (!data.pickupTime.trim()) {
    errors.pickupTime = "Please enter your preferred pick-up time.";
  }

  if (!data.pickupLocation.trim() || data.pickupLocation.trim().length < 2) {
    errors.pickupLocation = "Please enter your pick-up location.";
  }

  if (!data.destination.trim() || data.destination.trim().length < 2) {
    errors.destination = "Please enter your destination or drop-off location.";
  }

  if (!data.tripType.trim()) {
    errors.tripType = "Please select a type of trip.";
  }

  return errors;
}

export function buildBookingSummaryText(data: BookingFormData): string {
  const lines = [
    `BOOKING REQUEST — ${BUSINESS_INFO.name} (${BUSINESS_INFO.shortBrand})`,
    "Service Mode: Car / Van Rental with Professional Driver",
    "",
    `Full Name: ${data.fullName.trim()}`,
    `Contact Number: ${data.contactNumber.trim()}`,
    `Email Address: ${data.email.trim()}`,
    `Preferred Vehicle Category: ${data.vehicleCategory}`,
    `Number of Passengers: ${data.passengers.trim()}`,
    `Travel Date: ${data.travelDate}`,
    `Preferred Pick-Up Time: ${data.pickupTime.trim()}`,
    `Pick-Up Location: ${data.pickupLocation.trim()}`,
    `Destination / Drop-Off Location: ${data.destination.trim()}`,
    `Type of Trip: ${data.tripType}`,
  ];

  const requests = data.additionalRequests.trim();
  if (requests) {
    lines.push("", `Additional Requests / Instructions: ${requests}`);
  }

  lines.push(
    "",
    "Note: This is a Booking Request pending rate quote, vehicle assignment, and schedule confirmation from Juan Transport Services."
  );

  return lines.join("\n");
}

export function buildMailtoUrl(data: BookingFormData): string {
  const subject = `Booking Request: ${data.tripType} (${data.vehicleCategory}) — ${data.fullName.trim()}`;
  const body = buildBookingSummaryText(data);
  return `${BUSINESS_INFO.mailtoHref}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppBookingUrl(data: BookingFormData): string {
  const body = buildBookingSummaryText(data);
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(body)}`;
}

export interface BookingCompletionProgress {
  completedCount: number;
  totalRequired: number;
  percent: number;
  sectionsReady: {
    contact: boolean;
    selection: boolean;
    itinerary: boolean;
  };
}

export function getBookingCompletionProgress(
  data: BookingFormData
): BookingCompletionProgress {
  const passengerNum = Number(data.passengers);
  const checks = {
    fullName: data.fullName.trim().length >= 2,
    contactNumber: isValidPhoneNumber(data.contactNumber),
    email: isValidEmailAddress(data.email),
    vehicleCategory: data.vehicleCategory.trim().length > 0,
    tripType: data.tripType.trim().length > 0,
    passengers:
      data.passengers.trim().length > 0 &&
      Number.isInteger(passengerNum) &&
      passengerNum >= 1,
    travelDate: data.travelDate.trim().length > 0,
    pickupTime: data.pickupTime.trim().length > 0,
    pickupLocation: data.pickupLocation.trim().length >= 2,
    destination: data.destination.trim().length >= 2,
  };

  const completedCount = Object.values(checks).filter(Boolean).length;
  const totalRequired = 10;

  return {
    completedCount,
    totalRequired,
    percent: Math.round((completedCount / totalRequired) * 100),
    sectionsReady: {
      contact: checks.fullName && checks.contactNumber && checks.email,
      selection: checks.vehicleCategory && checks.tripType && checks.passengers,
      itinerary:
        checks.travelDate &&
        checks.pickupTime &&
        checks.pickupLocation &&
        checks.destination,
    },
  };
}

