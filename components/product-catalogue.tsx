import Link from "next/link"

import { CatalogueDownload } from "@/components/catalogue-download"
import { ProductCard } from "@/components/product-card"
import { dictionary, type Locale } from "@/lib/i18n"
import { products } from "@/lib/products"
import { siteConfig } from "@/lib/site"

export function ProductCatalogue({ locale }: { locale: Locale }) {
  const t = dictionary[locale]
  const otherLocale = locale === "fr" ? "en" : "fr"

  return (
    <main lang={locale} className="min-h-screen bg-white text-neutral-950">
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href={t.homePath} aria-label={t.productPage.breadcrumbHome}>
            <img src={siteConfig.logo} alt={siteConfig.name} className="h-12 w-auto sm:h-14" />
          </Link>
          <div className="flex items-center gap-4 text-sm font-bold">
            <Link href={dictionary[otherLocale].productsBasePath} hrefLang={otherLocale}
              aria-label={otherLocale === "fr" ? t.language.frAria : t.language.enAria}>
              {otherLocale.toUpperCase()}
            </Link>
            <Link href={`${t.homePath}#contact`} className="rounded-md bg-[#8DC63F] px-4 py-2.5 hover:bg-[#7BB530]">
              {t.productPage.contactCta}
            </Link>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-bold sm:text-5xl">{t.productListing.h1}</h1>
            <p className="mt-4 text-lg leading-8 text-neutral-700">{t.products.subtitle}</p>
          </div>
          <CatalogueDownload locale={locale} />
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} locale={locale} />
          ))}
        </div>
      </section>
    </main>
  )
}
