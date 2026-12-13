import type { Product } from "@/lib/products"
import { dictionary, getLocalizedProduct, getProductPath, type Locale } from "@/lib/i18n"
import { absoluteAssetUrl, absoluteUrl, getSocialProfiles, siteConfig } from "@/lib/site"

export function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${absoluteUrl("/")}#organization`,
    name: siteConfig.name,
    alternateName: "Pladet",
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteAssetUrl(siteConfig.organizationLogo),
    },
    email: siteConfig.email,
    telephone: siteConfig.phonePrimaryHref.slice(4),
    address: {
      "@type": "PostalAddress",
      streetAddress: "53 rue de l’Énergie, Charguia 1",
      addressLocality: "Tunis",
      addressCountry: "TN",
    },
    sameAs: getSocialProfiles(),
    hasMap: siteConfig.mapsUrl,
  }
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    inLanguage: ["fr", "en"],
    url: absoluteUrl("/"),
  }
}

export function getProductJsonLd(product: Product, locale: Locale = "fr") {
  const localizedProduct = getLocalizedProduct(product, locale)
  const materialDetail = localizedProduct.technicalDetails.find((detail) =>
    ["Matière", "Material"].includes(detail.label),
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
      "@id": `${absoluteUrl("/")}#organization`,
    },
    category: localizedProduct.category,
    material: materialDetail?.value,
    additionalProperty: localizedProduct.technicalDetails.filter((detail) => detail !== materialDetail).map((detail) => ({
      "@type": "PropertyValue",
      name: detail.label,
      value: detail.value,
    })),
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
