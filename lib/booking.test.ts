import test from "node:test";
import assert from "node:assert/strict";
import {
  buildBookingSummaryText,
  buildMailtoUrl,
  buildWhatsAppBookingUrl,
  getBookingCompletionProgress,
  isValidEmailAddress,
  isValidPhoneNumber,
  isValidTravelDate,
  validateBookingForm,
  type BookingFormData,
} from "./booking";
import { filterFleetEntries, getCategoryCounts } from "./fleet-utils";

const VALID_BOOKING: BookingFormData = {
  fullName: "Marco Dela Cruz",
  contactNumber: "0917-590-1035",
  email: "marco@example.com",
  vehicleCategory: "Toyota Grandia Tourer",
  passengers: "10",
  travelDate: "2027-03-15",
  pickupTime: "07:30",
  pickupLocation: "Quezon City",
  destination: "Tagaytay City",
  tripType: "Day Tour",
  additionalRequests: "Please include child luggage space if available.",
};

test("phone and email validators accept valid inputs and reject invalid ones", () => {
  assert.equal(isValidPhoneNumber("0917-590-1035"), true);
  assert.equal(isValidPhoneNumber("+63 917 590 1035"), true);
  assert.equal(isValidPhoneNumber("123"), false);
  assert.equal(isValidPhoneNumber("abc-def"), false);

  assert.equal(isValidEmailAddress("juantransportph@gmail.com"), true);
  assert.equal(isValidEmailAddress("invalid-email"), false);
  assert.equal(isValidEmailAddress(""), false);
});

test("travel date validator checks calendar validity and optional minimum date", () => {
  assert.equal(isValidTravelDate("2027-03-15", "2026-12-09"), true);
  assert.equal(isValidTravelDate("2025-01-01", "2026-12-09"), false);
  assert.equal(isValidTravelDate("2027-02-30"), false);
});

test("validateBookingForm catches missing required fields and passes valid payload", () => {
  const emptyErrors = validateBookingForm({
    fullName: "",
    contactNumber: "",
    email: "",
    vehicleCategory: "",
    passengers: "0",
    travelDate: "",
    pickupTime: "",
    pickupLocation: "",
    destination: "",
    tripType: "",
    additionalRequests: "",
  });

  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.contactNumber);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.vehicleCategory);
  assert.ok(emptyErrors.passengers);
  assert.ok(emptyErrors.travelDate);
  assert.ok(emptyErrors.pickupTime);
  assert.ok(emptyErrors.pickupLocation);
  assert.ok(emptyErrors.destination);
  assert.ok(emptyErrors.tripType);

  const validErrors = validateBookingForm(VALID_BOOKING, "2026-12-09");
  assert.deepEqual(validErrors, {});
});

test("booking summary and links contain Juan Transport details and form fields", () => {
  const summary = buildBookingSummaryText(VALID_BOOKING);
  assert.match(summary, /Juan Transport Services/);
  assert.match(summary, /Toyota Grandia Tourer/);
  assert.match(summary, /With Professional Driver/i);
  assert.match(summary, /Booking Request pending/i);

  const mailto = buildMailtoUrl(VALID_BOOKING);
  assert.ok(mailto.startsWith("mailto:juantransportph@gmail.com?subject="));

  const waUrl = buildWhatsAppBookingUrl(VALID_BOOKING);
  assert.ok(waUrl.startsWith("https://wa.me/639175901035?text="));
});

test("fleet category filtering returns accurate entries and counts", () => {
  const all = filterFleetEntries("All Vehicles");
  assert.equal(all.length, 10);

  const vans = filterFleetEntries("Van");
  assert.equal(vans.length, 2);
  assert.ok(vans.some((v) => v.name === "Toyota Grandia Tourer"));

  const vipVans = filterFleetEntries("VIP Van");
  assert.equal(vipVans.length, 3);
  assert.ok(vipVans.some((v) => v.name === "Toyota Alphard Executive Lounge"));
  assert.ok(vipVans.some((v) => v.name === "Toyota Hiace Super Grandia Elite"));

  const counts = getCategoryCounts();
  assert.equal(counts.Sedan, 1);
  assert.equal(counts.MPV, 1);
  assert.equal(counts["Premium/VIP"], 2);
  assert.equal(counts.Coaster, 1);
  assert.equal(counts.Bus, 1);
});

test("getBookingCompletionProgress accurately computes required section readiness", () => {
  const partial = getBookingCompletionProgress({
    fullName: "Ana Santos",
    contactNumber: "0917-590-1035",
    email: "ana@example.com",
    vehicleCategory: "",
    passengers: "1",
    travelDate: "",
    pickupTime: "",
    pickupLocation: "",
    destination: "",
    tripType: "",
    additionalRequests: "",
  });

  assert.equal(partial.sectionsReady.contact, true);
  assert.equal(partial.sectionsReady.selection, false);
  assert.equal(partial.sectionsReady.itinerary, false);
  assert.equal(partial.completedCount, 4);
  assert.equal(partial.percent, 40);

  const complete = getBookingCompletionProgress(VALID_BOOKING);
  assert.equal(complete.completedCount, 10);
  assert.equal(complete.percent, 100);
  assert.deepEqual(complete.sectionsReady, {
    contact: true,
    selection: true,
    itinerary: true,
  });
});

