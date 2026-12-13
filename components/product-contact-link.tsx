"use client"

import type { ComponentProps } from "react"

import { trackEvent } from "@/lib/analytics"
import type { Locale } from "@/lib/i18n"

type ContactLinkProps = ComponentProps<"a"> & {
  method: "phone_primary" | "phone_secondary" | "email" | "whatsapp"
  productSlug: string
  locale: Locale
}

export function ProductContactLink({ method, productSlug, locale, ...props }: ContactLinkProps) {
  return <a {...props} onClick={() => trackEvent("contact_action", {
    method,
    product_slug: productSlug,
    language: locale,
  })} />
}
