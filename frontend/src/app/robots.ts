import { routes } from "@/lib/routes";
import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL(routes.sitemap, site.url).href,
    host: site.url,
  };
}
