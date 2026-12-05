export type FacilityIcon = "clock" | "coffee" | "snack" | "dine" | "drive" | "seat" | "toilet" | "parking" | "play";

export type Facility = {
  id: string;
  title: string;
  description: string;
  icon: FacilityIcon;
  /** Only verified facilities are rendered. */
  verified: boolean;
  source?: string;
};

export const facilities: Facility[] = [
  {
    id: "open-24h",
    title: "Open 24 hours",
    description: "Day or night, the lights are on and the kettle is warm.",
    icon: "clock",
    verified: true,
    source: "Google Maps listing",
  },
  {
    id: "coffee-tea",
    title: "Coffee & tea",
    description: "Freshly made cups for every stretch of the drive.",
    icon: "coffee",
    verified: true,
    source: "Owner brief",
  },
  {
    id: "drive-through",
    title: "Drive-through",
    description: "Stay in the car, pick up your order, keep moving.",
    icon: "drive",
    verified: true,
    source: "Google Maps listing",
  },
  {
    id: "outdoor-seating",
    title: "Outdoor seating",
    description: "Sit outside, stretch out and let the road wait.",
    icon: "seat",
    verified: true,
    source: "Owner brief",
  },
  { id: "snacks", title: "Snacks", description: "Quick bites that travel well.", icon: "snack", verified: true, source: "Owner brief" },
  { id: "dine-in", title: "Dine-in", description: "Take a table and take your time.", icon: "dine", verified: true, source: "Google Maps listing" },
  {
    id: "toilets",
    title: "Free toilets",
    description: "Clean traveller facilities, free to use.",
    icon: "toilet",
    verified: true,
    source: "Owner brief (master spec §1) — [VERIFY] before launch",
  },
  // Not yet confirmed — hidden until verified.
  { id: "parking", title: "Parking", description: "[VERIFY] Easy roadside parking.", icon: "parking", verified: false },
  { id: "play-area", title: "Children's play area", description: "[VERIFY] Space for kids to stretch.", icon: "play", verified: false },
];

export const verifiedFacilities = facilities.filter((f) => f.verified);
