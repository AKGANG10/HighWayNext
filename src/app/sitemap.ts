import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/menu", priority: 0.9 },
    { path: "/visit", priority: 0.9 },
    { path: "/order", priority: 0.7 },
    { path: "/experience", priority: 0.7 },
    { path: "/gallery", priority: 0.6 },
  ];
  return routes.map((r) => ({ url: `${siteUrl}${r.path}`, changeFrequency: "monthly", priority: r.priority }));
}
