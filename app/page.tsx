import type { Metadata } from "next"

import HomePage from "@/components/home-page"
import { getHomeMetadata } from "@/lib/i18n"
import { getOrganizationJsonLd, getWebsiteJsonLd, safeJsonLd } from "@/lib/seo"

export const metadata: Metadata = getHomeMetadata("fr")

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd([getOrganizationJsonLd("fr"), getWebsiteJsonLd("fr")]) }}
      />
      <HomePage locale="fr" />
    </>
  )
}
