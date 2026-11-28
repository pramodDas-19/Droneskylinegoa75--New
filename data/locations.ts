export interface LocationLanding {
  slug: string;
  name: string;
  region: string;
  headline: string;
  subheadline: string;
  heroImage: string;
  spots: string[];
  popularShoots: string[];
  localAdvantage: string;
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const locationsData: LocationLanding[] = [
  {
    slug: "north-goa",
    name: "North Goa",
    region: "Calangute · Baga · Candolim · Anjuna · Vagator · Morjim",
    headline: "DGCA-Certified Drone Photography & 4K Videography in North Goa",
    subheadline:
      "Cinematic aerial coverage for beach resorts, luxury villas, nightlife venues, and sunset weddings across Calangute, Candolim, Baga, Vagator, and Morjim.",
    heroImage: "/assets/images/01.jpeg",
    spots: [
      "Calangute & Baga Beachfront",
      "Candolim & Sinquerim Fort Aguada",
      "Vagator Red Cliffs & Chapora Fort",
      "Anjuna & Ozran Coastal Strip",
      "Morjim, Ashwem & Mandrem",
      "Assagao & Siolim Luxury Villas",
    ],
    popularShoots: [
      "Luxury Villa & Resort Promo Films",
      "Beachfront Cafe & Club 9:16 Reels",
      "Real Estate Plot & Elevation Previews",
      "Sunset Pre-Wedding & Yacht Shoots",
    ],
    localAdvantage:
      "North Goa has dense coastal wind corridors and specific DigitalSky airspace boundaries near Sinquerim and coastal helipads. Our local pilots know the exact golden-hour windows, crowd-free morning slots, and clearance procedures for every North Goa beach belt.",
    faqs: [
      {
        question: "Do you cover Calangute, Candolim, and Vagator without extra travel fees?",
        answer:
          "Yes. All North Goa shoots from Candolim and Calangute up to Morjim and Arambol include local crew dispatch with zero hidden travel surcharges.",
      },
      {
        question: "Can you shoot indoor FPV flythroughs for North Goa villas and cafes?",
        answer:
          "Yes, we use ducted CineWhoop FPV drones for smooth, safe one-take flythroughs of boutique villas in Assagao, Siolim, and beachfront restaurants in Anjuna and Vagator.",
      },
    ],
    relatedServices: [
      "drone-videography-goa",
      "resort-drone-shoots-goa",
      "real-estate-drone-photography-goa",
      "social-media-reels-goa",
    ],
    seo: {
      title: "Drone Photography & Videography in North Goa | DroneSkylineGoa75",
      description:
        "Hire DGCA-certified drone pilots in North Goa for Calangute, Candolim, Baga, Anjuna, Vagator & Morjim. 4K aerial shoots for villas, resorts, weddings & reels.",
      keywords: [
        "Drone Photography North Goa",
        "Drone Videography Candolim",
        "Vagator Drone Shoot",
        "Calangute Drone Pilot",
        "Assagao Villa Drone Video",
      ],
    },
  },
  {
    slug: "south-goa",
    name: "South Goa",
    region: "Colva · Benaulim · Cavelossim · Varca · Palolem · Agonda",
    headline: "Luxury Wedding & Resort Drone Cinematography in South Goa",
    subheadline:
      "Discreet, low-noise 4K aerial coverage for 5-star beachfront weddings, serene palm-fringed resorts, and coastal estates across South Goa.",
    heroImage: "/assets/images/IMG_0465.JPG.jpeg",
    spots: [
      "Cavelossim & Mobor Luxury Resorts",
      "Benaulim & Varca Beachfront",
      "Colva & Betalbatim Coastline",
      "Palolem & Patnem Crescent Bays",
      "Agonda & Cola Lagoon",
      "Cabo de Rama & Butterfly Beach",
    ],
    popularShoots: [
      "Destination Beach Wedding Coverage",
      "5-Star Resort & Spa Aerial Master Films",
      "Private Yacht & Lagoon Aerials",
      "Coastal Land & Estate Mapping",
    ],
    localAdvantage:
      "South Goa is famous for sprawling 5-star wedding resorts and quiet beaches, but parts of Vasco/Dabolim fall within airport airspace zones. We pre-verify every South Goa venue on DigitalSky and deploy ultra-quiet drones that never disturb beach pheras or vows.",
    faqs: [
      {
        question: "Are your drones quiet enough for South Goa beach wedding ceremonies?",
        answer:
          "Yes. We use low-noise propellers and fly at respectful altitudes during vows and pheras so your ceremony audio remains undisturbed while capturing sweeping 4K visuals.",
      },
      {
        question: "Can you coordinate directly with South Goa resort event managers?",
        answer:
          "Yes, we regularly work alongside hospitality teams in Cavelossim, Mobor, Benaulim, and Palolem to handle airspace checks and flight timing.",
      },
    ],
    relatedServices: [
      "wedding-drone-coverage-goa",
      "resort-drone-shoots-goa",
      "drone-photography-goa",
    ],
    seo: {
      title: "Drone Photography & Wedding Aerials in South Goa | DroneSkylineGoa75",
      description:
        "DGCA-certified drone pilots in South Goa for Cavelossim, Benaulim, Colva, Palolem & Agonda. 4K wedding drone coverage and 5-star resort aerial films.",
      keywords: [
        "Drone Photography South Goa",
        "Wedding Drone South Goa",
        "Cavelossim Resort Drone Shoot",
        "Palolem Drone Videography",
        "Benaulim Aerial Photography",
      ],
    },
  },
  {
    slug: "panaji",
    name: "Panaji & Old Goa",
    region: "Panaji · Miramar · Dona Paula · Mandovi · Divar Island",
    headline: "Commercial, Heritage & Waterfront Drone Shoots in Panaji, Goa",
    subheadline:
      "4K aerial photography and broadcast-ready drone filming for Mandovi Riverfront hotels, Dona Paula estates, commercial campaigns, and heritage sites.",
    heroImage: "/assets/images/IMG_0992.JPG.jpeg",
    spots: [
      "Miramar Beach & Mandovi Estuary",
      "Dona Paula Jetty & Coastal Cliffs",
      "Panaji Waterfront & Atal Setu",
      "Divar Island & Chorao Backwaters",
      "Altinho & Ribandar Heritage Zone",
      "Bambolim Bay & Taleigao",
    ],
    popularShoots: [
      "Commercial Brand & Ad Campaigns",
      "Luxury Apartment & Tower Elevation Shots",
      "Mandovi River Cruise & Yacht Videos",
      "Corporate & Hospitality Showcases",
    ],
    localAdvantage:
      "Based right in Panaji (403001), our flight crew can reach Miramar, Dona Paula, Bambolim, and Divar Island within 15–25 minutes—ideal for tight commercial schedules and sunrise shoots.",
    faqs: [
      {
        question: "How fast can you deploy for a shoot in Panaji or Dona Paula?",
        answer:
          "Since our studio is based in Panaji, we offer same-day or next-morning deployment for Miramar, Dona Paula, Bambolim, and Divar Island.",
      },
      {
        question: "Do you provide 4K ProRes or LOG footage for commercial agencies?",
        answer:
          "Yes, our commercial crew delivers 10-bit D-Log / Apple ProRes 422 HQ footage with live wireless director monitoring.",
      },
    ],
    relatedServices: [
      "commercial-drone-filming-goa",
      "real-estate-drone-photography-goa",
      "drone-photography-goa",
    ],
    seo: {
      title: "Drone Photography & Commercial Filming in Panaji, Goa | DroneSkylineGoa75",
      description:
        "Local Panaji drone studio for Miramar, Dona Paula, Bambolim, and Divar Island. DGCA-certified 4K commercial filming, real estate elevation & waterfront aerials.",
      keywords: [
        "Drone Photography Panaji",
        "Commercial Drone Filming Panaji",
        "Dona Paula Drone Shoot",
        "Miramar Aerial Videography",
        "Divar Island Drone Video",
      ],
    },
  },
  {
    slug: "assagao-vagator",
    name: "Assagao, Vagator & Anjuna",
    region: "Assagao · Vagator · Anjuna · Siolim · Chapora",
    headline: "Villa, Real Estate & Boutique Resort Drone Shoots in Assagao & Vagator",
    subheadline:
      "Showcase luxury Portuguese-style villas, cliffside resorts, and high-value real estate across Goa's most sought-after design and hospitality belt.",
    heroImage: "/assets/images/IMG_1012.JPG.jpeg",
    spots: [
      "Assagao Luxury Villa Enclaves",
      "Big & Small Vagator Cliffs",
      "Anjuna Beach & Flea Market Belt",
      "Siolim Riverside Estates",
      "Chapora Fort & River Mouth",
    ],
    popularShoots: [
      "Luxury Villa Showcase Films & FPV Flythroughs",
      "Pre-Construction Plot & View Previews",
      "Boutique Hotel & Restaurant Reels",
      "Sunset Cliffside Couple Shoots",
    ],
    localAdvantage:
      "Buyers and holidaymakers booking Assagao villas or Vagator cliff resorts make decisions visually. We combine 48MP aerial exteriors with smooth indoor FPV walkthroughs to maximize bookings and NRI property inquiries.",
    faqs: [
      {
        question: "Can you capture exact balcony view elevations before a villa is built?",
        answer:
          "Yes. We hover at exact proposed floor heights (e.g., 10 ft, 22 ft, 35 ft) to capture 360-degree panoramas for developers and NRI buyers.",
      },
      {
        question: "How quickly do you deliver Instagram Reels for cafes and villas?",
        answer:
          "We offer 24-hour express delivery for edited 9:16 vertical reels ready to post on Instagram and Meta Ads.",
      },
    ],
    relatedServices: [
      "real-estate-drone-photography-goa",
      "social-media-reels-goa",
      "resort-drone-shoots-goa",
    ],
    seo: {
      title: "Villa & Real Estate Drone Shoots in Assagao, Vagator & Anjuna | DroneSkylineGoa75",
      description:
        "4K drone photography, FPV villa flythroughs & real estate aerials in Assagao, Vagator, Anjuna & Siolim, North Goa. Fast 24-48h delivery.",
      keywords: [
        "Assagao Villa Drone Shoot",
        "Real Estate Drone Vagator",
        "Anjuna Drone Photography",
        "Siolim Villa Aerial Video",
      ],
    },
  },
  {
    slug: "palolem-cavelossim",
    name: "Cavelossim, Mobor & Palolem",
    region: "Cavelossim · Mobor · Palolem · Patnem · Agonda",
    headline: "Destination Wedding & Beach Resort Drone Coverage in Cavelossim & Palolem",
    subheadline:
      "Capture sweeping Arabian Sea horizons, Sal River estuaries, and palm-lined wedding mandaps across South Goa's premier luxury coast.",
    heroImage: "/assets/images/IMG_3018.JPG.jpeg",
    spots: [
      "Cavelossim Luxury Resort Belt",
      "Mobor Peninsula & Sal River",
      "Palolem Crescent Bay",
      "Patnem & Colomb Cove",
      "Agonda Beachfront",
    ],
    popularShoots: [
      "Multi-Day Destination Wedding Aerials",
      "Resort & Beachfront Hospitality Films",
      "Kayak, Yacht & Sunset Couple Reels",
      "Eco-Resort & Retreat Aerials",
    ],
    localAdvantage:
      "The Cavelossim-to-Palolem coastline offers Goa's cleanest turquoise water and golden-hour backlighting. We coordinate directly with your wedding planner or resort marketing team for effortless execution.",
    faqs: [
      {
        question: "Do you offer full multi-day wedding drone packages in Cavelossim?",
        answer:
          "Yes, we cover Haldi, Mehendi, Baraat, sunset pheras, and reception events with dedicated drone pilots and 24-hour teaser reels.",
      },
      {
        question: "Is flying over Palolem and Agonda beaches permitted?",
        answer:
          "Yes, subject to DigitalSky green-zone verification and safe crowd-clearance altitudes, which our DGCA-certified pilots handle end-to-end.",
      },
    ],
    relatedServices: [
      "wedding-drone-coverage-goa",
      "resort-drone-shoots-goa",
      "drone-videography-goa",
    ],
    seo: {
      title: "Wedding & Resort Drone Shoots in Cavelossim & Palolem | DroneSkylineGoa75",
      description:
        "DGCA-certified wedding and resort drone cinematography in Cavelossim, Mobor, Palolem & Agonda, South Goa. 4K aerials & 24h teaser reels.",
      keywords: [
        "Cavelossim Wedding Drone",
        "Palolem Drone Photography",
        "Mobor Resort Drone Video",
        "Agonda Aerial Shoot",
      ],
    },
  },
];
