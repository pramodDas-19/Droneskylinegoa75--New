export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  projectType: string;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Rohan & Sneha Kapoor",
    role: "Destination Wedding Couple",
    location: "South Goa Resort",
    rating: 5,
    projectType: "Wedding Drone Coverage",
    comment: "The drone footage for our beach pheras at sunset was straight out of a Bollywood film. The team was completely respectful, silent during the vows, and delivered a teaser reel within 24 hours that our guests couldn't stop sharing!"
  },
  {
    id: "test-2",
    name: "Vikram Singhania",
    role: "Managing Director, Coastal Haven Resorts",
    location: "Candolim, North Goa",
    rating: 5,
    projectType: "Resort Promotional Film",
    comment: "DroneSkylineGoa75 created a master 4K video for our resort's website hero header and 4 vertical ad reels. Our direct website inquiries increased by over 40% within the first month. Top-notch professionalism and DGCA compliant."
  },
  {
    id: "test-3",
    name: "Aditya Deshmukh",
    role: "Founder, Goa Luxury Estates & Villas",
    location: "Assagao & Anjuna",
    rating: 5,
    projectType: "Real Estate & Plot Mapping",
    comment: "They captured stunning elevation previews from proposed villa balconies that closed two high-ticket sales with NRI buyers in Dubai before construction even finished. Essential partners for any builder in Goa."
  },
  {
    id: "test-4",
    name: "Natasha Fernandes",
    role: "Event Director, Sunsplash Music Fest",
    location: "Vagator Beach",
    rating: 5,
    projectType: "Commercial Event Filming",
    comment: "Flawless execution during extreme crowd and lighting conditions. The aerial shots captured the energy of the crowd and stage lights brilliantly. Highly recommended for any event in Goa."
  }
];
