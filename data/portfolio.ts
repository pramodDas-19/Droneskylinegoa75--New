export interface PortfolioItem {
  id: string;
  title: string;
  category: "Weddings" | "Resorts" | "Real Estate" | "Commercial" | "Social Reels";
  location: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  aspect: "landscape" | "portrait";
  tag: string;
  description: string;
}

export const portfolioData: PortfolioItem[] = [
  {
    id: "port-1",
    title: "Vagator Sunset Coastline Cinematic",
    category: "Commercial",
    location: "Vagator, North Goa",
    type: "video",
    src: "/assets/videos/banner video.mp4",
    poster: "/assets/images/01.jpeg",
    aspect: "landscape",
    tag: "4K 60FPS D-Log",
    description: "Golden hour coastal sweeping shot tracking dramatic waves crashing against the cliffs."
  },
  {
    id: "port-2",
    title: "Luxury Beachfront Wedding Mandap",
    category: "Weddings",
    location: "Cavelossim Beach, South Goa",
    type: "image",
    src: "/assets/images/IMG_1012.JPG.jpeg",
    aspect: "landscape",
    tag: "48MP RAW Still",
    description: "Grand aerial perspective of a sunset destination wedding mandap by the Arabian Sea."
  },
  {
    id: "port-3",
    title: "5-Star Luxury Resort Panoramic Tour",
    category: "Resorts",
    location: "Candolim, Goa",
    type: "image",
    src: "/assets/images/01.jpeg",
    aspect: "landscape",
    tag: "Resort Showcase",
    description: "Full property scale highlight displaying tropical gardens, infinity pool, and private beachfront."
  },
  {
    id: "port-4",
    title: "Heritage Portuguese Villa & Estate",
    category: "Real Estate",
    location: "Assagao, North Goa",
    type: "image",
    src: "/assets/images/IMG_0992.JPG.jpeg",
    aspect: "landscape",
    tag: "Property Elevation",
    description: "Architectural aerial photography showcasing courtyard layout and estate boundaries."
  },
  {
    id: "port-5",
    title: "High-Energy Coastal Speedboat Chase",
    category: "Social Reels",
    location: "Mandovi Estuary, Goa",
    type: "video",
    src: "/assets/images/02.MP4",
    poster: "/assets/images/IMG_7154.JPG.jpeg",
    aspect: "portrait",
    tag: "Vertical 9:16 Reel",
    description: "Fast-paced dynamic tracking reel tailored for high Instagram engagement."
  },
  {
    id: "port-6",
    title: "Palm Fringed Coastal Highway",
    category: "Commercial",
    location: "Parra / Morjim, Goa",
    type: "image",
    src: "/assets/images/IMG_7128.JPG.jpeg",
    aspect: "landscape",
    tag: "Tourism Campaign",
    description: "Cinematic establishing aerial still capturing Goa's iconic coconut palm corridors."
  },
  {
    id: "port-7",
    title: "Beach Club Sunset Pool Party",
    category: "Social Reels",
    location: "Anjuna Beach, Goa",
    type: "video",
    src: "/assets/images/IMG_6918.MP4",
    poster: "/assets/images/IMG_0465.JPG.jpeg",
    aspect: "portrait",
    tag: "Vertical 9:16 Reel",
    description: "Vibrant sunset crowd and DJ stage aerial highlights with dynamic speed ramps."
  },
  {
    id: "port-8",
    title: "South Goa Secluded Cove & Emerald Waters",
    category: "Commercial",
    location: "Palolem & Butterfly Beach, Goa",
    type: "image",
    src: "/assets/images/IMG_7154.JPG.jpeg",
    aspect: "landscape",
    tag: "48MP Ultra-HD",
    description: "Pristine overhead aerial capturing tropical water gradients and rocky tide pools."
  }
];
