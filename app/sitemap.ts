import type { MetadataRoute } from "next"

import { products } from "@/lib/products"
import { absoluteUrl, siteConfig } from "@/lib/site"

export const dynamic = "force-static"

const lastModified = new Date(siteConfig.lastUpdated)

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/produits"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...products.map((product) => ({
      url: absoluteUrl(`/produits/${product.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ]
}
