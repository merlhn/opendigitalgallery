import type { MetadataRoute } from "next";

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
    },
    {
      url: `${SITE_URL}/ideas/bedroom-gallery-wall`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/ideas/gallery-wall-above-bed`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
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
    },
    {
      url: `${SITE_URL}/templates/gallery-wall-layouts`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services/gallery-wall-design`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
