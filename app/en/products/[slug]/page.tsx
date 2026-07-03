import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ProductDetailPage } from "@/components/product-detail-page"
import { getLocalizedProduct, getPageLanguageAlternates, getProductByEnglishSlug, getProductPath } from "@/lib/i18n"
import { products } from "@/lib/products"
import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"

type ProductPageProps = {
  params: Promise<{
    slug: string
  }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((product) => ({
    slug: getLocalizedProduct(product, "en").slug,
  }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductByEnglishSlug(slug)

  if (!product) notFound()

  const productView = getLocalizedProduct(product, "en")
  const frPath = getProductPath(product, "fr")
  const enPath = getProductPath(product, "en")
  const canonical = absoluteUrl(enPath)
  const imageUrl = absoluteAssetUrl(product.mainImage)

  return {
    title: productView.seoTitle.replace(` | ${siteConfig.name}`, ""),
    description: productView.seoDescription,
    alternates: getPageLanguageAlternates(enPath, "en", frPath, enPath),
    openGraph: {
      title: productView.seoTitle,
      description: productView.seoDescription,
      url: canonical,
      siteName: siteConfig.name,
      images: [{ url: imageUrl, alt: productView.imageAlt }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: productView.seoTitle,
      description: productView.seoDescription,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function EnglishProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductByEnglishSlug(slug)

  if (!product) notFound()

  return <ProductDetailPage product={product} locale="en" />
}
