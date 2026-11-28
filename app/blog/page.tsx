import { buildPageMetadata } from "@/lib/seo";
import BlogHubPage from "./BlogClient";

export const metadata = buildPageMetadata({
  title: "Goa Drone Guides & Aerial Cinematography Blog",
  description:
    "Expert guides on the best drone shoot locations in Goa, golden hour lighting, DGCA drone rules, wedding aerial shot lists, and hotel marketing ROI.",
  path: "/blog",
  keywords: [
    "Goa Drone Blog",
    "Best Drone Locations Goa",
    "DGCA Drone Rules Goa",
    "Goa Aerial Photography Guide",
  ],
  image: "/image%20new/blog.png",
});

export default function Page() {
  return <BlogHubPage />;
}
