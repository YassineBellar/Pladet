import type { Product } from "@/lib/products"
import { dictionary, getLocalizedProduct, getProductPath, type Locale } from "@/lib/i18n"
import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"

export function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: siteConfig.name,
    alternateName: "Pladet",
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteAssetUrl(siteConfig.organizationLogo),
    },
    email: siteConfig.email,
  }
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    url: absoluteUrl("/"),
    name: siteConfig.name,
    alternateName: ["Pladet", "PLADET"],
    inLanguage: "fr",
  }
}

export function getProductJsonLd(product: Product, locale: Locale = "fr") {
  const localizedProduct = getLocalizedProduct(product, locale)
  const materialDetail = product.technicalDetails.find((detail) =>
    detail.label.toLowerCase().includes("mati"),
  )

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: localizedProduct.name,
    image: [absoluteAssetUrl(product.mainImage)],
    description: localizedProduct.description,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    manufacturer: {
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl(locale === "en" ? "/en" : "/"),
    },
    category: localizedProduct.category,
    material: materialDetail?.value,
    url: absoluteUrl(getProductPath(product, locale)),
  }
}

export function getProductBreadcrumbJsonLd(product: Product, locale: Locale = "fr") {
  const localizedProduct = getLocalizedProduct(product, locale)
  const t = dictionary[locale].productPage

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t.breadcrumbHome,
        item: absoluteUrl(locale === "en" ? "/en" : "/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t.breadcrumbProducts,
        item: absoluteUrl(locale === "en" ? "/en/#products" : "/#produits"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: localizedProduct.name,
        item: absoluteUrl(getProductPath(product, locale)),
      },
    ],
  }
}
