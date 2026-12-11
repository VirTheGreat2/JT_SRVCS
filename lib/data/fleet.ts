export type FleetFilterTab =
  | "All Vehicles"
  | "VIP Van"
  | "Van"
  | "MPV"
  | "Sedan"
  | "Coaster"
  | "Bus"
  | "SUV"
  | "Premium/VIP";

export interface VehicleColorOption {
  label: string;
  hex: string;
}

export interface FleetUnitEntry {
  id: string;
  name: string;
  primaryCategory: Exclude<FleetFilterTab, "All Vehicles">;
  filterCategories: Array<Exclude<FleetFilterTab, "All Vehicles">>;
  bookingCategoryValue: string;
  modelsListed: string[];
  seatingCapacity: string | null;
  interiorFeature: string | null;
  others?: string | null;
  colorsAvailable?: VehicleColorOption[];
  driverIncluded: true;
  summary: string;
  notes: string[];
  isGeneralCategoryInquiry: boolean;
  featuredOnHome?: boolean;
  /**
   * Optional verified local photo path under /public when owner supplies individual unit photos.
   */
  photoPath: string | null;
}

export const FLEET_FILTER_TABS: Array<{
  id: FleetFilterTab;
  label: string;
  description: string;
}> = [
  {
    id: "All Vehicles",
    label: "All Vehicles",
    description:
      "Complete lineup of chauffeured vehicles and group transport categories.",
  },
  {
    id: "VIP Van",
    label: "VIP Van",
    description:
      "Executive vans including the Toyota Alphard Executive Lounge and Toyota Hiace Super Grandia Elite.",
  },
  {
    id: "Van",
    label: "Van",
    description: "Group transport including the 14-seater Toyota Grandia Tourer.",
  },
  {
    id: "SUV",
    label: "SUV",
    description: "Executive SUV transport for comfort across city and provincial routes.",
  },
  {
    id: "MPV",
    label: "MPV",
    description: "6–7 seaters balancing passenger space and everyday versatility.",
  },
  {
    id: "Sedan",
    label: "Sedan",
    description: "1–4 seaters for executive commutes, airport runs, and city travel.",
  },
  {
    id: "Coaster",
    label: "Coaster",
    description: "Mid-size group charter option for corporate teams and tours.",
  },
  {
    id: "Bus",
    label: "Bus",
    description: "Full-size charter option for large corporate events and delegations.",
  },
];

