# Pladet Emballages Bilingual SEO Setup

## Route Structure

French pages:

- `/`
- `/#produits` (homepage section)
- `/produits/[slug]/`

English pages:

- `/en/`
- `/en/#products` (homepage section)
- `/en/products/[slug]/`

Next.js prerenders both homepages and the product detail pages. The former catalogue URLs redirect to the corresponding homepage sections.

## Translation Structure

Central bilingual content is stored in:

- `lib/i18n.ts`

This file contains:

- global UI labels;
- homepage section text;
- form messages;
- footer/navigation labels;
- product English slugs;
- product English names, descriptions, metadata and image alt text;
- helpers for localized product paths, canonical URLs and hreflang alternates.

## Product Slug Mapping

| French slug | English slug |
| --- | --- |
| `bidon-5l` | `5l-plastic-jerry-can` |
| `bidon-475l` | `4-75l-plastic-jerry-can` |
| `bidon-3l` | `3l-plastic-jerry-can` |
| `bidon-15l` | `1-5l-plastic-jerry-can` |
| `bidon-10l` | `10l-plastic-jerry-can` |
| `bidon-20l` | `20l-plastic-jerry-can` |
| `bouchon-25mm` | `25mm-plastic-cap` |
| `bouchon-29-21-monopiece` | `29-21-one-piece-pet-cap` |
| `bouchon-35mm` | `35mm-plastic-cap` |
| `bouchon-38mm` | `38mm-plastic-cap` |
| `bouchon-4048mm` | `40-48mm-plastic-cap` |
| `poignee-38mm` | `38mm-plastic-handle` |
| `poignee-4048mm` | `40-48mm-plastic-handle` |

## Metadata And Canonicals

French pages use French metadata and self-referencing canonicals.

English pages use English metadata and self-referencing canonicals.

Canonical and alternate URLs are generated with helpers in `lib/i18n.ts`, using the production domain from `lib/site.ts`.

## Hreflang

Each translated page pair includes reciprocal alternates:

- `fr`
- `en`
- `x-default`

`x-default` points to the French equivalent.

## Sitemap

`app/sitemap.ts` includes:

- French homepage;
- English homepage;
- every French product page;
- every English product page.

The sitemap excludes section anchors, PDF files, external links and preview URLs.

## Structured Data

Structured data is generated in `lib/seo.ts`.

The root layout emits one `Organization` node, and the domain-level homepage emits one canonical `WebSite` node for the site name.

Product pages use language-specific `Product` and `BreadcrumbList` data. No price, offer, availability, rating, review, SKU or GTIN fields are added.

## Adding A New Bilingual Product

1. Add the French product to `lib/products.ts`.
2. Add its English translation and `enSlug` to `productTranslations` in `lib/i18n.ts`.
3. Verify the technical values remain factual.
4. Run `npm run build`.
5. Confirm the French and English URLs appear in `out/sitemap.xml`.

## Updating Translations

Update shared interface text in `dictionary` inside `lib/i18n.ts`.

Update product-specific English text in `productTranslations`.

Do not duplicate image paths or technical values unless a value genuinely differs by language.

## Search Console Verification

After deployment:

1. Submit `https://pladet-emballages.com/sitemap.xml`.
2. Inspect `/`, `/en/`, one French product page and its English equivalent.
3. Confirm Google sees the canonical URL as self-referencing.
4. Confirm Google detects reciprocal alternate-language links.

## Hreflang Testing

Check these pairs:

- `/produits/bidon-5l/`
- `/en/products/5l-plastic-jerry-can/`

Each page should reference itself and its language equivalent.

The sitemap should also contain the same alternate-language pairs.
