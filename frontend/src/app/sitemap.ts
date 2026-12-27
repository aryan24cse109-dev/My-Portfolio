import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { missions } from "@/data/missions";
import { departments, missionPath, routes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...departments.map(({ href }) => href), routes.github, ...missions.map(({ slug }) => missionPath(slug))];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
