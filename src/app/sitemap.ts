import type { MetadataRoute } from "next";
import { PROJECTS } from "@/core/constants";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nhannpl.github.io";
  return [
    { url: baseUrl, lastModified: new Date(), priority: 1 },
    { url: `${baseUrl}/projects/`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/contact/`, lastModified: new Date(), priority: 0.8 },
    ...PROJECTS.map((project) => ({ url: `${baseUrl}/projects/${project.slug}/`, lastModified: new Date(), priority: 0.8 })),
  ];
}
