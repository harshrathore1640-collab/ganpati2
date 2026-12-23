import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

/** Open to all public crawlers, including AI search (GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended). */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] }, sitemap: abs("/sitemap.xml") };
}
