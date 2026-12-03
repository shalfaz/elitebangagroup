import type { MetadataRoute } from "next";
import { NEWS_ITEMS, SUBSIDIARIES } from "@/data/corporate";

const BASE_URL = "https://elitebangagroup.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/businesses`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/contribute`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/media`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/careers`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${BASE_URL}/corporate-profile`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const subsidiaryRoutes: MetadataRoute.Sitemap = SUBSIDIARIES.map((sub) => ({
    url: `${BASE_URL}/businesses/${sub.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const mediaRoutes: MetadataRoute.Sitemap = NEWS_ITEMS.map((item) => ({
    url: `${BASE_URL}/media/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...subsidiaryRoutes, ...mediaRoutes];
}
