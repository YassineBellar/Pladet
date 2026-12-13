import Link from "next/link"
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react"

import { ProductContactLink } from "@/components/product-contact-link"
import { AnalyticsEvent } from "@/components/analytics-event"
import { dictionary, getLocalizedProduct, getProductPath, type Locale } from "@/lib/i18n"
import { products, type Product } from "@/lib/products"
import { getProductBreadcrumbJsonLd, getProductJsonLd, safeJsonLd } from "@/lib/seo"
import { siteConfig } from "@/lib/site"

type ProductDetailProps = {
  product: Product
  locale: Locale
}

export function ProductDetailPage({ product, locale }: ProductDetailProps) {
  const t = dictionary[locale]
  const productView = getLocalizedProduct(product, locale)
  const homeHref = locale === "en" ? "/en/#home" : "/#accueil"
  const productsHref = locale === "en" ? "/en/#products" : "/#produits"
  const contactHref = locale === "en" ? "/en/#contact" : "/#contact"
  const quoteHref = `${locale === "fr" ? "/" : "/en/"}?produit=${product.slug}#contact`
  const family = product.id.split("-")[0]
  const related = products.filter((item) =>
    item.id !== product.id && (item.id.startsWith(family + "-") ||
      (family !== "bidon" && item.id.split("-")[1] === product.id.split("-")[1])),
  )
  const otherLocaleHref = locale === "en" ? getProductPath(product, "fr") : getProductPath(product, "en")

  return (
    <main lang={locale} className="min-h-screen overflow-x-hidden bg-white text-neutral-950">
      <AnalyticsEvent
        eventName="product_detail_view"
        params={{
          product_name: productView.name,
          product_slug: productView.slug,
          product_category: productView.category,
          language: locale,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd([getProductJsonLd(product, locale), getProductBreadcrumbJsonLd(product, locale)]),
        }}
      />

      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href={homeHref}
            aria-label={t.footer.logoAria}
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
          >
            <img src="/pladet-logo.png" alt="Pladet Emballages" className="h-14 w-auto object-contain" />
          </Link>
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em]">
            <Link
              href={locale === "fr" ? getProductPath(product, "fr") : otherLocaleHref}
              aria-label={t.language.frAria}
              className={locale === "fr" ? "text-[#5f8f20]" : "text-neutral-500 hover:text-[#5f8f20]"}
            >
              FR
            </Link>
            <span className="text-neutral-300">|</span>
            <Link
              href={locale === "en" ? getProductPath(product, "en") : otherLocaleHref}
              aria-label={t.language.enAria}
              className={locale === "en" ? "text-[#5f8f20]" : "text-neutral-500 hover:text-[#5f8f20]"}
            >
              EN
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl min-w-0 gap-8 px-4 py-12 sm:px-6 md:items-center lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-14">
          <div className="min-w-0 max-w-2xl">
            <nav aria-label={t.productPage.breadcrumbLabel} className="sr-only">
              <Link href={locale === "en" ? "/en/" : "/"}>{t.productPage.breadcrumbHome}</Link>
              <Link href={productsHref}>{t.productPage.breadcrumbProducts}</Link>
              <span>{productView.name}</span>
            </nav>
            <Link
              href={productsHref}
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 transition hover:text-[#5f8f20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
            >
              <ArrowLeft className="size-4" />
              {t.productPage.backToProducts}
            </Link>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8DC63F]">{productView.category}</p>
            <h1 className="font-heading mt-4 break-words text-3xl font-extrabold leading-[1.08] tracking-[0.01em] text-neutral-950 sm:text-4xl lg:text-5xl">
              {productView.name}
            </h1>
            <p className="mt-5 max-w-2xl break-words text-base leading-8 text-neutral-700 sm:text-lg">
              {productView.description}
            </p>
            <Link
              href={quoteHref}
              className="mt-8 inline-flex w-fit items-center justify-center rounded-md bg-[#8DC63F] px-6 py-3 text-sm font-bold uppercase tracking-[0.08em] text-neutral-950 transition hover:bg-[#7BB530]"
            >
              {t.productPage.contactCta}
            </Link>
          </div>
          <div className="min-w-0 overflow-hidden rounded-md border border-neutral-200 bg-neutral-50 shadow-sm">
            <img
              src={product.mainImage}
              alt={productView.imageAlt}
              decoding="async"
              className="h-full min-h-[260px] w-full max-w-full object-contain p-5 sm:min-h-[330px] lg:min-h-[390px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="mx-auto grid max-w-7xl min-w-0 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8 lg:py-14">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f8f20]">
              {t.productPage.detailsEyebrow}
            </p>
            <h2 className="font-heading mt-3 break-words text-3xl font-bold leading-tight tracking-[0.01em] sm:text-4xl">
              {t.productPage.detailsTitle}
            </h2>
          </div>
          <div className="min-w-0 overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <tbody>
                {productView.technicalDetails.map((detail, index) => (
                  <tr key={detail.label} className={index % 2 === 0 ? "bg-white" : "bg-neutral-50/80"}>
                    <th
                      scope="row"
                      className="block border-b border-neutral-200 px-5 py-4 text-sm font-bold uppercase tracking-[0.06em] text-neutral-950 sm:table-cell sm:w-[38%] sm:px-6 sm:py-5"
                    >
                      {detail.label}
                    </th>
                    <td className="block border-b border-neutral-200 px-5 pb-5 text-base leading-7 text-neutral-700 sm:table-cell sm:px-6 sm:py-5">
                      {detail.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-bold">{locale === "fr" ? "Comparer les formats du catalogue" : "Compare catalogue formats"}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {related.map((item) => (
            <li key={item.id}>
              <Link href={getProductPath(item, locale)} className="inline-block rounded-md border border-neutral-300 px-4 py-2 font-semibold hover:border-[#5f8f20]">
                {getLocalizedProduct(item, locale).name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[#151815] text-white">
        <div className="mx-auto grid max-w-7xl min-w-0 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-16">
          <div className="min-w-0 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8DC63F]">
              {t.productPage.contactEyebrow}
            </p>
            <h2 className="font-heading mt-3 break-words text-3xl font-bold leading-tight tracking-[0.01em] sm:text-4xl">
              {t.productPage.contactTitle}
            </h2>
            <p className="mt-4 break-words text-base leading-7 text-neutral-300">{t.productPage.contactText}</p>
            <Link
              href={quoteHref}
              className="mt-8 inline-flex w-fit items-center justify-center rounded-md bg-[#8DC63F] px-6 py-3 text-sm font-bold uppercase tracking-[0.08em] text-neutral-950 transition hover:bg-[#7BB530]"
            >
              {t.productPage.contactCta}
            </Link>
          </div>
          <div className="grid min-w-0 gap-4">
            <ProductContactLink method="whatsapp" productSlug={product.slug} locale={locale}
              href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(locale === "fr" ? `Bonjour, je souhaite un devis pour le produit « ${productView.name} ».` : `Hello, I would like a quote for the ${productView.name}.`)}`}
              className="w-fit font-semibold text-[#8DC63F] underline underline-offset-4">
              {locale === "fr" ? "Contacter le service commercial sur WhatsApp" : "Contact sales on WhatsApp"}
            </ProductContactLink>
            <div className="flex gap-4 border-b border-white/10 pb-4">
              <Phone className="mt-1 size-5 shrink-0 text-[#8DC63F]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">{t.contact.phone}</p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-base font-semibold">
                  <ProductContactLink method="phone_primary" productSlug={product.slug} locale={locale} href={siteConfig.phonePrimaryHref} className="transition hover:text-[#8DC63F]">
                    {siteConfig.phonePrimary}
                  </ProductContactLink>
                  <span className="text-neutral-500">/</span>
                  <ProductContactLink method="phone_secondary" productSlug={product.slug} locale={locale} href={siteConfig.phoneSecondaryHref} className="transition hover:text-[#8DC63F]">
                    {siteConfig.phoneSecondary}
                  </ProductContactLink>
                </div>
              </div>
            </div>
            <div className="flex gap-4 border-b border-white/10 pb-4">
              <Mail className="mt-1 size-5 shrink-0 text-[#8DC63F]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">{t.contact.email}</p>
                <ProductContactLink method="email" productSlug={product.slug} locale={locale} href={siteConfig.emailHref} className="mt-1 inline-block break-all text-base font-semibold transition hover:text-[#8DC63F]">
                  {siteConfig.email}
                </ProductContactLink>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-[#8DC63F]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">{t.contact.address}</p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block break-words text-base font-semibold leading-7 transition hover:text-[#8DC63F]"
                >
                  {siteConfig.address}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <Link href={homeHref} aria-label={t.footer.logoAria} className="inline-flex">
              <img src="/pladet-logo.png" alt="Pladet Emballages" className="h-12 w-auto object-contain" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-neutral-400">{t.footer.intro}</p>
          </div>
          <div className="flex flex-wrap items-start gap-x-8 gap-y-3 text-sm text-neutral-400 md:justify-end">
            <Link href={productsHref} className="transition hover:text-[#8DC63F]">
              {t.footer.products}
            </Link>
            <Link href={locale === "en" ? "/en/#certifications" : "/#certifications"} className="transition hover:text-[#8DC63F]">
              {t.nav.certifications}
            </Link>
            <Link href={contactHref} className="transition hover:text-[#8DC63F]">
              {t.nav.contact}
            </Link>
          </div>
          <div className="border-t border-white/10 pt-6 text-sm text-neutral-500 md:col-span-2">
            © 2026 Pladet Emballages. {t.footer.rights}
          </div>
        </div>
      </footer>
    </main>
  )
}
