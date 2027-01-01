import type { MetadataRoute } from "next";
import { routes, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ href }) => ({ url: new URL(href, siteUrl).toString() }));
}
