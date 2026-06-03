import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";

const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
];

const standardCrawlers = ["Googlebot", "Bingbot", "Twitterbot", "facebookexternalhit"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...aiCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
      ...standardCrawlers.map((userAgent) => ({ userAgent, allow: "/" })),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${clinic.siteUrl}/sitemap.xml`,
  };
}
