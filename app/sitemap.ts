import type { MetadataRoute } from "next";

const BASE = "https://www.medfordrepair.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/prices", changeFrequency: "weekly", priority: 0.9 },
    { path: "/booking", changeFrequency: "weekly", priority: 0.9 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/rentals", changeFrequency: "weekly", priority: 0.7 },
    { path: "/payment-plans", changeFrequency: "monthly", priority: 0.7 },
    { path: "/care-plan", changeFrequency: "monthly", priority: 0.7 },
    { path: "/loyalty", changeFrequency: "monthly", priority: 0.6 },
    { path: "/pay", changeFrequency: "monthly", priority: 0.5 },
    { path: "/portal", changeFrequency: "monthly", priority: 0.5 },
  ];

  return pages.map((page) => ({
    url: `${BASE}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
