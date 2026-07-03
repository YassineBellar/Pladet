export type TechnicalDetail = {
  label: string
  value: string
}

export type Product = {
  id: string
  slug: string
  name: string
  category: string
  shortDescription: string
  description: string
  mainImage: string
  galleryImages: string[]
  imageAlt: string
  galleryImageAlts: string[]
  technicalDetails: TechnicalDetail[]
  seoTitle: string
  seoDescription: string
}

function bidonDetails(format: string): TechnicalDetail[] {
  return [
    { label: "Gamme", value: "Bidons plastiques" },
    { label: "Format", value: format },
    { label: "Utilisation", value: "Conditionnement, stockage et transport de liquides" },
    { label: "Matière", value: "PEHD" },
    { label: "Couleurs", value: "Selon choix du client et faisabilité de production" },
    { label: "Compatibilité", value: "Compatible avec bouchons adaptés selon modèle" },
    { label: "Personnalisation", value: "Formats et finitions personnalisables selon besoin" },
  ]
}

function bouchonDetails(format: string): TechnicalDetail[] {
  return [
    { label: "Gamme", value: "Bouchons plastiques" },
    { label: "Format", value: format },
    { label: "Utilisation", value: "Fermeture de contenants plastiques" },
    { label: "Matière", value: "PEHD" },
    { label: "Couleurs", value: "Couleurs selon choix du client" },
    { label: "Compatibilité", value: "Compatible selon modèle de contenant" },
    { label: "Personnalisation", value: "Finitions et coloris adaptables selon besoin" },
  ]
}

function poigneeDetails(format: string): TechnicalDetail[] {
  return [
    { label: "Gamme", value: "Poignées plastiques" },
    { label: "Format", value: format },
    { label: "Utilisation", value: "Manutention et transport de contenants" },
    { label: "Matière", value: "PEHD" },
    { label: "Couleurs", value: "Couleurs selon choix du client" },
    { label: "Compatibilité", value: "Compatible selon modèle de bidon ou contenant" },
    { label: "Personnalisation", value: "Adaptation selon besoin industriel" },
  ]
}

