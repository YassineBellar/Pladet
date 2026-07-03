import type { Metadata } from "next"

import HomePage from "@/components/home-page"
import { getHomeMetadata } from "@/lib/i18n"
import { getOrganizationJsonLd, getWebsiteJsonLd, safeJsonLd } from "@/lib/seo"

export const metadata: Metadata = getHomeMetadata("en")

export default function EnglishPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd([getOrganizationJsonLd("en"), getWebsiteJsonLd("en")]) }}
      />
      <HomePage locale="en" />
    </>
  )
}
