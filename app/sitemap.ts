import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/portfolio";

export const dynamic = "force-static";

// Add new public pages here, with the trailing slash they are served at.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, { url: `${siteUrl}/cv/` }];
}
