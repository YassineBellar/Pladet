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
    languageName: "Francais",
    homePath: "/",
    productsPath: "/produits",
    productsBasePath: "/produits",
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
      frAria: "Afficher le site en francais",
      enAria: "View the website in English",
    },
    hero: {
      h1: "Fabricant de bidons, bouchons et poignées plastiques",
      displayTitleTop: "Solutions",
      displayTitleBottom: "d'Emballage",
      subtitle: "Votre partenaire de confiance pour des solutions d'emballage plastique innovantes et durables",
      contactCta: "Nous Contacter",
      productsCta: "Voir nos Produits",
      logoAria: "Retour a la section accueil",
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu",
    },
    products: {
      eyebrow: "Catalogue",
      title: "Nos Produits",
      subtitle:
        "Decouvrez nos principales solutions d'emballage plastique, concues pour repondre aux exigences des secteurs industriels.",
      cardCta: "Voir le produit",
      cardAriaPrefix: "Voir le produit",
      downloadCatalogue: "Telecharger le catalogue",
      downloadTitle: "Telecharger le catalogue Pladet Emballages au format PDF",
    },
    about: {
      title: "A Propos de Nous",
      since: "Depuis 2006",
      paragraph:
        "Pladet Emballages est une entreprise tunisienne specialisee dans la fabrication de produits plastiques destines aux professionnels et aux industriels, notamment les bidons, les bouchons et les poignees. Presente sur le marche depuis 2006, notre societe s'est construite autour d'un engagement constant envers la qualite, la fiabilite et la satisfaction client. Grace a notre savoir-faire industriel et a notre capacite a assurer une production reguliere, nous accompagnons nos clients avec des produits pratiques, resistants et adaptes aux exigences de leurs activites.",
      imageAlt: "Produits plastiques fabriques par Pladet Emballages",
      stats: ["Depuis 2006", "500+ Clients Satisfaits", "Exigence qualite"],
    },
    references: {
      title: "Ils nous ont fait confiance",
      subtitle:
        "Des entreprises de reference ont choisi Pladet Emballages pour leurs besoins en conditionnement plastique.",
    },
    certifications: {
      title: "Nos Certifications",
      subtitle: "Nos certifications temoignent de notre engagement envers la qualite et le respect des normes internationales.",
      quality: "Certification Qualite",
      award2024: "Marque de l'Annee 2024-2025",
      award2025: "Marque de l'Annee 2025-2026",
    },
    contact: {
      title: "Contactez-Nous",
      subtitle: "Pret a discuter de votre projet ? Notre equipe est la pour vous accompagner dans vos besoins d'emballage.",
      infoTitle: "Informations de Contact",
      phone: "Telephone",
      email: "E-mail",
      address: "Adresse",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "Votre email",
      messagePlaceholder: "Votre message",
      sending: "Envoi en cours...",
      submit: "Envoyer le Message",
      requiredError: "Veuillez remplir tous les champs obligatoires.",
      success: "Votre message a ete envoye avec succes. Nous vous repondrons dans les plus brefs delais.",
      failure: "L'envoi n'a pas abouti. Merci de nous contacter directement par e-mail a",
      mapsTitle: "Localisation Pladet Emballages",
      whatsappAria: "Contacter Pladet Emballages sur WhatsApp",
    },
    footer: {
      intro: "Votre partenaire de confiance pour des solutions d'emballage plastique innovantes et durables.",
      products: "Produits",
      contact: "CONTACT",
      follow: "Suivez-Nous",
      rights: "Tous droits reserves.",
      logoAria: "Retour a l'accueil de Pladet Emballages",
    },
    productPage: {
      breadcrumbLabel: "Fil d'Ariane",
      breadcrumbHome: "Accueil",
      breadcrumbProducts: "Produits",
      backToProducts: "Retour aux produits",
      contactCta: "Nous contacter",
      detailsEyebrow: "Details techniques",
      detailsTitle: "Caracteristiques generales",
      contactEyebrow: "Contact",
      contactTitle: "Besoin d'informations sur ce produit ?",
      contactText:
        "Notre equipe reste a votre disposition pour toute demande de devis, information technique ou disponibilite produit.",
      footerProducts: ["Bidon 5 L", "Bidon 20 L", "Bouchon 29/21", "Bouchon 35 mm", "Poignee 38 mm"],
    },
    productListing: {
      title: "Catalogue de bidons, bouchons et poignees plastiques",
      description:
        "Consultez le catalogue Pladet Emballages: bidons plastiques, bouchons et poignees pour conditionnement professionnel et industriel.",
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
    productsPath: "/en/products",
    productsBasePath: "/en/products",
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
      frAria: "Afficher le site en francais",
      enAria: "View the website in English",
    },
    hero: {
      h1: "Manufacturer of Plastic Jerry Cans, Caps and Handles",
      displayTitleTop: "Packaging",
      displayTitleBottom: "Solutions",
      subtitle: "A trusted partner for durable plastic packaging solutions for professional and industrial customers",
      contactCta: "Contact Us",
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
      failure: "The message could not be sent. Please contact us directly by e-mail at",
      mapsTitle: "Pladet Emballages location",
      whatsappAria: "Contact Pladet Emballages on WhatsApp",
    },
    footer: {
      intro: "A trusted partner for durable plastic packaging solutions for professional and industrial customers.",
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
      contactCta: "Contact Us",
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
    name: "5 L Plastic Jerry Can",
    category: "Jerry Cans",
    shortDescription: "Plastic jerry can for professional liquid packaging.",
    description:
      "The 5 L plastic jerry can is a practical packaging solution for professional and industrial requirements.",
    seoTitle: "5 L Plastic Jerry Can | Pladet Emballages",
    seoDescription:
      "5 L plastic jerry can for professional packaging, with material, colour and finish adapted to requirements.",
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
    name: "10 L Plastic Jerry Can",
    category: "Jerry Cans",
    shortDescription: "Higher-capacity plastic jerry can for storage and liquid packaging.",
    description: "The 10 L plastic jerry can supports storage, handling and transport requirements.",
    seoTitle: "10 L Plastic Jerry Can | Pladet Emballages",
    seoDescription: "10 L plastic jerry can for liquid storage and packaging requirements.",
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
    name: "29/21 One-Piece PET Cap",
    category: "Caps",
    shortDescription: "One-piece 29/21 PET cap for compatible professional containers.",
    description: "The 29/21 one-piece PET cap is a compact closure solution for compatible containers.",
    seoTitle: "29/21 One-Piece PET Cap | Pladet Emballages",
    seoDescription: "29/21 one-piece PET cap for professional closure of compatible containers.",
    imageAlt: "29/21 one-piece PET plastic cap manufactured by Pladet Emballages",
  },
  "bouchon-35mm": {
    enSlug: "35mm-plastic-cap",
    name: "35 mm Plastic Cap",
    category: "Caps",
    shortDescription: "Adaptable plastic closure for professional packaging.",
    description: "The 35 mm plastic cap is designed for compatible containers in professional packaging contexts.",
    seoTitle: "35 mm Plastic Cap | Pladet Emballages",
    seoDescription: "35 mm plastic cap for compatible containers and professional packaging requirements.",
    imageAlt: "35 mm plastic cap manufactured by Pladet Emballages",
  },
  "bouchon-38mm": {
    enSlug: "38mm-plastic-cap",
    name: "38 mm Plastic Cap",
    category: "Caps",
    shortDescription: "Plastic cap for reliable closure of compatible jerry cans or bottles.",
    description: "The 38 mm plastic cap is designed for compatible containers and professional use.",
    seoTitle: "38 mm Plastic Cap | Pladet Emballages",
    seoDescription:
      "38 mm PEHD plastic cap available in several colours for compatible professional containers.",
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
    name: "38 mm Plastic Handle",
    category: "Handles",
    shortDescription: "Plastic handle for compatible containers.",
    description: "The 38 mm plastic handle supports handling of compatible containers.",
    seoTitle: "38 mm Plastic Handle | Pladet Emballages",
    seoDescription: "38 mm plastic handle for compatible jerry cans and containers.",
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

const technicalLabelsEn = ["Range", "Format", "Use", "Material", "Colours", "Compatibility", "Customisation"]

function translateTechnicalValue(detail: TechnicalDetail, index: number, product: Product) {
  if (index === 0) return productTranslations[product.id]?.category ?? detail.value
  if (index === 2) {
    if (product.category.toLowerCase().includes("bouchon")) return "Closure of compatible plastic containers"
    if (product.category.toLowerCase().includes("poign")) return "Handling of compatible containers"
    return "Packaging, storage and handling of liquids"
  }
  if (index === 4) return "Colours according to customer requirements"
  if (index === 5) return "Compatibility according to container model"
  if (index === 6) return "Finishes and colours adaptable to requirements"
  return detail.value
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
      label: technicalLabelsEn[index] ?? detail.label,
      value: translateTechnicalValue(detail, index, product),
    })),
  }
}

export function getProductByEnglishSlug(slug: string) {
  return products.find((product) => productTranslations[product.id].enSlug === slug)
}

export function getEquivalentPath(pathType: "home" | "products", locale: Locale) {
  if (pathType === "home") return dictionary[locale].homePath
  return dictionary[locale].productsPath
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
  const title = siteConfig.name
  const description = isEnglish
    ? "Pladet Emballages manufactures plastic jerry cans, caps and handles for professional and industrial customers."
    : "Pladet Emballages fabrique des bidons, bouchons et poignées plastiques destinés aux professionnels et aux industriels."

  return {
    title: { absolute: title },
    description,
    alternates: getPageLanguageAlternates(currentPath, locale, "/", "/en"),
    openGraph: {
      title,
      description,
      url: absoluteUrl(currentPath),
      siteName: siteConfig.name,
      images: [
        {
          url: absoluteAssetUrl(siteConfig.defaultOgImage),
          width: 1200,
          height: 630,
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
