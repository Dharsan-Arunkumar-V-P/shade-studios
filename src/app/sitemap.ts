import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { getPortfolioProjects } from "@/lib/payload-data";

const routes = ["", "/work", "/about", "/artist", "/venture", "/contact", "/resources", "/privacy", "/affiliate-disclosure", "/terms"];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getPortfolioProjects();
  const staticRoutes = routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    changeFrequency: route === "" ? "monthly" as const : "yearly" as const,
    priority: route === "" ? 1 : route === "/work" ? 0.9 : 0.7,
  }));
  const projectRoutes = projects.map((project) => ({
    url: new URL(`/work/${encodeURIComponent(project.slug)}`, siteConfig.url).toString(),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
