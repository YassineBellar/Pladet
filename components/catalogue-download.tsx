"use client"

import { trackEvent } from "@/lib/analytics"
import { dictionary, type Locale } from "@/lib/i18n"
import { siteConfig } from "@/lib/site"

export function CatalogueDownload({ locale }: { locale: Locale }) {
  const t = dictionary[locale]
  return (
    <a
      href={siteConfig.cataloguePdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      download
      title={t.products.downloadTitle}
      onClick={() => trackEvent("catalogue_download", { file_name: "catalogue-pladet-emballages.pdf" })}
      className="inline-flex w-fit items-center justify-center rounded-md border border-neutral-900 px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-neutral-950 transition hover:bg-neutral-950 hover:text-white"
    >
      {t.products.downloadCatalogue}
    </a>
  )
}
