export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  longDescription: string[];
  heroImage: string;
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  deliverables: string[];
  equipment: string[];
  idealFor: string[];
  locations: string[];
  pricingStarting: string;
  turnaroundTime: string;
  faqs: {
    question: string;
    answer: string;
  }[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const servicesData: ServiceItem[] = [
  {
    slug: "drone-photography-goa",
    title: "Drone Photography in Goa",
    shortTitle: "Drone Photography",
    badge: "48MP Ultra-HD Stills",
    tagline: "Crystal-Clear Aerial Stills of Landscapes, Architecture & Events",
    description: "Capture Goa from breathtaking heights with 48MP HDR aerial photography. Ideal for marketing campaigns, high-end real estate, luxury resorts, and bespoke private events.",
    longDescription: [
      "Our drone photography services deliver ultra-sharp 48MP raw and color-graded aerial stills across Goa. Whether documenting sprawling coastal landscapes, private beach properties, or architectural marvels, our DGCA-certified pilots frame every angle with meticulous balance and golden hour lighting.",
      "We operate flagship camera drones capable of capturing dynamic panoramas, top-down orthomosaic perspectives, and wide-angle vistas that impossible to shoot from ground level."
    ],
    heroImage: "/assets/images/services/drone-photography-goa.jpg",
    features: [
      {
        title: "48MP RAW & HDR Stills",
        description: "Uncompressed dynamic range capturing every detail in sunlight and coastal shadows.",
        icon: "Camera"
      },
      {
        title: "Golden Hour Flight Planning",
        description: "Scheduled specifically during Goa's iconic sunrise and sunset light windows.",
        icon: "Sun"
      },
      {
        title: "DGCA Certified Operations",
        description: "100% compliant flight authorizations, safety redundancies, and insured flights.",
        icon: "ShieldCheck"
      },
      {
        title: "Commercial Usage Rights",
        description: "Full licensing for web, print, billboard, and social media campaigns.",
        icon: "CheckCircle2"
      }
    ],
    deliverables: [
      "25 to 50+ High-Resolution 48MP Color-Graded Stills",
      "Full RAW (.DNG) Uncompressed Source Files",
      "360° Spherical & Wide-Angle Panoramas",
      "Web-Optimized & Print-Ready Formats",
      "24–48 Hour Express Delivery via Cloud Link"
    ],
    equipment: ["DJI Mavic 3 Pro (Hasselblad 4/3 CMOS)", "DJI Air 3 Dual-Camera", "PolarPro Cinema Series ND Filters"],
    idealFor: ["Luxury Villas & Real Estate", "Resort & Hotel Portfolios", "Architectural Firms", "Tourism Marketing", "Beachside Events"],
    locations: ["North Goa (Calangute, Baga, Vagator, Candolim, Anjuna, Morjim)", "South Goa (Palolem, Colva, Benaulim, Cavelossim, Agonda)", "Panaji & Mandovi Waterfront"],
    pricingStarting: "₹7,999",
    turnaroundTime: "24-48 Hours",
    faqs: [
      {
        question: "Do you provide RAW unedited files alongside the final photos?",
        answer: "Yes! All packages include full resolution color-graded JPEG/TIFF files as well as original RAW DNG files upon request for your marketing team."
      },
      {
        question: "What permissions are needed for flying drones in Goa?",
        answer: "We are DGCA-certified and handle all airspace checks, red/yellow zone verifications, and resort permissions prior to takeoff."
      },
      {
        question: "How long does a typical drone photography session take?",
        answer: "A standard single-property or landscape session takes approximately 1.5 to 3 hours, ideally timed around golden hour light."
      }
    ],
    seo: {
      title: "Drone Photography Goa – 48MP Aerial Photos | DroneSkylineGoa75",
      description: "Professional drone photography in Goa by DroneSkylineGoa75. 48MP RAW aerial stills, landscape, resort, and commercial photography across North & South Goa.",
      keywords: ["Drone Photography Goa", "Aerial Photography Goa", "Goa Drone Photographer", "Best Drone Shoot Goa", "48MP Drone Stills Goa"]
    }
  },
  {
    slug: "drone-videography-goa",
    title: "Drone Videography in Goa",
    shortTitle: "Drone Videography",
    badge: "4K / 60FPS Cinematic",
    tagline: "Fluid, Cinematic Aerial Motion Films with Professional Color Grading",
    description: "Immersive 4K aerial cinematography delivering butter-smooth tracking, sweeping reveals, and dramatic coast-to-sky perspectives.",
    longDescription: [
      "Our drone videography services bring cinematic storytelling to Goa's coastal landscapes, luxury resorts, and high-energy productions. Shooting in 4K at 60fps and 10-bit D-Log, we deliver Hollywood-grade footage with rich colors and dynamic lighting.",
      "From high-speed speedboats cutting through the Arabian Sea to calm sun-drenched resort walk-throughs, our certified pilots bring precision flight mastery to every scene."
    ],
    heroImage: "/assets/images/services/drone-videography-goa.jpg",
    features: [
      {
        title: "4K 60FPS & 10-Bit Color",
        description: "Pristine resolution and D-Log color science for cinematic post-production.",
        icon: "Video"
      },
      {
        title: "3-Axis Gimbal Stabilization",
        description: "Rock-solid flight maneuvers and smooth tracking even in coastal sea breezes.",
        icon: "Compass"
      },
      {
        title: "Licensed Sound & Music",
        description: "Complete post-production options with royalty-free music and sound design.",
        icon: "Music"
      },
      {
        title: "Custom Cut Teasers & Edits",
        description: "Horizontal 16:9 cinematic masters plus vertical 9:16 cuts for Instagram reels.",
        icon: "Film"
      }
    ],
    deliverables: [
      "Master 4K 60FPS Color-Graded Cinematic Film (1-3 min)",
      "30-sec High-Impact Teaser Cut",
      "All Raw Uncut 4K Flight Footage",
      "Licensed Audio Track & Sound Effects",
      "Custom 16:9 & 9:16 Formats"
    ],
    equipment: ["DJI Mavic 3 Pro Cine (ProRes 422 HQ)", "DJI CineWhoop FPV", "High-Dynamic ND/PL Filters"],
    idealFor: ["Tourism & Hospitality Brands", "Brand Commercials & Music Videos", "Luxury Car & Yacht Shoots", "Festivals & Concerts"],
    locations: ["Mandovi River Cruises", "Chapora & Aguada Forts", "South Goa Luxury Strips", "Vagator Cliffs", "Dudhsagar & Hinterlands"],
    pricingStarting: "₹11,999",
    turnaroundTime: "48-72 Hours",
    faqs: [
      {
        question: "Can you provide both horizontal (16:9) and vertical (9:16) video cuts?",
        answer: "Yes, we produce both landscape versions for YouTube/Websites and vertical edits optimized for Instagram Reels and TikTok."
      },
      {
        question: "Do you fly high-speed FPV (First-Person View) drones?",
        answer: "Yes, our team includes FPV pilots for ultra-dynamic, immersive fly-throughs of villas, resorts, and action sports."
      }
    ],
    seo: {
      title: "Drone Videography Goa – 4K Cinematic Aerial Video | DroneSkylineGoa75",
      description: "Top-tier 4K drone videography in Goa. Cinematic aerial videos, FPV flythroughs, and color-graded films for resorts, weddings, and commercial brands across Goa.",
      keywords: ["Drone Videography Goa", "Aerial Videography Goa", "4K Drone Video Goa", "Cinematic Drone Goa", "FPV Drone Shoots Goa"]
    }
  },
  {
    slug: "wedding-drone-coverage-goa",
    title: "Wedding Drone Coverage Goa",
    shortTitle: "Wedding Drone",
    badge: "Destination Weddings",
    tagline: "Ethereal Aerial Memories for Beach & Luxury Resort Weddings",
    description: "Capture the grandeur and emotion of your destination wedding in Goa with discreet, cinematic aerial filming over coastal shores and luxury lawns.",
    longDescription: [
      "A destination wedding in Goa deserves visuals as unforgettable as the celebration itself. DroneSkylineGoa75 specializes in discreet, safety-first drone coverage that captures breathtaking venue reveals, baraat processions, beachside pheras, and sunset couple portraits.",
      "We coordinate closely with your primary wedding photography and cinematography teams to ensure seamless coverage without interrupting intimate moments or distracting guests."
    ],
    heroImage: "/assets/images/services/wedding-drone-coverage-goa.jpg",
    features: [
      {
        title: "Discreet & Low-Noise Flight",
        description: "Silent approach and high-altitude telephoto lenses keeping moments intimate.",
        icon: "HeartHandshake"
      },
      {
        title: "Golden Hour Couple Portraits",
        description: "Epic wide angles of the couple against Goa's golden sunsets and crashing waves.",
        icon: "Sparkles"
      },
      {
        title: "Grand Baraat & Venue Reveals",
        description: "Sweeping tracking shots capturing the scale of decor, mandaps, and guest energy.",
        icon: "PartyPopper"
      },
      {
        title: "Fast Teaser for Social Media",
        description: "Get a high-energy 60-second teaser within 24 hours to share with friends.",
        icon: "Zap"
      }
    ],
    deliverables: [
      "Cinematic Wedding Drone Highlight Film (3-5 min)",
      "Same-Day or 24-Hour Reel Teaser (60 sec)",
      "High-Resolution 48MP Aerial Couple Portraits",
      "Full Raw 4K Video Clips for your Main Cinematographer",
      "Coverage for Pre-Wedding, Haldi, Sangeet & Reception"
    ],
    equipment: ["DJI Mavic 3 Pro (Triple Optical Lens)", "Low-Noise Propellers", "Backup Drone Fleet"],
    idealFor: ["Destination Wedding Couples", "Wedding Planners & Decorators", "Luxury Coastal Venues", "Pre-Wedding Shoots"],
    locations: ["Taj Exotica & Fort Aguada", "Alila Diwa & W Goa", "Grand Hyatt & ITC Grand Goa", "Private Beachfront Mandaps across Goa"],
    pricingStarting: "₹14,999",
    turnaroundTime: "24-48 Hours for Teasers",
    faqs: [
      {
        question: "Will the drone disturb the wedding ceremony or speeches?",
        answer: "No. We utilize specialized low-noise drones equipped with 3x and 7x optical zoom lenses, allowing us to capture tight, emotional shots from a quiet, respectful distance."
      },
      {
        question: "Can you collaborate with our ground photography team?",
        answer: "Absolutely! We work with top wedding cinematographers across India and supply them with organized RAW/ProRes clips instantly."
      }
    ],
    seo: {
      title: "Wedding Drone Goa Coverage – Aerial Wedding Cinematography | DroneSkylineGoa75",
      description: "Unforgettable wedding drone coverage in Goa. Cinematic aerial videos, beachside pheras, and golden hour couple portraits for destination weddings across Goa.",
      keywords: ["Wedding Drone Goa", "Goa Destination Wedding Drone", "Aerial Wedding Photography Goa", "Wedding Cinematography Goa"]
    }
  },
  {
    slug: "resort-drone-shoots-goa",
    title: "Resort & Hotel Drone Shoots Goa",
    shortTitle: "Resort Shoots",
    badge: "Hospitality Marketing",
    tagline: "Showcase Amenities, Sprawling Lawns & Beachfronts in Stunning 4K",
    description: "Drive direct bookings and luxury appeal with comprehensive aerial visual tours that highlight your resort's architecture, pools, private beach access, and lush greenery.",
    longDescription: [
      "In the competitive hospitality landscape of Goa, aerial visuals are the single most powerful tool to communicate property scale, luxury ambiance, and beachfront proximity.",
      "We create dynamic promotional films that guide future guests through your entrance, swimming pools, private villas, spa pavilions, and ocean views in a seamless, inviting narrative."
    ],
    heroImage: "/assets/images/services/resort-drone-shoots-goa.jpg",
    features: [
      {
        title: "Full Property Scale Showcase",
        description: "Display total acreage, beachfront proximity, and lush tropical landscaping.",
        icon: "Building"
      },
      {
        title: "FPV Indoor/Outdoor Flythroughs",
        description: "Seamless one-shot flythroughs moving from exterior gardens right into luxury suites.",
        icon: "Layers"
      },
      {
        title: "Twilight & Night Illumination",
        description: "Stunning low-light drone shots of illuminated swimming pools, bars, and dining lawns.",
        icon: "Moon"
      },
      {
        title: "Booking Conversion Assets",
        description: "Visual assets optimized for your website hero banner, OTAs (Booking.com, Agoda), and ads.",
        icon: "TrendingUp"
      }
    ],
    deliverables: [
      "4K Hero Video Banner for Official Website (Looping Cut)",
      "2-Minute Promotional Resort Showcase Film",
      "3x Vertical Reels for Hospitality Social Media Ads",
      "30+ High-Resolution Architectural Aerial Photos",
      "Day-to-Night Twilight Showcase"
    ],
    equipment: ["DJI Mavic 3 Pro Cine", "Sub-250g Indoor CineWhoop", "Ultra Low-Light Sensors"],
    idealFor: ["Luxury 5-Star Resorts", "Boutique Heritage Hotels", "Airbnb Superhosts & Luxury Villas", "Beach Clubs & Wellness Retreats"],
    locations: ["North & South Goa Luxury Coastal Belts", "Candolim, Morjim, Siolim, Cavelossim, Assagao"],
    pricingStarting: "₹16,999",
    turnaroundTime: "3-5 Business Days",
    faqs: [
      {
        question: "How do drone videos improve hotel booking conversions?",
        answer: "Properties with aerial video see up to a 68% increase in direct inquiries because guests can clearly visualize the proximity to the beach and the true scale of the amenities."
      },
      {
        question: "Can you shoot both exterior grounds and interior suites?",
        answer: "Yes, using our guarded CineWhoop FPV drones, we can fly through open balcony doors and showcase suite interiors smoothly without risking decor."
      }
    ],
    seo: {
      title: "Resort Drone Shoots Goa – Luxury Hotel Aerial Videography | DroneSkylineGoa75",
      description: "Elevate your Goa resort marketing with 4K drone videography and photography. Highlight luxury amenities, pools, and beachfront views to drive bookings.",
      keywords: ["Resort Drone Shoots Goa", "Hotel Aerial Photography Goa", "Luxury Villa Drone Goa", "Hospitality Drone Videography Goa"]
    }
  },
  {
    slug: "real-estate-drone-photography-goa",
    title: "Real Estate Drone Photography Goa",
    shortTitle: "Real Estate",
    badge: "Plots & Luxury Villas",
    tagline: "High-Precision Aerial Perspectives for Developers, Builders & Plots",
    description: "Give buyers, NRI investors, and real estate clients a crystal-clear overview of plot boundaries, neighborhood infrastructure, and luxury villa craftsmanship.",
    longDescription: [
      "Goa's real estate market attracts high-net-worth buyers from Mumbai, Delhi, Bengaluru, and abroad who make purchase decisions based on digital media. Our drone photography and mapping services provide complete site context.",
      "We highlight plot perimeters with graphic overlay outlines, showcase road connectivity, and capture elevations from proposed future balcony heights."
    ],
    heroImage: "/assets/images/services/real-estate-drone-photography-goa.jpg",
    features: [
      {
        title: "Plot Boundary Overlays",
        description: "Visual demarcation of plot lines, road access, and future expansion zones.",
        icon: "MapPin"
      },
      {
        title: "Floor-by-Floor Elevation Previews",
        description: "Capture exact sea or valley views from future 1st, 2nd, and 3rd-floor balconies.",
        icon: "Maximize"
      },
      {
        title: "NRI Investor Marketing Kits",
        description: "Comprehensive visual documentation for remote buyers and online brochures.",
        icon: "Globe"
      },
      {
        title: "Rapid Project Turnaround",
        description: "Fast deliverables for listing deadlines on MagicBricks, 99acres, and portals.",
        icon: "Clock"
      }
    ],
    deliverables: [
      "20–40 High-Res Property Stills with Boundary Markers",
      "60-Second Property Tour Video with Text Overlays & Motion Graphics",
      "360° Aerial Virtual Tour Panorama",
      "Construction Progress Monitoring Timeline",
      "Full Commercial Listing Rights"
    ],
    equipment: ["DJI Mavic 3 Pro", "High-Precision GPS Positioning Drones"],
    idealFor: ["Real Estate Developers", "Gated Villa Communities", "Land Owners & Brokers", "Architects & Civil Engineers"],
    locations: ["Assagao, Anjuna, Aldona, Moira, Porvorim, Kadamba Plateau, Dona Paula"],
    pricingStarting: "₹9,999",
    turnaroundTime: "24-48 Hours",
    faqs: [
      {
        question: "Can you add digital plot boundaries and landmark callouts to the video?",
        answer: "Yes, we provide 2D/3D motion tracking lines and animated text callouts showing distances to the airport, beach, and major highways."
      },
      {
        question: "Do you offer recurring monthly shoots for construction progress monitoring?",
        answer: "Yes, we have monthly and quarterly retainer packages for builders to document milestone progress for investors."
      }
    ],
    seo: {
      title: "Real Estate Drone Photography Goa – Villa & Land Aerials | DroneSkylineGoa75",
      description: "Professional real estate drone photography and videography in Goa. Boundary overlays, elevation views, and luxury villa tours for builders and developers.",
      keywords: ["Real Estate Drone Goa", "Goa Villa Drone Photography", "Aerial Land Survey Goa", "Property Drone Video Goa"]
    }
  },
  {
    slug: "commercial-drone-filming-goa",
    title: "Commercial Drone Filming Goa",
    shortTitle: "Commercial Filming",
    badge: "Film & Advertising",
    tagline: "Broadcast-Quality Aerial Cinematography for Brands, Ads & Tourism",
    description: "High-end aerial cinematography for OTT series, brand television commercials, automotive ads, music videos, and state tourism campaigns across Goa.",
    longDescription: [
      "From high-octane coastal chases to sweeping historical monument reveals, our commercial drone production unit brings director-level cinematography to high-stakes productions.",
      "We provide multi-operator setups (dedicated pilot + dedicated camera operator), live HDMI director feed monitors, and Apple ProRes recording for seamless integration into Hollywood and Bollywood pipelines."
    ],
    heroImage: "/assets/images/services/commercial-drone-filming-goa.jpg",
    features: [
      {
        title: "Dual-Operator Flight Crew",
        description: "Separate pilot and master camera gimbal operator for complex cinematic choreographies.",
        icon: "Users"
      },
      {
        title: "Apple ProRes 422 HQ",
        description: "Master broadcast-grade codecs with massive latitude for advanced VFX and grading.",
        icon: "Cpu"
      },
      {
        title: "Live HD Director Wireless Feed",
        description: "Real-time low-latency video transmission to production control monitors on set.",
        icon: "Tv"
      },
      {
        title: "Rapid Permitting Assistance",
        description: "Assistance with Goa Entertainment Society (GES), DGCA, and local police permissions.",
        icon: "FileCheck"
      }
    ],
    deliverables: [
      "ProRes 422 HQ / D-Log Raw Video Dumps on On-Set SSDs",
      "Full Shot-List Execution with Slate Clapper Logs",
      "Color-Graded Dailies & Highlight Reels",
      "Complete Commercial Worldwide Broadcast License",
      "Backup Gear & Double Battery Capacity on Set"
    ],
    equipment: ["DJI Inspire / Mavic 3 Cine", "Wireless HD Transmitters", "High-CRI Lighting Drones"],
    idealFor: ["Ad Agencies & Production Houses", "OTT & Feature Film Crews", "Automotive & Lifestyle Brands", "Goa Tourism Board Campaigns"],
    locations: ["Goa Highways, Old Goa Churches, Fort Aguada, Backwaters, Coastal Bridges"],
    pricingStarting: "₹24,999 / Day",
    turnaroundTime: "Instant On-Set SSD Transfer",
    faqs: [
      {
        question: "Do you offer dual-operator control for commercial shoots?",
        answer: "Yes, for complex commercials we deploy two experienced operators—one dedicated to precision flight and the second controlling camera pan, tilt, zoom, and focus."
      },
      {
        question: "Can we get raw footage transferred to our DIT on set?",
        answer: "Yes, we transfer all high-bitrate ProRes/D-Log files directly to your on-set hard drives before wrapping."
      }
    ],
    seo: {
      title: "Commercial Drone Filming Goa – Broadcast Aerial Production | DroneSkylineGoa75",
      description: "Top commercial drone filming company in Goa. High-end aerial cinematography for ad films, OTT productions, music videos, and tourism campaigns.",
      keywords: ["Commercial Drone Filming Goa", "Aerial Cinematography Goa", "Production Drone Goa", "Drone Film Crew Goa"]
    }
  },
  {
    slug: "social-media-reels-goa",
    title: "Social Media Reels & Vertical Drone Videos",
    shortTitle: "Social Media Reels",
    badge: "9:16 Viral Content",
    tagline: "High-Energy Vertical Drone Videos Built to Explode on Instagram & TikTok",
    description: "Capture viral attention with fast-paced, trending vertical drone reels designed specifically for Instagram, YouTube Shorts, and modern digital influencers.",
    longDescription: [
      "Social media algorithms favor dynamic, high-retention vertical content. Our specialized social media drone packages deliver punchy 9:16 reels synced to trending audio with speed ramps and eye-catching transitions.",
      "Perfect for beach clubs, cafe launches, travel influencers, event promoters, and lifestyle businesses looking to grow their Goa presence."
    ],
    heroImage: "/assets/images/services/social-media-reels-goa.jpg",
    features: [
      {
        title: "Native 9:16 Vertical Framing",
        description: "Shot specifically for vertical mobile screens with zero awkward cropping.",
        icon: "Smartphone"
      },
      {
        title: "Dynamic Speed Ramps & Transitions",
        description: "Energetic editing that hooks viewers in the first 3 seconds.",
        icon: "Activity"
      },
      {
        title: "Trending Audio Syncing",
        description: "Edited to current viral tracks and sound effects for peak reach.",
        icon: "Flame"
      },
      {
        title: "Express 24h Delivery",
        description: "Get finished reels on the same weekend of your event or visit.",
        icon: "Send"
      }
    ],
    deliverables: [
      "3 to 5 Polished 9:16 Vertical Reels (15–30 sec each)",
      "High-Resolution Cover Photos for Instagram Grid",
      "Trending Audio Track & Captions Guidance",
      "Color-Graded Mobile Masters (1080x1920 60FPS)",
      "Fast 24-Hour Turnaround"
    ],
    equipment: ["DJI Mini 4 Pro / Mavic 3 with True Vertical Shooting", "FPV High-Speed Drones"],
    idealFor: ["Beach Clubs & Nightclubs", "Fashion & Lifestyle Creators", "Goa Cafes & Boutique Restaurants", "Music Festivals & Pool Parties"],
    locations: ["Vagator, Anjuna, Tito's Lane, Morjim Sunset Strips, Panaji Promenades"],
    pricingStarting: "₹5,999",
    turnaroundTime: "24 Hours",
    faqs: [
      {
        question: "How fast can we get our reels after the shoot?",
        answer: "We offer express 24-hour turnaround for our social media reel packages so you can post while the event buzz is hot."
      },
      {
        question: "Do you shoot in native vertical mode or crop landscape?",
        answer: "We use drones with true vertical gimbal rotation (9:16 native sensor capture) to ensure full 4K sensor clarity without pixel loss."
      }
    ],
    seo: {
      title: "Social Media Reels Goa – Vertical Drone Videos | DroneSkylineGoa75",
      description: "Viral 9:16 vertical drone reels for Instagram & YouTube Shorts in Goa. Dynamic speed ramps, trending music edits, and express 24h delivery.",
      keywords: ["Social Media Reels Goa", "Vertical Drone Goa", "Instagram Drone Reels Goa", "Drone Video for Influencers Goa"]
    }
  }
];
