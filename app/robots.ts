import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://storler.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/features",
          "/pricing",
          "/demo",
          "/manual",
          "/resources",
          "/about",
          "/contact",
          "/llms.txt",
          "/llms-full.txt",
        ],
        disallow: ["/api/", "/login", "/signup"],
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: [
          "/",
          "/features",
          "/pricing",
          "/demo",
          "/manual",
          "/resources",
          "/about",
          "/contact",
          "/llms.txt",
          "/llms-full.txt",
        ],
        disallow: ["/api/", "/login", "/signup"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
