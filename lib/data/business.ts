export interface WhyChooseItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface VerificationNoteItem {
  id: string;
  topic: string;
  note: string;
}

export const BUSINESS_INFO = {
  name: "Juan Transport Services",
  shortBrand: "JT Srvcs.",
  category: "Car Rental / Car & Van Rental with Professional Driver",
  tagline:
    "Rent with Confidence | Drive Elegance, Arrive in Style | Your VIP Experience",
  heroHeadline: "Your Journey, Our Commitment.",
  facebookDescription:
    "Juan Transport — Premier provider of corporate service, tours, and airport transfers. Safe, reliable, DTI & BIR registered with official Sales Invoices.",
  promise:
    "Juan Transport — Your comfort, safety, and satisfaction are our top priority.",
  quotation: "I can do all things through him who strengthens me.",
  phoneDisplay: "0917 - 590 - 1035",
  phoneIntl: "+639175901035",
  telHref: "tel:+639175901035",
  whatsappBaseUrl: "https://wa.me/639175901035",
  email: "juantransportph@gmail.com",
  mailtoHref: "mailto:juantransportph@gmail.com",
  facebookUrl: "https://www.facebook.com/juantransportph",
  facebookLabel: "www.facebook.com/juantransportph",
  instagramHandle: "@juan.transport",
  instagramUrl: "https://www.instagram.com/juan.transport",
  displayedLocations: ["Sta. Cruz, Laguna", "Quezon City"] as const,
  facebookProfileLocation: "Quezon City, Philippines, 1116",
  serviceCoverage: "NCR & Luzon",
  assets: {
    logo: "/assets/aistudio/logo_2e75b7ee.jpg",
    banner: "/assets/aistudio/banner_8e779949.jpg",
  },
  copyright:
    "© 2026 Juan Transport Services (JT Srvcs.). All rights reserved.",
} as const;

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "professional-driver",
    index: "01",
    title: "With Professional Driver",
    description:
      "Every car and van rental is chauffeured by a professional driver so individuals, families, and corporate teams travel without navigating traffic or parking.",
  },
  {
    id: "vip-comfort",
    index: "02",
    title: "Comfort & Cabin Standards",
    description:
      "Choose from Regular to Premium Pilot Seat cabin configurations, including Highroof Artista Van and Executive Lounge options designed for composed travel.",
  },
  {
    id: "registered-invoices",
    index: "03",
    title: "DTI & BIR Registered · Official Sales Invoices",
    description:
      "Positioned for both personal and corporate service as DTI & BIR registered with official Sales Invoices for formal travel documentation.",
  },
  {
    id: "versatile-fleet",
    index: "04",
    title: "Wide Range of Vehicle Categories",
    description:
      "From 1–4 seater sedans and 6–7 seater MPVs to 14-seater vans, executive VIP vans, SUVs, Coasters, and charter buses scaled to your group size.",
  },
  {
    id: "diverse-trips",
    index: "05",
    title: "Structured for Every Trip Type",
    description:
      "Supporting airport and hotel transfers, corporate events, team building, day tours, overnight and multi-day trips, weekend getaways, and bridal car service.",
  },
  {
    id: "ncr-luzon",
    index: "06",
    title: "NCR & Luzon Service Coverage",
    description:
      "Operating across Metro Manila (NCR) and Luzon routes with displayed bases in Sta. Cruz, Laguna and Quezon City.",
  },
];

export const OWNER_VERIFICATION_ITEMS: VerificationNoteItem[] = [
  {
    id: "expander-spelling",
    topic: "MPV Fleet Selections",
    note: "Mitsubishi Xpander / Expander MPV units are available for personal and corporate chauffeured bookings.",
  },
  {
    id: "grandia-variant",
    topic: "Toyota Grandia Tourer & Artista Van",
    note: "Toyota Hiace Grandia Tourer and Artista Van interior specifications and custom seating layouts are confirmed upon inquiry.",
  },
  {
    id: "seating-driver",
    topic: "Seating Capacity & Dedicated Driver",
    note: "All listed vehicle seating capacities (1–4, 6–7, 14, 6–8 seaters) include a dedicated professional driver for your journey.",
  },
  {
    id: "registration-docs",
    topic: "DTI, BIR & Sales Invoice Details",
    note: "Juan Transport Services is a registered business with DTI & BIR, providing official Sales Invoices upon corporate request.",
  },
  {
    id: "locations-hours",
    topic: "Dispatch Operations & Service Coverage",
    note: "Our dispatch operations serve Metro Manila and Luzon with key service bases in Sta. Cruz, Laguna and Quezon City. Official pick-up points and trip schedules are coordinated directly with our team.",
  },
];
