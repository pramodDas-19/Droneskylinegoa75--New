import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import ContactPage from "./ContactClient";

export const metadata = buildPageMetadata({
  title: "Book a Drone Shoot in Goa – Get a Quote & Check Availability",
  description:
    "Book DGCA-certified drone photography and 4K videography across North & South Goa. Instant WhatsApp quotes, transparent pricing, and 24–48h delivery.",
  path: "/contact",
  keywords: [
    "Book Drone Shoot Goa",
    "Drone Photography Price Goa",
    "Hire Drone Pilot Goa",
    "DroneSkylineGoa75 Contact",
  ],
});

export default function Page() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact DroneSkylineGoa75",
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "ProfessionalService",
      name: "DroneSkylineGoa75",
      telephone: "+91-8080012602",
      email: "droneskylinegoa75@gmail.com",
      areaServed: "Goa, India",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactPage />
    </>
  );
}
