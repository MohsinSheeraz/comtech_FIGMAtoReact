import type { MetadataRoute } from "next";
import { getSeoOverrides } from "@/lib/page-seo";
import { getSeoSlugPath, seoPages } from "@/lib/seo-pages";

export const revalidate = 3600;

const priorityByPath: Record<string, number> = {
  "/": 1,
  "/services": 0.9,
  "/about-us": 0.8,
  "/partners": 0.8,
  "/industries": 0.8,
  "/contact-us": 0.7,
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://comtech.net.pk";
  const overrides = await getSeoOverrides();

  return seoPages.map((page) => {
    const override = overrides.get(page.path);
    const slug = override?.slug || page.path.split("/").pop() || "";
    return {
      url: new URL(getSeoSlugPath(page.path, slug), baseUrl).toString(),
      ...(override?.updatedAt && { lastModified: new Date(override.updatedAt) }),
      changeFrequency: page.path === "/" ? "weekly" : "monthly",
      priority: priorityByPath[page.path] ?? 0.6,
    };
  });
}
