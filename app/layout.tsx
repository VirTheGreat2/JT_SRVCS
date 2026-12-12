import type { Metadata } from "next";
import { Suspense } from "react";
import { MotionPreferenceProvider } from "@/components/MotionPreferenceContext";
import "./globals.css";
import { BUSINESS_INFO } from "@/lib/data/business";
import { InquiryProvider } from "@/components/InquiryContext";
import { NavigationProvider } from "@/components/NavigationContext";
import { LanguageProvider } from "@/components/LanguageContext";
import LanguageModal from "@/components/LanguageModal";
import AppExperience from "@/components/AppExperience";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Juan Transport Services | Rent with Confidence",
    description:
      "Car & Van Rental with Professional Driver serving NCR & Luzon. Corporate service, day & multi-day tours, airport transfers, and bridal car transport.",
    url: siteUrl,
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
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-zinc-950 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionPreferenceProvider>
          <Suspense fallback={null}>
            <LanguageProvider>
              <NavigationProvider>
                <InquiryProvider>
                  <Navbar />
                  <main className="flex-1">
                    <AppExperience fallbackChildren={children} />
                  </main>
                  <Footer />
                  <LanguageModal />
                </InquiryProvider>
              </NavigationProvider>
            </LanguageProvider>
          </Suspense>
        </MotionPreferenceProvider>
      </body>
    </html>
  );
}
