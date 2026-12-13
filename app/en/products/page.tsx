import { ProductCatalogue } from "@/components/product-catalogue"
import { getCatalogueMetadata } from "@/lib/i18n"

export const metadata = getCatalogueMetadata("en")

export default function CataloguePage() {
  return <ProductCatalogue locale="en" />
}