export const products: Product[] = [
  {
    id: "bidon-5l",
    slug: "bidon-5l",
    name: "Bidon 5 L",
    category: "Bidons",
    shortDescription: "Bidon plastique polyvalent pour le conditionnement professionnel de liquides.",
    description:
      "Le bidon 5 L est une solution de conditionnement pratique pour les usages professionnels et industriels. Sa configuration peut être adaptée selon le produit à conditionner, les contraintes de manipulation et le cahier des charges du client.",
    mainImage: "/bidon5l1.png",
    galleryImages: ["/bidon5l1.png", "/bidon5lj.png", "/bidon5lt.png", "/bidon5lt1.png", "/bidon5lt2.png"],
    imageAlt: "Bidon plastique 5 litres, vue principale",
    galleryImageAlts: [
      "Bidon plastique 5 litres jaune, vue principale",
      "Bidon plastique 5 litres jaune, vue en situation",
      "Bidon plastique 5 litres blanc, vue de face",
      "Bidon plastique 5 litres blanc, vue latérale",
      "Bidon plastique 5 litres blanc, vue produit",
    ],
    technicalDetails: bidonDetails("5 L"),
    seoTitle: "Bidon plastique 5 L | Pladet Emballages",
    seoDescription:
      "Bidon plastique 5 L pour conditionnement professionnel, avec matière, couleur et finition adaptables selon cahier des charges.",
  },
  {
    id: "bidon-475l",
    slug: "bidon-475l",
    name: "Bidon 4.75 L",
    category: "Bidons",
    shortDescription: "Format plastique intermédiaire pour conditionnement et transport de liquides.",
    description:
      "Le bidon 4.75 L répond aux besoins de conditionnement lorsque le format doit rester compact tout en conservant une bonne capacité utile. Les caractéristiques finales sont définies selon l'usage, le type de produit et les contraintes de production.",
    mainImage: "/bidon475.png",
    galleryImages: ["/bidon475.png", "/bidons.png"],
    imageAlt: "Bidon plastique 4,75 litres, vue principale",
    galleryImageAlts: [
      "Bidon plastique 4,75 litres jaune, vues produit",
      "Gamme de bidons plastiques Pladet Emballages",
    ],
    technicalDetails: bidonDetails("4.75 L"),
    seoTitle: "Bidon plastique 4.75 L | Pladet Emballages",
    seoDescription:
      "Bidon plastique 4.75 L pour usages professionnels et industriels, personnalisable selon cahier des charges.",
  },
  {
    id: "bidon-3l",
    slug: "bidon-3l",
    name: "Bidon 3 L",
    category: "Bidons",
    shortDescription: "Bidon plastique compact adapté aux petits et moyens volumes professionnels.",
    description:
      "Le bidon 3 L convient aux besoins de conditionnement plus compacts tout en conservant une présentation propre et une prise en main adaptée. Le format, la matière et les accessoires peuvent être ajustés selon le besoin du client.",
    mainImage: "/bidon3l.png",
    galleryImages: ["/bidon3l.png", "/bidons.png"],
    imageAlt: "Bidon plastique 3 litres, vue principale",
    galleryImageAlts: [
      "Bidon plastique 3 litres jaune, vue principale",
      "Gamme de bidons plastiques Pladet Emballages",
    ],
    technicalDetails: bidonDetails("3 L"),
    seoTitle: "Bidon plastique 3 L | Pladet Emballages",
    seoDescription:
      "Bidon plastique 3 L pour conditionnement de liquides, avec configuration adaptable selon besoin industriel.",
  },
  {
    id: "bidon-15l",
    slug: "bidon-15l",
    name: "Bidon 1.5 L",
    category: "Bidons",
    shortDescription: "Petit bidon plastique pour conditionnement propre, pratique et personnalisable.",
    description:
      "Le bidon 1.5 L est destiné aux conditionnements de plus petite capacité, avec une conception adaptée aux usages professionnels. Les détails de matière, couleur, fermeture et finition sont déterminés selon cahier des charges.",
    mainImage: "/bidon15.png",
    galleryImages: ["/bidon15.png", "/bidons.png"],
    imageAlt: "Bidon plastique 1,5 litre, vue principale",
    galleryImageAlts: [
      "Bidon plastique 1,5 litre jaune, vue principale",
      "Gamme de bidons plastiques Pladet Emballages",
    ],
    technicalDetails: bidonDetails("1.5 L"),
    seoTitle: "Bidon plastique 1.5 L | Pladet Emballages",
    seoDescription:
      "Bidon plastique 1.5 L pour conditionnement professionnel, avec couleurs et finitions adaptables selon demande.",
  },
  {
    id: "bidon-10l",
    slug: "bidon-10l",
    name: "Bidon 10 L",
    category: "Bidons",
    shortDescription: "Bidon plastique de capacité supérieure pour stockage et transport de liquides.",
    description:
      "Le bidon 10 L accompagne les besoins de stockage, manutention et transport dans un cadre professionnel. Sa conception peut être adaptée selon le type de liquide, la fermeture attendue et les contraintes de manipulation.",
    mainImage: "/10l1.png",
    galleryImages: ["/10l1.png", "/10l2.png"],
    imageAlt: "Bidon plastique 10 litres avec bouchon rouge, vue principale",
    galleryImageAlts: [
      "Bidon plastique 10 litres avec bouchon rouge, vue de face",
      "Bidon plastique 10 litres avec bouchon rouge, vue latérale",
    ],
    technicalDetails: bidonDetails("10 L"),
    seoTitle: "Bidon plastique 10 L | Pladet Emballages",
    seoDescription:
      "Bidon plastique 10 L pour stockage et transport de liquides, avec configuration selon cahier des charges.",
  },
  {
    id: "bidon-20l",
    slug: "bidon-20l",
    name: "Bidon 20 L",
    category: "Bidons",
    shortDescription: "Grand bidon plastique pour usages industriels et conditionnement de volumes importants.",
    description:
      "Le bidon 20 L est pensé pour les besoins de conditionnement de volumes plus importants dans les environnements professionnels. Les spécifications finales restent définies selon le cahier des charges, le produit conditionné et les exigences de manipulation.",
    mainImage: "/20l.png",
    galleryImages: ["/20l.png", "/20l1.png"],
    imageAlt: "Bidon plastique 20 litres avec bouchon bleu, vue principale",
    galleryImageAlts: [
      "Bidon plastique 20 litres avec bouchon bleu, vue latérale",
      "Bidon plastique 20 litres avec bouchon bleu, vue de face",
    ],
    technicalDetails: bidonDetails("20 L"),
    seoTitle: "Bidon plastique 20 L | Pladet Emballages",
    seoDescription:
      "Bidon plastique 20 L pour usages industriels, stockage et transport, avec matière et accessoires selon cahier des charges.",
  },
  {
    id: "bouchon-25mm",
    slug: "bouchon-25mm",
    name: "Bouchon 25 mm",
    category: "Bouchons",
    shortDescription: "Bouchon plastique compact pour fermeture de contenants compatibles.",
    description:
      "Le bouchon 25 mm est une solution de fermeture destinée aux contenants compatibles. Il peut être produit dans différents coloris selon le besoin du client et les contraintes de production.",
    mainImage: "/bouchon25.png",
    galleryImages: ["/bouchon25.png", "/b25.png"],
    imageAlt: "Bouchon plastique 25 mm rouge, vue principale",
    galleryImageAlts: [
      "Bouchon plastique 25 mm rouge, vue produit",
      "Bouchons plastiques 25 mm disponibles en plusieurs couleurs",
    ],
    technicalDetails: bouchonDetails("25 mm"),
    seoTitle: "Bouchon plastique 25 mm | Pladet Emballages",
    seoDescription:
      "Bouchon plastique 25 mm pour contenants compatibles, avec couleurs selon choix du client et matière selon cahier des charges.",
  },
  {
    id: "bouchon-29-21-monopiece",
    slug: "bouchon-29-21-monopiece",
    name: "Bouchon 29/21 monopièce",
    category: "Bouchons plastiques",
    shortDescription:
      "Bouchon plastique monopièce 29/21 mm conçu pour assurer une fermeture pratique et fiable des contenants compatibles.",
    description:
      "Le bouchon 29/21 monopièce est une solution de fermeture compacte destinée aux contenants compatibles avec ce format. Sa conception monopièce facilite son utilisation et permet une fermeture adaptée aux besoins du conditionnement professionnel.",
    mainImage: "/bouchon 2921 monopiece.png",
    galleryImages: [],
    imageAlt: "Bouchon plastique 29/21 mm monopièce",
    galleryImageAlts: [],
    technicalDetails: [
      { label: "Gamme", value: "Bouchons plastiques" },
      { label: "Format", value: "29/21 mm" },
      { label: "Utilisation", value: "Fermeture de contenants compatibles" },
      { label: "Matière", value: "PET" },
      { label: "Couleurs", value: "Couleurs selon choix du client" },
      { label: "Compatibilité", value: "Selon le modèle de contenant" },
      { label: "Personnalisation", value: "Finitions et coloris adaptés selon besoin" },
    ],
    seoTitle: "Bouchon 29/21 monopièce PET | Pladet Emballages",
    seoDescription:
      "Découvrez le bouchon plastique 29/21 monopièce de Pladet Emballages, conçu pour la fermeture professionnelle de contenants compatibles.",
  },
  {
    id: "bouchon-35mm",
    slug: "bouchon-35mm",
    name: "Bouchon 35 mm",
    category: "Bouchons",
    shortDescription: "Fermeture plastique adaptable pour conditionnement professionnel.",
    description:
      "Le bouchon 35 mm permet d'accompagner des contenants plastiques compatibles dans des contextes de conditionnement professionnels. Les coloris, finitions et matières sont ajustés selon cahier des charges.",
    mainImage: "/bouchon35.png",
    galleryImages: ["/bouchon35.png", "/b35.png"],
    imageAlt: "Bouchon plastique 35 mm, vue principale",
    galleryImageAlts: [
      "Bouchons plastiques 35 mm en plusieurs couleurs",
      "Bouchon plastique 35 mm jaune, vue produit",
    ],
    technicalDetails: bouchonDetails("35 mm"),
    seoTitle: "Bouchon plastique 35 mm | Pladet Emballages",
    seoDescription:
      "Bouchon plastique 35 mm pour fermeture de contenants, personnalisable selon besoin industriel.",
  },
  {
    id: "bouchon-38mm",
    slug: "bouchon-38mm",
    name: "Bouchon 38 mm",
    category: "Bouchons",
    shortDescription: "Bouchon plastique pour fermeture fiable de bidons ou flacons compatibles.",
    description:
      "Le bouchon 38 mm est conçu pour la fermeture de contenants compatibles, avec une approche orientée usage professionnel. Les détails de compatibilité sont validés selon le modèle de contenant.",
    mainImage: "/bouchon38.png",
    galleryImages: ["/bouchon38.png", "/bouchons-plastique.jpeg"],
    imageAlt: "Bouchon plastique 38 mm bleu, vue principale",
    galleryImageAlts: [
      "Bouchon plastique 38 mm bleu, vue produit",
      "Bouchons plastiques disponibles en plusieurs couleurs",
    ],
    technicalDetails: bouchonDetails("38 mm"),
    seoTitle: "Bouchon plastique 38 mm | Pladet Emballages",
    seoDescription:
      "Découvrez le bouchon plastique 38 mm en PEHD de Pladet Emballages, disponible en plusieurs couleurs pour les contenants compatibles.",
  },
  {
    id: "bouchon-4048mm",
    slug: "bouchon-4048mm",
    name: "Bouchon 40/48 mm",
    category: "Bouchons",
    shortDescription: "Bouchon plastique pour contenants compatibles avec formats 40/48 mm.",
    description:
      "Le bouchon 40/48 mm répond aux besoins de fermeture de contenants compatibles dans un cadre industriel ou professionnel. La compatibilité exacte, la matière et le coloris sont définis selon le cahier des charges.",
    mainImage: "/bouchon48.png",
    galleryImages: ["/bouchon48.png", "/plastic-caps-closures.png"],
    imageAlt: "Bouchon plastique 40/48 mm, vue principale",
    galleryImageAlts: [
      "Bouchons plastiques 40/48 mm en plusieurs couleurs",
      "Bouchons plastiques ouverts et fermés, détail produit",
    ],
    technicalDetails: bouchonDetails("40/48 mm"),
    seoTitle: "Bouchon plastique 40/48 mm | Pladet Emballages",
    seoDescription:
      "Bouchon plastique 40/48 mm pour contenants compatibles, avec couleurs et finitions selon choix du client.",
  },
  {
    id: "poignee-38mm",
    slug: "poignee-38mm",
    name: "Poignée 38 mm",
    category: "Poignées",
    shortDescription: "Poignée plastique pour faciliter la prise en main de contenants compatibles.",
    description:
      "La poignée 38 mm facilite la manipulation et le transport de contenants compatibles. Elle peut être produite en plusieurs couleurs selon le choix du client et les contraintes du cahier des charges.",
    mainImage: "/poignee38.png",
    galleryImages: ["/poignee38.png", "/poignees.png"],
    imageAlt: "Poignée plastique 38 mm, vue principale",
    galleryImageAlts: [
      "Poignées plastiques 38 mm en plusieurs couleurs",
      "Poignées plastiques Pladet Emballages, vue groupée",
    ],
    technicalDetails: poigneeDetails("38 mm"),
    seoTitle: "Poignée plastique 38 mm | Pladet Emballages",
    seoDescription:
      "Poignée plastique 38 mm pour bidons et contenants compatibles, avec couleurs selon choix du client.",
  },
  {
    id: "poignee-4048mm",
    slug: "poignee-4048mm",
    name: "Poignée 40/48 mm",
    category: "Poignées",
    shortDescription: "Poignée plastique adaptable pour contenants compatibles 40/48 mm.",
    description:
      "La poignée 40/48 mm est destinée aux contenants compatibles pour améliorer le confort de transport et de manutention. La compatibilité, la matière et les coloris sont validés selon besoin industriel.",
    mainImage: "/poignee48.png",
    galleryImages: ["/poignee48.png", "/poignees.png"],
    imageAlt: "Poignée plastique 40/48 mm, vue principale",
    galleryImageAlts: [
      "Poignées plastiques 40/48 mm en plusieurs couleurs",
      "Poignées plastiques Pladet Emballages, vue groupée",
    ],
    technicalDetails: poigneeDetails("40/48 mm"),
    seoTitle: "Poignée plastique 40/48 mm | Pladet Emballages",
    seoDescription:
      "Poignée plastique 40/48 mm pour contenants compatibles, avec coloris et configuration selon cahier des charges.",
  },
]

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}
