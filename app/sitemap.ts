import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://storler.com";
  const now = new Date();

  return [
    { url: `${base}`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/features`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/demo`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/manual`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/resources`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/llms.txt`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/delete-account`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
}
