import type { MetadataRoute } from "next"

import { products } from "@/lib/products"
import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"

export const dynamic = "force-static"

const lastModified = new Date(siteConfig.lastUpdated)

function sitemapEntry(
  path: string,
  options: Omit<MetadataRoute.Sitemap[number], "url" | "lastModified"> = {},
): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteUrl(path),
    lastModified,
    ...options,
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    sitemapEntry("/", {
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteAssetUrl(siteConfig.defaultOgImage), absoluteAssetUrl(siteConfig.logo)],
    }),
    sitemapEntry("/produits", {
      changeFrequency: "monthly",
      priority: 0.9,
      images: [absoluteAssetUrl(siteConfig.defaultOgImage)],
    }),
    ...products.map((product) =>
      sitemapEntry(`/produits/${product.slug}`, {
        changeFrequency: "monthly",
        priority: 0.85,
        images: [absoluteAssetUrl(product.mainImage)],
      }),
    ),
    {
      url: absoluteAssetUrl(siteConfig.cataloguePdfUrl),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ]
}
