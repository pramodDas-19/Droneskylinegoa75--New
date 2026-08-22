export interface DroneFleetItem {
  id: string;
  model: string;
  role: string;
  badge: string;
  sensor: string;
  resolution: string;
  flightTime: string;
  windResistance: string;
  highlight: string;
  features: string[];
}

export const fleetData: DroneFleetItem[] = [
  {
    id: "mavic-3-pro-cine",
    model: "DJI Mavic 3 Pro Cine",
    role: "Flagship Cinematography & Large-Scale Commercials",
    badge: "Tri-Camera System",
    sensor: "4/3 CMOS Hasselblad + 70mm & 166mm Telephoto",
    resolution: "5.1K / 50fps & 4K / 120fps (Apple ProRes 422 HQ)",
    flightTime: "Up to 43 mins per battery",
    windResistance: "Level 6 (12 m/s coastal gusts)",
    highlight: "Unrivaled optical zoom allows discreet filming of private weddings and expansive luxury estates without flying dangerously close.",
    features: [
      "10-bit D-Log & HLG Color Profiles",
      "Omnidirectional Obstacle Sensing",
      "15km HD Video Transmission",
      "Native Apple ProRes Codec"
    ]
  },
  {
    id: "cinewhoop-fpv",
    model: "Custom CineWhoop FPV",
    role: "Indoor Villa Flythroughs & High-Speed Action",
    badge: "Ultra-Agile FPV",
    sensor: "4K Naked Action Sensor / O3 Air Unit",
    resolution: "4K / 60fps & 120fps High-Frame-Rate",
    flightTime: "Up to 12 mins per high-discharge LiPo",
    windResistance: "Enclosed Duct Guards (Safe Indoors)",
    highlight: "Equipped with foam prop guards to safely navigate interior corridors, resort lobbies, and tight architectural spaces.",
    features: [
      "Seamless indoor-to-outdoor one-take filming",
      "Acrobatic dynamic angles and roll axis",
      "Sub-250g ultra-lightweight safety compliance",
      "Zero-latency digital FPV goggles link"
    ]
  },
  {
    id: "dji-mini-4-pro",
    model: "DJI Mini 4 Pro",
    role: "Native 9:16 Social Reels & Rapid Deployment",
    badge: "True Vertical Shooting",
    sensor: "1/1.3-inch CMOS with Dual Native ISO",
    resolution: "4K / 60fps HDR & 48MP Stills",
    flightTime: "Up to 34 mins",
    windResistance: "Level 5 (10.7 m/s)",
    highlight: "Features a physical rotating gimbal for native 9:16 vertical sensor recording—yielding pixel-perfect crispness for Instagram & Shorts.",
    features: [
      "Native True Vertical Video (No Crop)",
      "Night Shots low-light optimization",
      "Discreet, whisper-quiet flight profile",
      "MasterShots automated cinematic flight paths"
    ]
  }
];
