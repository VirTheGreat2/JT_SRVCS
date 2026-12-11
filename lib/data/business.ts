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
    topic: "MPV Model Spelling",
    note: '"Expander" is displayed exactly as supplied in promotional material (pending confirmation if Mitsubishi Xpander).',
  },
  {
    id: "grandia-variant",
    topic: "Toyota Grandia Tourer & Artista Van",
    note: 'Specific Toyota Hiace Grandia Tourer sub-variant and exact "Artista Van" interior specifications are confirmed upon inquiry.',
  },
  {
    id: "seating-driver",
    topic: "Seating Capacity & Driver Inclusion",
    note: "Whether posted seating ranges (1–4, 6–7, 14, 6–8 seaters) include or exclude the driver seat is confirmed directly per booking.",
  },
  {
    id: "registration-docs",
    topic: "DTI, BIR & Sales Invoice Details",
    note: "Company promotional materials state DTI & BIR registration with official Sales Invoices; registration numbers and invoice documentation are provided upon corporate request.",
  },
  {
    id: "locations-hours",
    topic: "Displayed Locations & Operating Hours",
    note: "Sta. Cruz, Laguna and Quezon City (1116) reflect displayed ad/profile locations rather than verified physical office addresses. Official dispatch hours and WhatsApp status on 0917-590-1035 are confirmed directly with the team.",
  },
];
