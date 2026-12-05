import { photos, type Photo } from "@/data/media";

/**
 * Gallery frames. Every photo is currently a stock placeholder (see media.ts);
 * swap `photo` for the owner's own pictures when they arrive.
 */
export type GalleryCategory = "Coffee & tea" | "Seating" | "Highway" | "Night";

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  photo: Photo;
};

export const gallery: GalleryItem[] = [
  { id: "g-evening", title: "Evenings outside", caption: "When the sky turns amber, the lights come on.", category: "Seating", photo: photos.seatingEvening },
  { id: "g-road", title: "Back on the road", caption: "Refreshed for the next stretch.", category: "Highway", photo: photos.roadSunset },
  { id: "g-chai", title: "Roadside chai", caption: "A glass of something hot before the next stretch.", category: "Coffee & tea", photo: photos.chaiRoadside },
  { id: "g-coffee", title: "Coffee, unhurried", caption: "A proper cup, any hour.", category: "Coffee & tea", photo: photos.latteArt },
  { id: "g-seating", title: "Sit a little longer", caption: "Outdoor seating, no hurry.", category: "Seating", photo: photos.seatingDay },
  { id: "g-night", title: "Still brewing", caption: "The road never stops. Neither do we.", category: "Night", photo: photos.cafeNight },
  { id: "g-snack", title: "Something for the road", caption: "Quick bites between kilometres.", category: "Coffee & tea", photo: photos.samosaBasket },
  { id: "g-truck", title: "Highway life", caption: "Long-haul drivers keep the country moving.", category: "Highway", photo: photos.highwayTruck },
  { id: "g-afternoon", title: "Afternoon tea", caption: "Pull in, cool down, carry on.", category: "Coffee & tea", photo: photos.milkTea },
  { id: "g-shade", title: "Between here and there", caption: "The long, quiet stretches of the drive.", category: "Highway", photo: photos.roadShade },
  { id: "g-night-chai", title: "Night-shift chai", caption: "For the drivers who keep going after dark.", category: "Night", photo: photos.spicedTea },
  { id: "g-lamps", title: "Lights on the highway", caption: "Street lamps for the late stretch.", category: "Night", photo: photos.nightHighway },
  { id: "g-trails", title: "All-night highway", caption: "The highway after dark.", category: "Night", photo: photos.lightTrails },
];
