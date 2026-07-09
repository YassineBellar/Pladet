const fallbackSiteUrl = "https://pladet-emballages.com"
const canonicalHostname = "pladet-emballages.com"

function normalizeSiteUrl(url: string) {
  const cleanUrl = url.trim().replace(/\/+$/, "")

  if (!cleanUrl) return fallbackSiteUrl

  try {
    const parsedUrl = new URL(cleanUrl)
    const hostname = parsedUrl.hostname.toLowerCase()

    if (hostname === canonicalHostname || hostname === "www.pladet-emballages.com") {
      return fallbackSiteUrl
    }

    return fallbackSiteUrl
  } catch {
    return fallbackSiteUrl
  }
}

const configuredSiteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL || fallbackSiteUrl)

export const siteConfig = {
  name: "Pladet Emballages",
  language: "fr",
  locale: "fr_TN",
  url: configuredSiteUrl,
  description:
    "Pladet Emballages fabrique des bidons, bouchons et poignées plastiques destinés aux professionnels et aux industriels.",
  legalDescription:
    "Entreprise tunisienne spécialisée dans la fabrication de produits plastiques destinés aux professionnels et aux industriels.",
  defaultTitle: "Pladet Emballages",
  titleTemplate: "%s | Pladet Emballages",
  email: "contact@pladet-emballages.com",
  emailHref: "mailto:contact@pladet-emballages.com",
  phonePrimary: "29 281 333",
  phonePrimaryHref: "tel:+21629281333",
  phoneSecondary: "28 875 587",
  phoneSecondaryHref: "tel:+21628875587",
  phoneDisplay: "29 281 333 / 28 875 587",
  address: "53 Rue de l'Énergie, 8601 Charguia 1",
  mapsUrl: "https://maps.app.goo.gl/BQF3kLT7mnxPZ9Mc9",
  whatsappNumber: "21629281333",
  whatsappUrl: "https://wa.me/21629281333",
  logo: "/pladet-logo.png",
  organizationLogo: "/pladet-organization-logo.png",
  googleIcon: "/favicon-48x48.png",
  favicon54: "/favicon-54x54.png",
  favicon96: "/favicon-96x96.png",
  appleIcon: "/apple-touch-icon.png",
  tabIcon: "/favicon-54x54.png",
  miniLogo: "/mini%20logo.png",
  defaultOgImage: "/products.png",
  cataloguePdfUrl: "/catalogue-pladet-emballages.pdf",
  lastUpdated: "2026-07-02",
  social: {
    facebookUrl: "https://www.facebook.com/SARABELDI",
    linkedinUrl:
      "https://www.linkedin.com/company/pladet-emballages/?lipi=urn%3Ali%3Apage%3Ad_flagship3_search_srp_all%3B79%2F5oB4sRu2%2F70UAOy51WA%3D%3D",
  },
} as const

export function absoluteUrl(path = "/", options: { trailingSlash?: boolean } = {}) {
  const { trailingSlash = true } = options

  if (/^https?:\/\//i.test(path)) {
    return path
  }

  const hasHash = path.includes("#")
  const [pathWithoutHash, hash = ""] = path.split("#")
  const cleanPath = pathWithoutHash === "/" ? "/" : `/${pathWithoutHash.replace(/^\/+|\/+$/g, "")}`
  const hasFileExtension = /\.[a-z0-9]+$/i.test(cleanPath)

  if (cleanPath === "/") {
    return `${siteConfig.url}/${hasHash ? `#${hash}` : ""}`
  }

  const normalizedPath = trailingSlash && !hasFileExtension ? `${cleanPath}/` : cleanPath

  return `${siteConfig.url}${normalizedPath}${hasHash ? `#${hash}` : ""}`
}

export function absoluteAssetUrl(path: string) {
  return encodeURI(absoluteUrl(path, { trailingSlash: false }))
}

export function getSocialProfiles() {
  return [siteConfig.social.facebookUrl, siteConfig.social.linkedinUrl].filter(Boolean)
}
