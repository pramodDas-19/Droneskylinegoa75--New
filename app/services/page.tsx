import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { servicesData } from "@/data/services";
import ServicesPage from "./ServicesClient";

export const metadata = buildPageMetadata({
  title: "Drone Photography & 4K Videography Services in Goa",
  description:
    "Explore our 7 DGCA-certified drone services in Goa: wedding aerial coverage, luxury resort shoots, real estate mapping, commercial filming, and 9:16 social reels.",
  path: "/services",
  keywords: [
    "Drone Services Goa",
    "Wedding Drone Coverage Goa",
    "Resort Drone Videography Goa",
    "Real Estate Drone Photography Goa",
    "Commercial Drone Filming Goa",
  ],
  image: "/image%20new/Service.png",
});

export default function Page() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "DroneSkylineGoa75 Aerial Services",
    itemListElement: servicesData.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${SITE_URL}/services/${service.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <ServicesPage />
    </>
  );
}
