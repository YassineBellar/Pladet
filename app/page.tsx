import type { Metadata } from "next"

import HomePage from "@/components/home-page"
import { getOrganizationJsonLd, getWebsiteJsonLd, safeJsonLd } from "@/lib/seo"
import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  description:
    "Pladet Emballages fabrique en Tunisie des bidons plastiques, bouchons plastiques et poignées plastiques pour clients professionnels et industriels.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: "Fabricant de bidons, bouchons et poignées plastiques en Tunisie | Pladet Emballages",
    description:
      "Découvrez Pladet Emballages, fabricant tunisien de bidons, bouchons et poignées plastiques pour le conditionnement professionnel et industriel.",
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    images: [
      {
        url: absoluteAssetUrl(siteConfig.defaultOgImage),
        width: 1200,
        height: 630,
        alt: "Produits plastiques fabriqués par Pladet Emballages",
      },
    ],
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fabricant de bidons, bouchons et poignées plastiques en Tunisie | Pladet Emballages",
    description:
      "Bidons plastiques, bouchons plastiques et poignées plastiques pour clients professionnels et industriels en Tunisie.",
    images: [absoluteAssetUrl(siteConfig.defaultOgImage)],
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd([getOrganizationJsonLd(), getWebsiteJsonLd()]) }}
      />
      <HomePage />
    </>
  )
}
