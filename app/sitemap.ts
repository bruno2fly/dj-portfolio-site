import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/artist";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/epk`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
