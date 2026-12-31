import type { MetadataRoute } from "next";
import { mainNavigation } from "@/data/navigation";
import { services } from "@/data/services";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const paths = [
    ...mainNavigation.map(({ href }) => href),
    ...services.map(({ slug }) => `/services/${slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
