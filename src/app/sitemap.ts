import type { MetadataRoute } from "next";
import { studies, site } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    ...studies.map((p) => ({ url: `${site.url}/projects/${p.slug}/` })),
    { url: `${site.url}/resume.pdf` },
  ];
}
