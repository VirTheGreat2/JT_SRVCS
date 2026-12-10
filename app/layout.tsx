import type { Metadata } from "next";
import { Suspense } from "react";
import { DM_Sans, JetBrains_Mono, Manrope } from "next/font/google";
import { MotionPreferenceProvider } from "@/components/MotionPreferenceContext";
import "./globals.css";
import { BUSINESS_INFO } from "@/lib/data/business";
import { InquiryProvider } from "@/components/InquiryContext";
import { NavigationProvider } from "@/components/NavigationContext";
import AppExperience from "@/components/AppExperience";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.APP_URL || "https://juantransportph.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Juan Transport Services | Car & Van Rental with Professional Driver",
    template: "%s | Juan Transport Services",
  },
  description:
    "Juan Transport Services (JT Srvcs.) — Premier provider of corporate service, tours, and airport transfers across NCR & Luzon. Car and van rental with a professional driver. DTI & BIR registered with official Sales Invoices.",
  keywords: [
    "Juan Transport Services",
    "JT Srvcs.",
    "Car Rental with Driver NCR Luzon",
    "Van Rental with Driver Philippines",
    "Toyota Alphard Executive Lounge Rental",
    "Toyota Grandia Tourer Rental",
    "Corporate Transport Service Quezon City",
    "Airport and Hotel Transfers NCR Luzon",
    "Bridal Car Service Laguna Quezon City",
  ],
  openGraph: {
    title: "Juan Transport Services | Rent with Confidence",
    description:
      "Car & Van Rental with Professional Driver serving NCR & Luzon. Corporate service, day & multi-day tours, airport transfers, and bridal car transport.",
    type: "website",
    locale: "en_PH",
    siteName: "Juan Transport Services",
    images: [
      {
        url: "/assets/aistudio/banner_8e779949.jpg",
        width: 1200,
        height: 675,
        alt: "Juan Transport Services — Luxury Executive Chauffeur Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Juan Transport Services | Car & Van Rental with Driver",
    description:
      "Rent with Confidence | Drive Elegance, Arrive in Style | Your VIP Experience. Serving NCR & Luzon.",
    images: ["/assets/aistudio/banner_8e779949.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: BUSINESS_INFO.name,
        alternateName: BUSINESS_INFO.shortBrand,
        description: BUSINESS_INFO.facebookDescription,
        telephone: BUSINESS_INFO.phoneIntl,
        email: BUSINESS_INFO.email,
        url: siteUrl,
        sameAs: [BUSINESS_INFO.facebookUrl, BUSINESS_INFO.instagramUrl],
        areaServed: BUSINESS_INFO.serviceCoverage,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Quezon City",
          postalCode: "1116",
          addressCountry: "PH",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-zinc-950 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionPreferenceProvider>
          <Suspense fallback={null}>
            <NavigationProvider>
              <InquiryProvider>
                <Navbar />
                <main className="flex-1">
                  <AppExperience fallbackChildren={children} />
                </main>
                <Footer />
              </InquiryProvider>
            </NavigationProvider>
          </Suspense>
        </MotionPreferenceProvider>
      </body>
    </html>
  );
}
