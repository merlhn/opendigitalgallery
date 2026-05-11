import type { MetadataRoute } from "next";
import { POSTERS } from "@/lib/posters";

const SITE_URL = "https://opendigitalgallery.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/posters`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
      images: POSTERS.map((p) => `${SITE_URL}/posters/${p.slug}/hero.jpg`),
    },
    ...POSTERS.map((p) => ({
      url: `${SITE_URL}/posters/${p.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: [`${SITE_URL}/posters/${p.slug}/hero.jpg`],
    })),
    {
      url: `${SITE_URL}/guides/how-to-plan-a-gallery-wall`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guides/gallery-wall-frames`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/seo/gallery-wall-frames-og.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/gallery-wall-above-couch`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/gallery-wall-above-couch.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/living-room-gallery-wall`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/living-room-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/bedroom-gallery-wall`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/bedroom-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/gallery-wall-above-bed`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/gallery-wall-above-bed.jpg`],
    },
    {
      url: `${SITE_URL}/ideas/staircase-gallery-wall`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/staircase-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/styles/vintage-gallery-wall`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/vintage-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/styles/mirror-gallery-wall`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/seo/mirror-gallery-wall.jpg`],
    },
    {
      url: `${SITE_URL}/templates/gallery-wall-layouts`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        `${SITE_URL}/seo/layouts/tight-grid-2x3`,
        `${SITE_URL}/seo/layouts/tight-grid-3x3`,
        `${SITE_URL}/seo/layouts/salon-style`,
        `${SITE_URL}/seo/layouts/asymmetric-anchor`,
        `${SITE_URL}/seo/layouts/spotlight`,
        `${SITE_URL}/seo/layouts/horizontal-triptych`,
        `${SITE_URL}/seo/layouts/two-line-stagger`,
        `${SITE_URL}/seo/layouts/single-line-ascending`,
      ],
    },
    {
      url: `${SITE_URL}/services/gallery-wall-design`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
