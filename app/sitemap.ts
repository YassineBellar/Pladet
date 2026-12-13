import type { MetadataRoute } from "next"

import { dictionary, getProductPath, getSitemapAlternates } from "@/lib/i18n"
import { products } from "@/lib/products"
import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"

export const dynamic = "force-static"

const lastModified = new Date(siteConfig.lastUpdated)

function entry(
  path: string,
  alternates: ReturnType<typeof getSitemapAlternates>,
  options: Omit<MetadataRoute.Sitemap[number], "url" | "lastModified" | "alternates"> = {},
): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteUrl(path),
    lastModified,
    alternates,
    ...options,
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const homeAlternates = getSitemapAlternates("/", "/en")

  const frCatalogue = dictionary.fr.productsBasePath
  const enCatalogue = dictionary.en.productsBasePath
  const catalogueAlternates = getSitemapAlternates(frCatalogue, enCatalogue)

  return [
    entry("/", homeAlternates, {
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteAssetUrl(siteConfig.defaultOgImage), absoluteAssetUrl(siteConfig.logo)],
    }),
    entry("/en", homeAlternates, {
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteAssetUrl(siteConfig.defaultOgImage), absoluteAssetUrl(siteConfig.logo)],
    }),
    entry(frCatalogue, catalogueAlternates),
    entry(enCatalogue, catalogueAlternates),
    ...products.flatMap((product) => {
      const frPath = getProductPath(product, "fr")
      const enPath = getProductPath(product, "en")
      const alternates = getSitemapAlternates(frPath, enPath)
      const options = {
        changeFrequency: "monthly" as const,
        priority: 0.85,
        images: [absoluteAssetUrl(product.mainImage)],
      }

      return [entry(frPath, alternates, options), entry(enPath, alternates, options)]
    }),
  ]
}
