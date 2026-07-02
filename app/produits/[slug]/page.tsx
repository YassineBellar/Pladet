import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react"

import { AnalyticsEvent } from "@/components/analytics-event"
import { getProductBySlug, products } from "@/lib/products"
import { getProductBreadcrumbJsonLd, getProductJsonLd, safeJsonLd } from "@/lib/seo"
import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"

type ProductPageProps = {
  params: Promise<{
    slug: string
  }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const canonical = absoluteUrl(`/produits/${product.slug}`)
  const imageUrl = absoluteAssetUrl(product.mainImage)

  return {
    title: product.seoTitle.replace(` | ${siteConfig.name}`, ""),
    description: product.seoDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      url: canonical,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          alt: product.imageAlt,
        },
      ],
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.seoTitle,
      description: product.seoDescription,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-neutral-950">
      <AnalyticsEvent
        eventName="product_detail_view"
        params={{ product_name: product.name, product_slug: product.slug, product_category: product.category }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd([getProductJsonLd(product), getProductBreadcrumbJsonLd(product)]),
        }}
      />

      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/#accueil"
            aria-label="Retour à l'accueil de Pladet Emballages"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
          >
            <img src="/pladet-logo.png" alt="Pladet Emballages" className="h-14 w-auto object-contain" />
          </Link>
        </div>
      </header>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl min-w-0 gap-8 px-4 py-12 sm:px-6 md:items-center lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-14">
          <div className="min-w-0 max-w-2xl">
            <nav aria-label="Fil d'Ariane" className="sr-only">
              <Link href="/">Accueil</Link>
              <Link href="/#produits">Produits</Link>
              <span>{product.name}</span>
            </nav>
            <Link
              href="/#produits"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 transition hover:text-[#5f8f20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
            >
              <ArrowLeft className="size-4" />
              Retour aux produits
            </Link>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8DC63F]">{product.category}</p>
            <h1 className="font-heading mt-4 break-words text-3xl font-extrabold leading-[1.08] tracking-[0.01em] text-neutral-950 sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 max-w-2xl break-words text-base leading-8 text-neutral-700 sm:text-lg">
              {product.description}
            </p>
            <Link
              href="/#contact"
              className="mt-8 inline-flex w-fit items-center justify-center rounded-md bg-[#8DC63F] px-6 py-3 text-sm font-bold uppercase tracking-[0.08em] text-neutral-950 transition hover:bg-[#7BB530]"
            >
              Nous contacter
            </Link>
          </div>
          <div className="min-w-0 overflow-hidden rounded-md border border-neutral-200 bg-neutral-50 shadow-sm">
            <img
              src={product.mainImage}
              alt={product.imageAlt}
              decoding="async"
              className="h-full min-h-[260px] w-full max-w-full object-contain p-5 sm:min-h-[330px] lg:min-h-[390px]"
            />
          </div>
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="mx-auto grid max-w-7xl min-w-0 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8 lg:py-14">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5f8f20]">Détails techniques</p>
            <h2 className="font-heading mt-3 break-words text-3xl font-bold leading-tight tracking-[0.01em] sm:text-4xl">
              Caractéristiques générales
            </h2>
          </div>
          <div className="min-w-0 overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm">
            {product.technicalDetails.map((detail, index) => (
              <div
                key={detail.label}
                className={`grid grid-cols-1 border-b border-neutral-200 last:border-b-0 sm:grid-cols-[0.38fr_0.62fr] ${
                  index % 2 === 0 ? "bg-white" : "bg-neutral-50/80"
                }`}
              >
                <div className="px-5 py-4 text-sm font-bold uppercase tracking-[0.06em] text-neutral-950 sm:px-6 sm:py-5">
                  {detail.label}
                </div>
                <div className="break-words px-5 pb-5 text-base leading-7 text-neutral-700 sm:px-6 sm:py-5">
                  {detail.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#151815] text-white">
        <div className="mx-auto grid max-w-7xl min-w-0 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-16">
          <div className="min-w-0 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8DC63F]">Contact</p>
            <h2 className="font-heading mt-3 break-words text-3xl font-bold leading-tight tracking-[0.01em] sm:text-4xl">
              Besoin d'informations sur ce produit ?
            </h2>
            <p className="mt-4 break-words text-base leading-7 text-neutral-300">
              Notre équipe reste à votre disposition pour toute demande de devis, information technique ou disponibilité
              produit.
            </p>
            <Link
              href="/#contact"
              className="mt-8 inline-flex w-fit items-center justify-center rounded-md bg-[#8DC63F] px-6 py-3 text-sm font-bold uppercase tracking-[0.08em] text-neutral-950 transition hover:bg-[#7BB530]"
            >
              Nous contacter
            </Link>
          </div>
          <div className="grid min-w-0 gap-4">
            <div className="flex gap-4 border-b border-white/10 pb-4">
              <Phone className="mt-1 size-5 shrink-0 text-[#8DC63F]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">Téléphone</p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-base font-semibold">
                  <a
                    href={siteConfig.phonePrimaryHref}
                    className="transition hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
                  >
                    {siteConfig.phonePrimary}
                  </a>
                  <span className="text-neutral-500">/</span>
                  <a
                    href={siteConfig.phoneSecondaryHref}
                    className="transition hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
                  >
                    {siteConfig.phoneSecondary}
                  </a>
                </div>
              </div>
            </div>
            <div className="flex gap-4 border-b border-white/10 pb-4">
              <Mail className="mt-1 size-5 shrink-0 text-[#8DC63F]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">E-mail</p>
                <a
                  href={siteConfig.emailHref}
                  className="mt-1 inline-block break-all text-base font-semibold transition hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-[#8DC63F]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">Adresse</p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block break-words text-base font-semibold leading-7 transition hover:text-[#8DC63F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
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
            <Link
              href="/#accueil"
              aria-label="Retour à l'accueil de Pladet Emballages"
              className="inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
            >
              <img src="/pladet-logo.png" alt="Pladet Emballages" className="h-12 w-auto object-contain" />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-neutral-400">
              Votre partenaire de confiance pour des solutions d'emballage plastique innovantes et durables.
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-x-8 gap-y-3 text-sm text-neutral-400 md:justify-end">
            <Link href="/#produits" className="transition hover:text-[#8DC63F]">
              Produits
            </Link>
            <Link href="/#certifications" className="transition hover:text-[#8DC63F]">
              Certifications
            </Link>
            <Link href="/#contact" className="transition hover:text-[#8DC63F]">
              Contact
            </Link>
          </div>
          <div className="border-t border-white/10 pt-6 text-sm text-neutral-500 md:col-span-2">
            © 2026 Pladet Emballages. Tous droits réservés.
          </div>
        </div>
      </footer>
    </main>
  )
}
