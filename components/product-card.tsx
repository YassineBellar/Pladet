"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import { dictionary, getLocalizedProduct, type Locale } from "@/lib/i18n"
import type { Product } from "@/lib/products"

type ProductCardProps = {
  product: Product
  index?: number
  locale?: Locale
}

export function ProductCard({ product, index = 0, locale = "fr" }: ProductCardProps) {
  const localizedProduct = getLocalizedProduct(product, locale)
  const labels = dictionary[locale].products

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24), ease: "easeOut" }}
      className="group h-full"
    >
      <Link
        href={localizedProduct.path}
        aria-label={`${labels.cardAriaPrefix} ${localizedProduct.name}`}
        className="flex h-full flex-col overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8DC63F]/70 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8DC63F] focus-visible:ring-offset-2"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-50">
          <img
            src={product.mainImage}
            alt={localizedProduct.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 rounded-sm bg-neutral-950/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm">
            {localizedProduct.category}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-heading text-2xl font-bold uppercase leading-none tracking-[0.03em] text-neutral-950 transition-colors duration-300 group-hover:text-[#5f8f20]">
            {localizedProduct.name}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-neutral-600">{localizedProduct.shortDescription}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-neutral-950">
            {labels.cardCta}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </div>
      </Link>
    </motion.article>
  )
}
