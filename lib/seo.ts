import type { Product } from "@/lib/products"
import { absoluteAssetUrl, absoluteUrl, getSocialProfiles, siteConfig } from "@/lib/site"

export function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: absoluteAssetUrl(siteConfig.logo),
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: [siteConfig.phonePrimary, siteConfig.phoneSecondary],
    address: {
      "@type": "PostalAddress",
      streetAddress: "53 Rue de l'Énergie",
      addressLocality: "Charguia 1",
      postalCode: "8601",
      addressCountry: "TN",
    },
    sameAs: getSocialProfiles(),
  }
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    inLanguage: siteConfig.language,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  }
}

export function getProductJsonLd(product: Product) {
  const materialDetail = product.technicalDetails.find((detail) => detail.label.toLowerCase() === "matière")

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [absoluteAssetUrl(product.mainImage)],
    description: product.description,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    manufacturer: {
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
    category: product.category,
    material: materialDetail?.value,
    url: absoluteUrl(`/produits/${product.slug}`),
  }
}

export function getProductBreadcrumbJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Produits",
        item: absoluteUrl("/#produits"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: absoluteUrl(`/produits/${product.slug}`),
      },
    ],
  }
}
