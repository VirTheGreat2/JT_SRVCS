export type ServiceIconName =
  | "compass"
  | "moon"
  | "calendar-range"
  | "map-pin"
  | "plane"
  | "sun"
  | "briefcase"
  | "heart";

export interface TransportServiceItem {
  id: string;
  index: string;
  title: string;
  tripTypeValue: string;
  iconName: ServiceIconName;
  description: string;
  benefit: string;
  recommendedFor: string;
}

export const TRANSPORT_SERVICES: TransportServiceItem[] = [
  {
    id: "day-tours",
    index: "01",
    title: "Day Tours",
    tripTypeValue: "Day Tour",
    iconName: "compass",
    description:
      "Full-day chauffeured travel across Metro Manila and Luzon scenic destinations with a dedicated professional driver.",
    benefit:
      "Focus on your itinerary and guests while your driver manages routes, timing, and parking.",
    recommendedFor: "Families, leisure travelers & private groups",
  },
  {
    id: "overnight-trips",
    index: "02",
    title: "Overnight Trips",
    tripTypeValue: "Overnight Trip",
    iconName: "moon",
    description:
      "Scheduled two-day transport with a professional driver supporting out-of-town stays, retreats, and provincial visits.",
    benefit:
      "Coordinated point-to-point transport without needing separate local commutes upon arrival.",
    recommendedFor: "Out-of-town stays & regional travel",
  },
  {
    id: "multi-day-trips",
    index: "03",
    title: "Multi-Day Trips",
    tripTypeValue: "Multi-Day Trip",
    iconName: "calendar-range",
    description:
      "Extended multi-day vehicle and driver service tailored for multi-stop Luzon itineraries, business roadshows, and family trips.",
    benefit:
      "Consistent vehicle assignment and experienced driver support across your entire multi-day schedule.",
    recommendedFor: "Corporate delegations & extended Luzon tours",
  },
  {
    id: "pickup-dropoff",
    index: "04",
    title: "Pick-Up & Drop-Off Service",
    tripTypeValue: "Pick-Up / Drop-Off",
    iconName: "map-pin",
    description:
      "Direct point-to-point chauffeured transport for residential addresses, business offices, event venues, and terminals.",
    benefit:
      "Reliable arrival and departure coordination tailored to your preferred pick-up time.",
    recommendedFor: "Executive appointments & personal errands",
  },
  {
    id: "airport-hotel-transfers",
    index: "05",
    title: "Airport & Hotel Transfers",
    tripTypeValue: "Airport Transfer",
    iconName: "plane",
    description:
      "Prompt, comfortable transfers connecting airports, hotels, and corporate accommodations with luggage-friendly vehicle options.",
    benefit:
      "Smooth first and last mile transitions for arriving executives, families, and VIP guests.",
    recommendedFor: "Inbound & outbound passengers, VIP arrivals",
  },
  {
    id: "weekend-getaways",
    index: "06",
    title: "Weekend Getaways",
    tripTypeValue: "Weekend Getaway",
    iconName: "sun",
    description:
      "Relaxed chauffeured weekend escape transport in sedans, 6–7 seater MPVs, or vans for beaches, highland resorts, and leisure destinations.",
    benefit:
      "Arrive rested without highway fatigue so your group maximizes every hour of the weekend.",
    recommendedFor: "Families, friends & private weekend trips",
  },
  {
    id: "company-events-team-building",
    index: "07",
    title: "Company Events & Team Building",
    tripTypeValue: "Corporate Event",
    iconName: "briefcase",
    description:
      "Organized corporate transportation scaled from executive sedans and VIP vans to 14-seater vans, Coasters, and charter buses.",
    benefit:
      "DTI & BIR registered with official Sales Invoices to support formal corporate billing requirements.",
    recommendedFor: "Corporate teams, HR outings & business delegations",
  },
  {
    id: "bridal-car-service",
    index: "08",
    title: "Bridal Car Service",
    tripTypeValue: "Bridal Car Service",
    iconName: "heart",
    description:
      "Dignified chauffeured transport for weddings and milestone celebrations, including executive sedans and White or Black Alphard VIP options.",
    benefit:
      "Arrive gracefully and on schedule with courteous, composed chauffeur presentation.",
    recommendedFor: "Weddings & milestone celebrations",
  },
];
