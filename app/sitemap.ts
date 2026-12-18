import type { MetadataRoute } from "next";
import projectsData from "@/data/projects";
import { siteConfig } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const staticRoutes = ["", "/experience", "/projects", "/contact", "/github"];

  const projectsURL: MetadataRoute.Sitemap = projectsData.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    lastModified: project.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const pages = [
    ...staticRoutes.map((path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...projectsURL,
  ];
  return pages.flatMap(page => [page, {
    ...page, url: page.url.replace(baseUrl, baseUrl + "/en"),
  }]);
}
