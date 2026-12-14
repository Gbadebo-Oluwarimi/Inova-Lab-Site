import type { MetadataRoute } from "next";
import { getCanonicalUrl } from "@/lib/seo/canonical";
import { siteConfig } from "@/lib/seo/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: getCanonicalUrl("/sitemap.xml"),
    host: siteConfig.url,
  };
}