export const FLEET_ENTRIES: FleetUnitEntry[] = [
  {
    id: "sedan-cars",
    name: "Sedan Cars (Mirage G4 / Vios)",
    primaryCategory: "Sedan",
    filterCategories: ["Sedan"],
    bookingCategoryValue: "Sedan",
    modelsListed: ["Mitsubishi Mirage G4", "Toyota Vios"],
    seatingCapacity: "1–4 Seaters",
    interiorFeature: "Regular - Premium Pilot Seat Design",
    driverIncluded: true,
    summary:
      "Chauffeured sedan options ideal for airport transfers, solo or small-party corporate trips, and point-to-point NCR & Luzon travel.",
    notes: [
      "We provide other brands depending on your needs.",
      "Includes a professional driver (seating inclusion confirmed upon inquiry).",
    ],
    isGeneralCategoryInquiry: false,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "mpv-cars",
    name: "MPV Cars (Innova / Xpander / Avanza)",
    primaryCategory: "MPV",
    filterCategories: ["MPV"],
    bookingCategoryValue: "MPV",
    modelsListed: ["Toyota Innova", "Xpander", "Toyota Avanza"],
    seatingCapacity: "6–7 Seaters",
    interiorFeature: "Regular - Premium Pilot Seat Design",
    driverIncluded: true,
    summary:
      "Spacious multi-purpose vehicles tailored for family outings, weekend getaways, hotel transfers, and small corporate groups.",
    notes: [
      "Includes a professional driver (seating inclusion confirmed upon inquiry).",
    ],
    isGeneralCategoryInquiry: false,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "toyota-grandia-tourer",
    name: "Toyota Grandia Tourer",
    primaryCategory: "Van",
    filterCategories: ["Van"],
    bookingCategoryValue: "Toyota Grandia Tourer",
    modelsListed: ["Toyota Grandia Tourer"],
    seatingCapacity: "14 Seaters",
    interiorFeature: "Highroof Van / Artista Van",
    driverIncluded: true,
    summary:
      "Dedicated highroof group van transport built for corporate delegations, airport group arrivals, family trips, and multi-day Luzon tours.",
    notes: [
      "Includes a professional driver (seating inclusion confirmed upon inquiry).",
    ],
    isGeneralCategoryInquiry: false,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "toyota-hiace-super-grandia-elite",
    name: "Toyota Hiace Super Grandia Elite",
    primaryCategory: "VIP Van",
    filterCategories: ["VIP Van", "Premium/VIP"],
    bookingCategoryValue: "Toyota Hiace Super Grandia Elite",
    modelsListed: ["Toyota Hiace Super Grandia Elite"],
    seatingCapacity: "10 Seaters",
    interiorFeature: "Premium Pilot Seat | Luxurious Design",
    colorsAvailable: [{ label: "Black", hex: "#09090b" }],
    driverIncluded: true,
    summary:
      "Executive VIP van designed for corporate travel, private family itineraries, and dignified group transport with premium pilot seating.",
    notes: [
      "Available in Black.",
      "Includes a professional driver (seating inclusion confirmed upon inquiry).",
    ],
    isGeneralCategoryInquiry: false,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "toyota-alphard-executive-lounge",
    name: "Toyota Alphard Executive Lounge",
    primaryCategory: "VIP Van",
    filterCategories: ["VIP Van", "Premium/VIP"],
    bookingCategoryValue: "Toyota Alphard Executive Lounge",
    modelsListed: ["Toyota Alphard Executive Lounge"],
    seatingCapacity: "6–8 Seaters",
    interiorFeature: "Premium Pilot Seat | Luxurious Design",
    colorsAvailable: [
      { label: "White", hex: "#fafafa" },
      { label: "Black", hex: "#09090b" },
    ],
    driverIncluded: true,
    summary:
      "Flagship VIP executive van crafted for distinguished guests, corporate leadership, bridal car transport, and elevated private travel.",
    notes: [
      "Available in White or Black.",
      "Includes a professional driver (seating inclusion confirmed upon inquiry).",
    ],
    isGeneralCategoryInquiry: false,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "tourist-suv",
    name: "SUV (Sports Utility Vehicle)",
    primaryCategory: "SUV",
    filterCategories: ["SUV"],
    bookingCategoryValue: "SUV",
    modelsListed: ["Sports Utility Vehicle"],
    seatingCapacity: "5–7 Seaters",
    interiorFeature: "Standard – Leather / Premium Cabin Design",
    others:
      "Available for executive travel, out-of-town trips, and provincial charters. We provide various SUV models depending on your needs.",
    driverIncluded: true,
    summary:
      "Executive SUV transport category with a professional driver for elevated road comfort across city and provincial Luzon routes.",
    notes: ["Reference photo only — not the actual unit."],
    isGeneralCategoryInquiry: false,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "suv-category",
    name: "SUV",
    primaryCategory: "SUV",
    filterCategories: ["SUV"],
    bookingCategoryValue: "SUV",
    modelsListed: ["Specific models confirmed upon inquiry"],
    seatingCapacity: null,
    interiorFeature: null,
    driverIncluded: true,
    summary:
      "Executive SUV transport category with a professional driver for elevated road comfort across city and provincial Luzon routes.",
    notes: [
      "Contact us for current SUV unit availability, seating capacity, and configuration.",
    ],
    isGeneralCategoryInquiry: true,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "van-category",
    name: "Van",
    primaryCategory: "Van",
    filterCategories: ["Van"],
    bookingCategoryValue: "Van",
    modelsListed: ["Additional passenger vans confirmed upon inquiry"],
    seatingCapacity: null,
    interiorFeature: null,
    driverIncluded: true,
    summary:
      "General chauffeured van category for group travel, out-of-town itineraries, and company shuttles alongside the Toyota Grandia Tourer.",
    notes: [
      "Contact us for available van models, seating configurations, and schedule availability.",
    ],
    isGeneralCategoryInquiry: true,
    featuredOnHome: false,
    photoPath: null,
  },
  {
    id: "vip-van-category",
    name: "VIP Van",
    primaryCategory: "VIP Van",
    filterCategories: ["VIP Van"],
    bookingCategoryValue: "VIP Van",
    modelsListed: ["Executive VIP van options confirmed upon inquiry"],
    seatingCapacity: null,
    interiorFeature: null,
    driverIncluded: true,
    summary:
      "Executive VIP van service tailored for dignitaries, private events, and luxury corporate hospitality across NCR & Luzon.",
    notes: [
      "Includes Toyota Alphard Executive Lounge or comparable executive units depending on schedule availability.",
    ],
    isGeneralCategoryInquiry: true,
    featuredOnHome: false,
    photoPath: null,
  },
  {
    id: "tourist-coaster",
    name: "Tourist Coaster",
    primaryCategory: "Coaster",
    filterCategories: ["Coaster"],
    bookingCategoryValue: "Coaster",
    modelsListed: ["Tourist Coaster"],
    seatingCapacity: "22–29 Seaters",
    interiorFeature: "Standard – Tourist Coach Design",
    others: "Available for group tours, corporate shuttles, and out-of-town trips.",
    driverIncluded: true,
    summary:
      "Mid-capacity group transport for company events, team building trips, and coordinated multi-day group tours.",
    notes: ["Reference image only — not the actual unit."],
    isGeneralCategoryInquiry: false,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "tourist-bus",
    name: "Tourist Bus",
    primaryCategory: "Bus",
    filterCategories: ["Bus"],
    bookingCategoryValue: "Bus",
    modelsListed: ["Tourist Bus"],
    seatingCapacity: "45–49 Seaters",
    interiorFeature: "Full-Size Air-Conditioned Tourist Coach",
    others: "Available for large group tours, company outings, and provincial charters.",
    driverIncluded: true,
    summary:
      "Full-scale group charter transport for large corporate outings, seminars, conferences, and organized Luzon group excursions.",
    notes: ["Reference image only — not the actual unit."],
    isGeneralCategoryInquiry: false,
    featuredOnHome: true,
    photoPath: null,
  },
  {
    id: "coaster-category",
    name: "Coaster",
    primaryCategory: "Coaster",
    filterCategories: ["Coaster"],
    bookingCategoryValue: "Coaster",
    modelsListed: ["Charter Coaster confirmed upon inquiry"],
    seatingCapacity: null,
    interiorFeature: null,
    driverIncluded: true,
    summary:
      "Mid-capacity group transport for company events, team building trips, and coordinated multi-day group tours.",
    notes: [
      "Contact us for available Coaster seating capacity, route eligibility, and schedule quotes.",
    ],
    isGeneralCategoryInquiry: true,
    featuredOnHome: false,
    photoPath: null,
  },
  {
    id: "bus-category",
    name: "Bus",
    primaryCategory: "Bus",
    filterCategories: ["Bus"],
    bookingCategoryValue: "Bus",
    modelsListed: ["Charter Bus confirmed upon inquiry"],
    seatingCapacity: null,
    interiorFeature: null,
    driverIncluded: true,
    summary:
      "Full-scale group charter transport for large corporate outings, seminars, conferences, and organized Luzon group excursions.",
    notes: [
      "Contact us for coach specifications, passenger limits, and availability.",
    ],
    isGeneralCategoryInquiry: true,
    featuredOnHome: false,
    photoPath: null,
  },
];
