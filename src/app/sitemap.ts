import type { MetadataRoute } from "next";
import { projects, site } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}/` })),
    { url: `${site.url}/resume.pdf` },
  ];
}
