import { business } from "@/data/business";

/**
 * Reviews. No testimonials are invented. Only the public Google rating summary is
 * shown. Add selected Google reviews here, with permission, to show quotes.
 */
export type Review = { author: string; rating: number; text: string; source: "Google" };

export const selectedReviews: Review[] = [];

export const reviewSummary = {
  rating: business.google.rating,
  count: business.google.reviewCount,
  source: "Google Maps",
  href: business.links.reviews,
};
