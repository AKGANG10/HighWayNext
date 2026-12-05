import { business } from "@/data/business";
import { MENU_IS_DEMO } from "@/data/menu";

/** Traveller FAQ — every answer is built from verified facts in business.ts. */
export const faq: Array<{ q: string; a: string }> = [
  {
    q: "Is Highway Nest open at night?",
    a: `Yes. Highway Nest is ${business.hours.label.toLowerCase()}, every day — late nights and early mornings included.`,
  },
  {
    q: "Where exactly is it?",
    a: `On the ${business.highway.label}, near ${business.highway.landmark}: ${business.address.full}. Tap “Get directions” to open the route in Google Maps.`,
  },
  {
    q: "Can I stay in my car?",
    a: "Yes — use the drive-through and collect your order without leaving the car. Or take a table and dine in.",
  },
  {
    q: "How do I order ahead?",
    a: "Add items from the menu, then send your order on WhatsApp from the Order page. Highway Nest confirms your order and final bill there — no payment is taken on this website.",
  },
  {
    q: "What does it cost?",
    a: `Google Maps lists a price range of ${business.google.priceRange} per person.${MENU_IS_DEMO ? " Menu prices on this website are a demo until the real menu is confirmed." : ""}`,
  },
];
