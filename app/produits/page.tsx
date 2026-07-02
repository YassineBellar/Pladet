import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"
import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Catalogue de bidons, bouchons et poignées plastiques",
  description:
    "Consultez le catalogue Pladet Emballages: bidons plastiques, bouchons et poignées pour conditionnement professionnel et industriel.",
  alternates: {
    canonical: absoluteUrl("/produits"),
  },
  openGraph: {
    title: "Catalogue de bidons, bouchons et poignées plastiques",
    description:
      "Retrouvez les produits Pladet Emballages pour le conditionnement, la fermeture et la manutention de contenants plastiques.",
    url: absoluteUrl("/produits"),
    siteName: siteConfig.name,
    images: [
      {
        url: absoluteAssetUrl(siteConfig.defaultOgImage),
        width: 1200,
        height: 630,
        alt: "Catalogue de produits plastiques Pladet Emballages",
      },
    ],
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Catalogue de bidons, bouchons et poignées plastiques",
    description: "Catalogue de produits plastiques Pladet Emballages pour usages professionnels et industriels.",
    images: [absoluteAssetUrl(siteConfig.defaultOgImage)],
  },
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link
            href="/#accueil"
            aria-label="Retour à l'accueil de Pladet Emballages"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F]"
          >
            <img src="/pladet-logo.png" alt="Pladet Emballages" className="h-14 w-auto object-contain" />
          </Link>
          <Link
            href="/#contact"
            className="rounded-md bg-[#8DC63F] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-neutral-950 transition hover:bg-[#7BB530] sm:px-5 sm:text-sm"
          >
            Nous contacter
          </Link>
        </div>
      </header>

      <section className="border-b border-neutral-200 bg-neutral-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Link
            href="/#produits"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Retour aux produits
          </Link>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8DC63F]">Catalogue industriel</p>
          <h1 className="font-heading mt-4 max-w-4xl text-6xl font-extrabold uppercase leading-[0.9] tracking-[0.03em] sm:text-7xl lg:text-8xl">
            Produits Pladet Emballages
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
            Retrouvez les produits disponibles en catalogue pour le conditionnement, la fermeture et la manutention de
            contenants plastiques professionnels.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
    </main>
  )
}
