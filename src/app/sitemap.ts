import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/rolunk", "/kapcsolat", "/aszf", "/adatkezeles"];

  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date("2026-11-11"),
  }));
}
