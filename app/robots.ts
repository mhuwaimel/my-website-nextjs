import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Content Signals: allow search use, disallow AI training and AI input use.
    host: siteConfig.url,
    rules: [
      {
        userAgent: "*",
        allow: "/",
        other: {
          "Content-Signal": "ai-train=no, search=yes, ai-input=no",
        },
      },
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot"], allow: "/" },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
