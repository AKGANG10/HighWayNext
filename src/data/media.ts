/**
 * Photography.
 *
 * No photos of Highway Nest have been supplied yet. Every image below is a free
 * stock photo from Pexels (see /public/photos/CREDITS.md) used as a PLACEHOLDER,
 * and the site says so wherever photos appear. When the owner's photos arrive,
 * replace the files in /public/photos (same names) or point `src` at new files,
 * update the alt text and dimensions, then set PHOTOS_ARE_PLACEHOLDERS to false.
 */
export const PHOTOS_ARE_PLACEHOLDERS = true;

export type Photo = { src: string; alt: string; width: number; height: number };

const p = (file: string, alt: string, width: number, height: number): Photo => ({ src: `/photos/${file}`, alt, width, height });

export const photos = {
  chaiRoadside: p("chai-roadside.jpg", "A small glass of milky tea resting on a wooden post by the roadside", 1800, 2700),
  milkTea: p("milk-tea.jpg", "Hot tea being poured into a glass", 1800, 2250),
  roadShade: p("road-shade.jpg", "A quiet highway lined with palm trees and shade", 1800, 1200),
  roadCoast: p("road-coast.jpg", "A sunny open road curving past palm trees", 1800, 1192),
  roadSunset: p("road-sunset.jpg", "A highway at sunset with palm trees silhouetted against an orange sky", 1800, 1200),
  highwayTruck: p("highway-truck.jpg", "A colourful Indian goods truck parked beside the highway", 1800, 1200),
  lightTrails: p("light-trails.jpg", "Car light trails on a highway at night", 1800, 1200),
  nightHighway: p("night-highway.jpg", "A highway at night lit by street lamps and passing traffic", 1800, 2700),
  seatingEvening: p("seating-evening.jpg", "Outdoor cafe tables under warm string lights in the evening", 1800, 2700),
  seatingDay: p("seating-day.jpg", "Bright outdoor cafe seating with umbrellas on a sunny day", 1800, 1200),
  cafeNight: p("cafe-night.jpg", "A cafe terrace glowing with warm lights at night", 1800, 2700),
  takeawayCup: p("menu/black-coffee.jpg", "A takeaway coffee cup on a table", 900, 601),
  latteArt: p("latte-art.jpg", "A cup of coffee with latte art, seen from above", 1800, 1200),
  samosaBasket: p("samosa-basket.jpg", "Crisp samosas served in a basket with chutney", 1800, 1802),
  spicedTea: p("spiced-tea.jpg", "A glass cup of spiced tea with lemon and star anise", 1800, 1350),
} satisfies Record<string, Photo>;

/** Named image slots used by the page layouts. */
export const slots = {
  hero: photos.chaiRoadside,
  highwayBreak: photos.roadShade,
  experienceHero: photos.roadCoast,
  visitHero: photos.roadShade,
  finalCta: photos.roadSunset,
} satisfies Record<string, Photo>;
