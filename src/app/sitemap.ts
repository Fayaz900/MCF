import type { MetadataRoute } from "next";
import { navLinks } from "@/data/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.muslimculturalfoundation.org";

  return navLinks.map((link) => ({
    url: `${base}${link.href === "/" ? "" : link.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: link.href === "/" ? 1 : 0.8,
  }));
}
