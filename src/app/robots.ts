import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

const BASE = siteUrl();

// SEO/AI scrapers hit every prerendered page and burn the free-tier ISR quota.
const BLOCKED = ["AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "BLEXBot", "PetalBot", "Bytespider", "DataForSeoBot", "GPTBot", "CCBot", "ClaudeBot", "Amazonbot", "meta-externalagent"];

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", crawlDelay: 10 }, { userAgent: BLOCKED, disallow: "/" }], sitemap: `${BASE}/sitemap.xml` };
}
