import type { MetadataRoute } from "next";
import { speaking } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      // Evaluated at build, and every content change is a deploy, so this is the real last change.
      lastModified: new Date(),
      // The posters on the page, for image search.
      images: speaking.map((poster) => `${SITE_URL}/assets/speaking/${poster.slug}-512.webp`),
    },
  ];
}
