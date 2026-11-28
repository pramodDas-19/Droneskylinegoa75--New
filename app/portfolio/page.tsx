import { buildPageMetadata } from "@/lib/seo";
import PortfolioPage from "./PortfolioClient";

export const metadata = buildPageMetadata({
  title: "4K Aerial Drone Portfolio – Weddings, Resorts & Real Estate Goa",
  description:
    "Watch 4K drone cinematography and aerial photography from Goa's top beaches, luxury resorts, destination weddings, and coastal real estate developments.",
  path: "/portfolio",
  keywords: [
    "Drone Portfolio Goa",
    "4K Aerial Footage Goa",
    "Goa Wedding Drone Videos",
    "Goa Resort Aerial Showcase",
  ],
  image: "/image%20new/portfolio.png",
});

export default function Page() {
  return <PortfolioPage />;
}
