import { buildPageMetadata } from "@/lib/seo";
import AboutPage from "./AboutClient";

export const metadata = buildPageMetadata({
  title: "About Our DGCA-Certified Drone Crew & Fleet in Goa",
  description:
    "Meet DroneSkylineGoa75 — Goa's DGCA-certified aerial cinematography studio with 200+ completed shoots, cinema-grade 4K drones, and 24–48h delivery.",
  path: "/about",
  keywords: [
    "DGCA Certified Drone Pilot Goa",
    "DroneSkylineGoa75 Team",
    "Aerial Cinematography Studio Goa",
    "Drone Fleet Goa",
  ],
  image: "/image%20new/about%20image.png",
});

export default function Page() {
  return <AboutPage />;
}
