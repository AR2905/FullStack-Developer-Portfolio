import type { MetadataRoute } from "next";
import { featuredProjects } from "@/content/portfolio";
import { seo } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-31T00:00:00.000Z");
  return [
    {
      url: seo.siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...featuredProjects.map((project) => ({
      url: `${seo.siteUrl}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
