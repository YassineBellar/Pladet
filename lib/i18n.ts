import type { Metadata } from "next"

import type { Product, TechnicalDetail } from "@/lib/products"
import { products } from "@/lib/products"
import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"

export type Locale = "fr" | "en"

type ProductTranslation = {
  enSlug: string
  name: string
  category: string
  shortDescription: string
  description: string
  seoTitle: string
  seoDescription: string
  imageAlt: string
}

export const locales = ["fr", "en"] as const

export const dictionary = {
  fr: {
    locale: "fr_TN",
    languageName: "Français",
    homePath: "/",
    productsBasePath: "/produits/",
    sectionIds: {
      home: "accueil",
      about: "a-propos",
      products: "produits",
      references: "partenaires",
      certifications: "certifications",
      contact: "contact",
    },
    topBar: {
      welcome: "Bienvenue chez Pladet Emballages",
      facebookLabel: "Facebook Pladet Emballages",
      linkedinLabel: "Suivre Pladet Emballages sur LinkedIn",
    },
    nav: {
      home: "Accueil",
      about: "À propos",
      products: "Produits",
      references: "Nos références",
      certifications: "Certifications",
      contact: "Contact",
    },
    language: {
      frLabel: "FR",
      enLabel: "EN",
      frAria: "Afficher le site en français",
      enAria: "View the website in English",
    },
    hero: {
      h1: "PLADET EMBALLAGES · Fabricant d’emballages plastiques en Tunisie",
      displayTitleTop: "Solutions",
      displayTitleBottom: "d'Emballage",
      subtitle: "Bidons en PEHD, bouchons et poignées pour les conditionneurs et industriels en Tunisie.",
      contactCta: "Nous Contacter",
      productsCta: "Voir nos Produits",
      logoAria: "Retour à la section accueil",
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu",
    },
    products: {
      eyebrow: "Catalogue",
      title: "Nos Produits",
      subtitle:
        "Choisissez un bidon selon sa capacité, un bouchon selon le col ou une poignée adaptée à votre contenant.",
      cardCta: "Voir le produit",
      cardAriaPrefix: "Voir le produit",
      downloadCatalogue: "Télécharger le catalogue",
      downloadTitle: "Télécharger le catalogue Pladet Emballages au format PDF",
    },
    about: {
      title: "À propos de nous",
      since: "Depuis 2006",
      paragraph:
        "Depuis 2006, PLADET EMBALLAGES fabrique à Tunis des bidons, bouchons et poignées pour les professionnels. Nous accompagnons les conditionneurs de produits alimentaires, d’huiles, de lubrifiants et de détergents dans le choix du volume, de la fermeture et du mode de manutention adaptés à leur produit.",
      imageAlt: "Produits plastiques fabriqués par Pladet Emballages",
      stats: ["Depuis 2006", "500+ Clients Satisfaits", "Exigence qualité"],
    },
    references: {
      title: "Ils nous ont fait confiance",
      subtitle:
        "Des entreprises de référence ont choisi Pladet Emballages pour leurs besoins en conditionnement plastique.",
    },
    certifications: {
      title: "Nos Certifications",
      subtitle: "Nos certifications témoignent de notre engagement envers la qualité et le respect des normes internationales.",
      quality: "Certification Qualité",
      award2024: "Marque de l’Année 2024-2025",
      award2025: "Marque de l’Année 2025-2026",
    },
    contact: {
      title: "Contactez-Nous",
      subtitle: "Prêt à discuter de votre projet ? Notre équipe est là pour vous accompagner dans vos besoins d'emballage.",
      infoTitle: "Informations de Contact",
      phone: "Téléphone",
      email: "E-mail",
      address: "Adresse",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "Votre email",
      messagePlaceholder: "Votre message",
      sending: "Envoi en cours...",
      submit: "Envoyer le Message",
      requiredError: "Veuillez remplir tous les champs obligatoires.",
      success: "Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.",
      failure: "L'envoi n'a pas abouti. Merci de nous contacter directement par e-mail à",
      mapsTitle: "Localisation Pladet Emballages",
      whatsappAria: "Contacter Pladet Emballages sur WhatsApp",
    },
    footer: {
      intro: "Votre partenaire de confiance pour des solutions d'emballage plastique innovantes et durables.",
      products: "Produits",
      contact: "CONTACT",
      follow: "Suivez-Nous",
      rights: "Tous droits réservés.",
      logoAria: "Retour à l'accueil de Pladet Emballages",
    },
    productPage: {
      breadcrumbLabel: "Fil d'Ariane",
      breadcrumbHome: "Accueil",
      breadcrumbProducts: "Produits",
      backToProducts: "Retour aux produits",
      contactCta: "Demander un devis",
      detailsEyebrow: "Fiche produit",
      detailsTitle: "Caractéristiques techniques",
      contactEyebrow: "Contact",
      contactTitle: "Besoin d'informations sur ce produit ?",
      contactText:
        "Indiquez la quantité souhaitée, le liquide à conditionner et vos contraintes de remplissage pour obtenir un devis.",
      footerProducts: ["Bidon 5 L", "Bidon 20 L", "Bouchon 29/21", "Bouchon 35 mm", "Poignée 38 mm"],
    },
    productListing: {
      title: "Catalogue de bidons, bouchons et poignées plastiques",
      description:
        "Consultez le catalogue Pladet Emballages: bidons plastiques, bouchons et poignées pour conditionnement professionnel et industriel.",
      back: "Retour aux produits",
      eyebrow: "Catalogue industriel",
      h1: "Produits Pladet Emballages",
      intro:
        "Retrouvez les produits disponibles en catalogue pour le conditionnement, la fermeture et la manutention de contenants plastiques professionnels.",
    },
  },
  en: {
    locale: "en_US",
    languageName: "English",
    homePath: "/en",
    productsBasePath: "/en/products/",
    sectionIds: {
      home: "home",
      about: "about",
      products: "products",
      references: "references",
      certifications: "certifications",
      contact: "contact",
    },
    topBar: {
      welcome: "Welcome to Pladet Emballages",
      facebookLabel: "Pladet Emballages on Facebook",
      linkedinLabel: "Follow Pladet Emballages on LinkedIn",
    },
    nav: {
      home: "Home",
      about: "About",
      products: "Products",
      references: "References",
      certifications: "Certifications",
      contact: "Contact",
    },
    language: {
      frLabel: "FR",
      enLabel: "EN",
      frAria: "Afficher le site en français",
      enAria: "View the website in English",
    },
    hero: {
      h1: "Manufacturer of Plastic Jerry Cans, Caps and Handles",
      displayTitleTop: "Packaging",
      displayTitleBottom: "Solutions",
      subtitle: "A trusted partner for durable plastic packaging solutions for professional and industrial customers",
      contactCta: "Request a quote",
      productsCta: "View Products",
      logoAria: "Back to the home section",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    products: {
      eyebrow: "Catalogue",
      title: "Our Products",
      subtitle:
        "Discover our main plastic packaging solutions designed for the requirements of industrial sectors.",
      cardCta: "View Product",
      cardAriaPrefix: "View product",
      downloadCatalogue: "Download the Catalogue",
      downloadTitle: "Download the Pladet Emballages catalogue as a PDF",
    },
    about: {
      title: "About Us",
      since: "Since 2006",
      paragraph:
        "Pladet Emballages is a Tunisian company specialising in the manufacture of plastic products for professional and industrial customers, including jerry cans, caps and handles. Active since 2006, the company is built around a consistent commitment to quality, reliability and customer satisfaction. With industrial know-how and regular production capacity, we support customers with practical, resistant products adapted to their requirements.",
      imageAlt: "Plastic products manufactured by Pladet Emballages",
      stats: ["Since 2006", "500+ Satisfied Customers", "Quality Focus"],
    },
    references: {
      title: "Companies That Have Trusted Us",
      subtitle: "Reference companies have chosen Pladet Emballages for their plastic packaging requirements.",
    },
    certifications: {
      title: "Certifications and Awards",
      subtitle: "Our certifications reflect our commitment to quality and recognised industrial standards.",
      quality: "Quality Certification",
      award2024: "Brand of the Year 2024-2025",
      award2025: "Brand of the Year 2025-2026",
    },
    contact: {
      title: "Contact Us",
      subtitle: "Ready to discuss your project? Our team can support your packaging requirements.",
      infoTitle: "Contact Information",
      phone: "Phone",
      email: "E-mail",
      address: "Address",
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      messagePlaceholder: "Your message",
      sending: "Sending...",
      submit: "Send Message",
      requiredError: "Please complete all required fields.",
      success: "Your message has been sent successfully. We will get back to you as soon as possible.",
      failure: "The message could not be sent. Please contact us directly by e-mail àt",
      mapsTitle: "Pladet Emballages location",
      whatsappAria: "Contact Pladet Emballages on WhatsApp",
    },
    footer: {
      intro: "A trusted partner for durable plastic packaging solutions for professional and industrial customers in Tunisia.",
      products: "Products",
      contact: "CONTACT",
      follow: "Follow Us",
      rights: "All rights reserved.",
      logoAria: "Back to the Pladet Emballages homepage",
    },
    productPage: {
      breadcrumbLabel: "Breadcrumb",
      breadcrumbHome: "Home",
      breadcrumbProducts: "Products",
      backToProducts: "Back to Products",
      contactCta: "Request a quote",
      detailsEyebrow: "Technical Details",
      detailsTitle: "Technical Characteristics",
      contactEyebrow: "Contact",
      contactTitle: "Need information about this product?",
      contactText: "Our team is available for quotation requests, technical information or product availability.",
      footerProducts: [
        "5 L Plastic Jerry Can",
        "20 L Plastic Jerry Can",
        "29/21 One-Piece Cap",
        "35 mm Plastic Cap",
        "38 mm Plastic Handle",
      ],
    },
    productListing: {
      title: "Plastic jerry cans, caps and handles catalogue",
      description:
        "View the Pladet Emballages catalogue: plastic jerry cans, caps and handles for professional and industrial packaging.",
      back: "Back to Products",
      eyebrow: "Industrial Catalogue",
      h1: "Pladet Emballages Products",
      intro:
        "Find catalogue products for plastic packaging, closure and handling requirements for professional containers.",
    },
  },
} as const

export const productTranslations: Record<string, ProductTranslation> = {
  "bidon-5l": {
    enSlug: "5l-plastic-jerry-can",
    name: "5 L HDPE Jerry Can",
    category: "Jerry Cans",
    shortDescription: "Choose from 160 g, 180 g and 190 g versions with an integral handle.",
    description: "Choose from 160 g, 180 g and 190 g versions with an integral handle. For olive oil or other edible oils, specify the liquid and filling conditions so the sales team can confirm the suitability of the selected version.",
    seoTitle: "5 L HDPE Jerry Can in Tunisia | Pladet Emballages",
    seoDescription: "5 L HDPE Jerry Can from Pladet Emballages in Tunisia. Choose from 160 g, 180 g and 190 g versions with an integral handle.",
    imageAlt: "Yellow 5 litre plastic jerry can manufactured by Pladet Emballages",
  },
  "bidon-475l": {
    enSlug: "4-75l-plastic-jerry-can",
    name: "4.75 L Plastic Jerry Can",
    category: "Jerry Cans",
    shortDescription: "Intermediate plastic format for professional liquid packaging.",
    description: "The 4.75 L plastic jerry can is suited to compact packaging with useful capacity.",
    seoTitle: "4.75 L Plastic Jerry Can | Pladet Emballages",
    seoDescription: "4.75 L plastic jerry can for professional and industrial packaging requirements.",
    imageAlt: "4.75 litre plastic jerry can manufactured by Pladet Emballages",
  },
  "bidon-3l": {
    enSlug: "3l-plastic-jerry-can",
    name: "3 L Plastic Jerry Can",
    category: "Jerry Cans",
    shortDescription: "Compact plastic jerry can for small and medium professional volumes.",
    description: "The 3 L plastic jerry can offers a compact packaging format for professional requirements.",
    seoTitle: "3 L Plastic Jerry Can | Pladet Emballages",
    seoDescription: "3 L plastic jerry can for professional liquid packaging and industrial requirements.",
    imageAlt: "3 litre plastic jerry can manufactured by Pladet Emballages",
  },
  "bidon-15l": {
    enSlug: "1-5l-plastic-jerry-can",
    name: "1.5 L Plastic Jerry Can",
    category: "Jerry Cans",
    shortDescription: "Small plastic jerry can for clean and practical professional packaging.",
    description: "The 1.5 L plastic jerry can is designed for smaller professional packaging capacities.",
    seoTitle: "1.5 L Plastic Jerry Can | Pladet Emballages",
    seoDescription: "1.5 L plastic jerry can for professional packaging with adaptable colours and finishes.",
    imageAlt: "1.5 litre plastic jerry can manufactured by Pladet Emballages",
  },
  "bidon-10l": {
    enSlug: "10l-plastic-jerry-can",
    name: "10 L HDPE Jerry Can",
    category: "Jerry Cans",
    shortDescription: "A 375 ± 5 g jerry can with an integral handle.",
    description: "A 375 ± 5 g jerry can with an integral handle. The brimful capacity is 11,130 ± 300 ml. Check the thread profile against your closure before ordering.",
    seoTitle: "10 L HDPE Jerry Can in Tunisia | Pladet Emballages",
    seoDescription: "10 L HDPE Jerry Can from Pladet Emballages in Tunisia. A 375 ± 5 g jerry can with an integral handle.",
    imageAlt: "10 litre plastic jerry can manufactured by Pladet Emballages",
  },
  "bidon-20l": {
    enSlug: "20l-plastic-jerry-can",
    name: "20 L Plastic Jerry Can",
    category: "Jerry Cans",
    shortDescription: "Large plastic jerry can for industrial packaging requirements.",
    description: "The 20 L plastic jerry can is designed for larger professional packaging volumes.",
    seoTitle: "20 L Plastic Jerry Can | Pladet Emballages",
    seoDescription: "20 L plastic jerry can for industrial storage, handling and packaging requirements.",
    imageAlt: "20 litre plastic jerry can manufactured by Pladet Emballages",
  },
  "bouchon-25mm": {
    enSlug: "25mm-plastic-cap",
    name: "25 mm Plastic Cap",
    category: "Caps",
    shortDescription: "Compact plastic cap for compatible containers.",
    description: "The 25 mm plastic cap is a closure solution for compatible containers.",
    seoTitle: "25 mm Plastic Cap | Pladet Emballages",
    seoDescription: "25 mm plastic cap for compatible containers, with colours adapted to customer requirements.",
    imageAlt: "25 mm plastic cap manufactured by Pladet Emballages",
  },
  "bouchon-29-21-monopiece": {
    enSlug: "29-21-one-piece-pet-cap",
    name: "29/21 One-Piece PE Cap",
    category: "Caps",
    shortDescription: "A one-piece polyethylene closure weighing 2 ± 0.5 g.",
    description: "A one-piece polyethylene closure weighing 2 ± 0.5 g. Its 30.6 mm outside diameter and 13.6 mm height help determine clearance on the capping line.",
    seoTitle: "29/21 One-Piece PE Cap in Tunisia | Pladet Emballages",
    seoDescription: "29/21 One-Piece PE Cap from Pladet Emballages in Tunisia. A one-piece polyethylene closure weighing 2 ± 0.5 g.",
    imageAlt: "29/21 one-piece polyethylene cap manufactured by Pladet Emballages",
  },
  "bouchon-35mm": {
    enSlug: "35mm-plastic-cap",
    name: "35 mm HDPE Cap",
    category: "Caps",
    shortDescription: "The documented red version weighs 5.4 g and has a single-start thread with a 4 mm pitch.",
    description: "The documented red version weighs 5.4 g and has a single-start thread with a 4 mm pitch. Check the container neck profile before ordering.",
    seoTitle: "35 mm HDPE Cap in Tunisia | Pladet Emballages",
    seoDescription: "35 mm HDPE Cap from Pladet Emballages in Tunisia. The documented red version weighs 5.4 g and has a single-start thread with a 4 mm pitch.",
    imageAlt: "35 mm plastic cap manufactured by Pladet Emballages",
  },
  "bouchon-38mm": {
    enSlug: "38mm-plastic-cap",
    name: "38 mm HDPE Beverage Cap",
    category: "Caps",
    shortDescription: "This injection-moulded HDPE closure is intended for beverage packaging.",
    description: "This injection-moulded HDPE closure is intended for beverage packaging. The nominal neck size is 38 mm and the outside diameter of the cap is 40.6 mm.",
    seoTitle: "38 mm HDPE Beverage Cap in Tunisia | Pladet Emballages",
    seoDescription: "38 mm HDPE Beverage Cap from Pladet Emballages in Tunisia. This injection-moulded HDPE closure is intended for beverage packaging.",
    imageAlt: "38 mm plastic cap manufactured by Pladet Emballages",
  },
  "bouchon-4048mm": {
    enSlug: "40-48mm-plastic-cap",
    name: "40/48 mm Plastic Cap",
    category: "Caps",
    shortDescription: "Plastic cap for containers compatible with 40/48 mm formats.",
    description: "The 40/48 mm plastic cap covers closure requirements for compatible professional containers.",
    seoTitle: "40/48 mm Plastic Cap | Pladet Emballages",
    seoDescription: "40/48 mm plastic cap for compatible containers, with colours and finishes adapted to requirements.",
    imageAlt: "40/48 mm plastic cap manufactured by Pladet Emballages",
  },
  "poignee-38mm": {
    enSlug: "38mm-plastic-handle",
    name: "38 mm Handle for Beverage Containers",
    category: "Handles",
    shortDescription: "An injection-moulded HDPE handle for compatible beverage containers.",
    description: "An injection-moulded HDPE handle for compatible beverage containers. Check the neck geometry and intended carrying load when specifying a new container.",
    seoTitle: "38 mm Handle for Beverage Containers in Tunisia | Pladet Emballages",
    seoDescription: "38 mm Handle for Beverage Containers from Pladet Emballages in Tunisia. An injection-moulded HDPE handle for compatible beverage containers.",
    imageAlt: "38 mm plastic handle manufactured by Pladet Emballages",
  },
  "poignee-4048mm": {
    enSlug: "40-48mm-plastic-handle",
    name: "40/48 mm Plastic Handle",
    category: "Handles",
    shortDescription: "Adaptable plastic handle for compatible 40/48 mm containers.",
    description: "The 40/48 mm plastic handle is designed for compatible containers and professional handling.",
    seoTitle: "40/48 mm Plastic Handle | Pladet Emballages",
    seoDescription: "40/48 mm plastic handle for compatible containers and industrial requirements.",
    imageAlt: "40/48 mm plastic handle manufactured by Pladet Emballages",
  },
}

const technicalLabelsEn = ["Range", "Format", "Use", "Material", "Colours"]

function translateTechnicalValue(detail: TechnicalDetail, index: number, product: Product) {
  if (index === 0) return productTranslations[product.id]?.category ?? detail.value
  if (index === 2) {
    if (product.category.toLowerCase().includes("bouchon")) return "Closure of compatible plastic containers"
    if (product.category.toLowerCase().includes("poign")) return "Handling of compatible containers"
    return "Packaging, storage and handling of liquids"
  }
  if (index === 4) return "Colours according to customer requirements"
  return detail.value.replace("PEHD", "HDPE").replace(/(\d),(\d)/g, "$1.$2")
}

export function getProductPath(product: Product, locale: Locale) {
  if (locale === "en") {
    return `/en/products/${productTranslations[product.id].enSlug}`
  }

  return `/produits/${product.slug}`
}

export function getLocalizedProduct(product: Product, locale: Locale) {
  if (locale === "fr") {
    return {
      ...product,
      path: getProductPath(product, locale),
      seoTitle: product.seoTitle,
      seoDescription: product.seoDescription,
      technicalDetails: product.technicalDetails,
    }
  }

  const translation = productTranslations[product.id]

  return {
    ...product,
    slug: translation.enSlug,
    path: getProductPath(product, locale),
    name: translation.name,
    category: translation.category,
    shortDescription: translation.shortDescription,
    description: translation.description,
    seoTitle: translation.seoTitle,
    seoDescription: translation.seoDescription,
    imageAlt: translation.imageAlt,
    technicalDetails: product.technicalDetails.map((detail, index) => ({
      label: detail.labelEn ?? technicalLabelsEn[index] ?? detail.label,
      value: detail.labelEn ? (detail.valueEn ?? detail.value) : translateTechnicalValue(detail, index, product),
    })),
  }
}

export function getProductByEnglishSlug(slug: string) {
  return products.find((product) => productTranslations[product.id].enSlug === slug)
}

export function getLanguageAlternates(frPath: string, enPath: string): Metadata["alternates"] {
  return {
    canonical: absoluteUrl(frPath),
    languages: {
      fr: absoluteUrl(frPath),
      en: absoluteUrl(enPath),
      "x-default": absoluteUrl(frPath),
    },
  }
}

export function getPageLanguageAlternates(currentPath: string, locale: Locale, frPath: string, enPath: string) {
  return {
    canonical: absoluteUrl(currentPath),
    languages: {
      fr: absoluteUrl(frPath),
      en: absoluteUrl(enPath),
      "x-default": absoluteUrl(frPath),
    },
  } satisfies Metadata["alternates"]
}

export function getSitemapAlternates(frPath: string, enPath: string) {
  return {
    languages: {
      fr: absoluteUrl(frPath),
      en: absoluteUrl(enPath),
      "x-default": absoluteUrl(frPath),
    },
  }
}

export function getHomeMetadata(locale: Locale): Metadata {
  const isEnglish = locale === "en"
  const currentPath = isEnglish ? "/en" : "/"
  const title = siteConfig.defaultTitle
  const description = isEnglish
    ? "Pladet Emballages manufactures plastic jerry cans, caps and handles for professional and industrial customers in Tunisia."
    : "Fabricant à Tunis de bidons en PEHD de 1,5 à 20 litres, de bouchons et de poignées plastiques. Consultez les caractéristiques et demandez un devis industriel."

  return buildLandingMetadata(locale, currentPath, "/", "/en/", title, description)
}

export function getCatalogueMetadata(locale: Locale): Metadata {
  const { productListing, productsBasePath } = dictionary[locale]
  return buildLandingMetadata(
    locale,
    productsBasePath,
    dictionary.fr.productsBasePath,
    dictionary.en.productsBasePath,
    `${productListing.title} | ${siteConfig.name}`,
    productListing.description,
  )
}

function buildLandingMetadata(
  locale: Locale, currentPath: string, frPath: string, enPath: string, title: string, description: string,
): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: getPageLanguageAlternates(currentPath, locale, frPath, enPath),
    openGraph: {
      title,
      description,
      url: absoluteUrl(currentPath),
      siteName: siteConfig.name,
      images: [
        {
          url: absoluteAssetUrl(siteConfig.defaultOgImage),
          width: 1449,
          height: 1086,
          alt: dictionary[locale].about.imageAlt,
        },
      ],
      locale: dictionary[locale].locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteAssetUrl(siteConfig.defaultOgImage)],
    },
  }
}
