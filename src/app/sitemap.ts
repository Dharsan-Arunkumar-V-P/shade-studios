import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

const routes = ["", "/work", "/about", "/artist", "/venture", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route === "/work" ? 0.9 : 0.7,
  }));
}
