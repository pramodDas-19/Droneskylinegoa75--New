import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { testimonialsData } from "@/data/testimonials";
import { servicesData } from "@/data/services";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://droneskylinegoa75.com"),
  title: {
    default:
      "DroneSkylineGoa75 – Professional Drone Photography & Videography in Goa",
    template: "%s | DroneSkylineGoa75",
  },
  description:
    "DGCA-certified drone photography and 4K aerial videography in Goa. Cinematic aerial coverage for destination weddings, luxury resorts, real estate, and commercial filming across North & South Goa.",
  keywords: [
    "Drone Photography Goa",
    "Drone Videography Goa",
    "Wedding Drone Goa",
    "Resort Drone Shoots Goa",
    "Real Estate Drone Photography Goa",
    "Commercial Drone Filming Goa",
    "Social Media Reels Goa",
    "Aerial Cinematography Goa",
    "DGCA Pilot Goa",
  ],
  authors: [{ name: "DroneSkylineGoa75" }],
  creator: "DroneSkylineGoa75",
  publisher: "DroneSkylineGoa75",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title:
      "DroneSkylineGoa75 – Professional Drone Photography & Videography in Goa",
    description:
      "Capture Goa from above with 4K aerial cinematography & 48MP drone photography for weddings, resorts, villas, and commercials.",
    url: "https://droneskylinegoa75.com",
    siteName: "DroneSkylineGoa75",
    images: [
      {
        url: "/assets/images/01.jpeg",
        width: 1200,
        height: 630,
        alt: "DroneSkylineGoa75 Aerial View of Goa",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DroneSkylineGoa75 – Aerial Cinematography in Goa",
    description:
      "Professional drone photography and 4K videography across Goa.",
    images: ["/assets/images/01.jpeg"],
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "DroneSkylineGoa75",
  image: "https://droneskylinegoa75.com/assets/logo/logo.png",
  description:
    "Professional DGCA-certified drone photography and videography studio based in Goa, India.",
  telephone: "+91-8080012602",
  email: "droneskylinegoa75@gmail.com",
  url: "https://droneskylinegoa75.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Panaji",
    addressRegion: "Goa",
    postalCode: "403001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 15.4909,
    longitude: 73.8278,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "06:00",
      closes: "20:00",
    },
  ],
  priceRange: "₹₹",
  sameAs: ["https://instagram.com/droneskylinegoa75"],
  areaServed: [
    "Goa",
    "North Goa",
    "South Goa",
    "Calangute",
    "Candolim",
    "Baga",
    "Vagator",
    "Anjuna",
    "Morjim",
    "Palolem",
    "Colva",
    "Assagao",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: (
      testimonialsData.reduce((sum, t) => sum + t.rating, 0) /
      testimonialsData.length
    ).toFixed(1),
    reviewCount: testimonialsData.length,
    bestRating: "5",
    worstRating: "1",
  },
  review: testimonialsData.map((t) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: t.name,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: t.rating,
      bestRating: "5",
    },
    reviewBody: t.comment,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Drone Photography & Videography Services in Goa",
    itemListElement: servicesData.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        url: `https://droneskylinegoa75.com/services/${s.slug}`,
      },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#f8fafc] text-slate-900 min-h-screen flex flex-col selection:bg-sky-600 selection:text-white">
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <MobileActionBar />
      </body>
    </html>
  );
}
