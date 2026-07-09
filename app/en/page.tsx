import type { Metadata } from "next"

import HomePage from "@/components/home-page"
import { getHomeMetadata } from "@/lib/i18n"

export const metadata: Metadata = getHomeMetadata("en")

export default function EnglishPage() {
  return <HomePage locale="en" />
}
