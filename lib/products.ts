export type TechnicalDetail = {
  label: string
  value: string
  labelEn?: string
  valueEn?: string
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
    name: "Bidon PEHD 5 litres",
    category: "Bidons",
    shortDescription: "Trois grammages au choix pour un même format à poignée intégrée.",
    description: "Le bidon de 5 litres en polyéthylène haute densité se décline en 160 g, 180 g et 190 g. Son emprise à la base permet de préparer le calage en carton. Pour un projet de conditionnement d’huile d’olive ou d’une autre huile alimentaire, précisez le liquide et les conditions de remplissage afin que notre équipe confirme l’aptitude au contact alimentaire de la variante choisie.",
    mainImage: "/catalogue/bidon-5l.webp",
    galleryImages: ["/bidon5l1.png", "/bidon5lj.png", "/bidon5lt.png", "/bidon5lt1.png", "/bidon5lt2.png"],
    imageAlt: "Bidon plastique 5 litres, vue principale",
    galleryImageAlts: [
      "Bidon plastique 5 litres jaune, vue principale",
      "Bidon plastique 5 litres jaune, vue en situation",
      "Bidon plastique 5 litres blanc, vue de face",
      "Bidon plastique 5 litres blanc, vue latérale",
      "Bidon plastique 5 litres blanc, vue produit",
    ],
    technicalDetails: [
      { label: "Capacité nominale", labelEn: "Nominal capacity", value: "5 L" },
      { label: "Matière", labelEn: "Material", value: "PEHD", valueEn: "HDPE" },
      { label: "Coloris illustrés", labelEn: "Colours shown", value: "Jaune et blanc", valueEn: "Yellow and white" },
      { label: "Grammages disponibles", labelEn: "Available weights", value: "160 g · 180 g · 190 g" },
      { label: "Dimensions à la base", labelEn: "Base dimensions", value: "184 × 128 mm" },
      { label: "Hauteur au col", labelEn: "Height to neck", value: "284,5 mm", valueEn: "284.5 mm" },
      { label: "Prise en main", labelEn: "Grip", value: "Poignée intégrée", valueEn: "Integral handle" },
    ],
    seoTitle: "Bidon plastique PEHD 5 L en Tunisie | Pladet Emballages",
    seoDescription: "Comparez les bidons PEHD 5 L de 160 g, 180 g et 190 g. Consultez les dimensions et demandez à PLADET EMBALLAGES un devis pour votre série en Tunisie.",
  },
  {
    id: "bidon-475l",
    slug: "bidon-475l",
    name: "Bidon PEHD 4,75 litres",
    category: "Bidons",
    shortDescription: "Format plastique intermédiaire pour conditionnement et transport de liquides.",
    description: "Un format intermédiaire entre les bidons de 3 et 5 litres. Indiquez vos contraintes de remplissage et de mise en carton pour préparer un devis.",
    mainImage: "/catalogue/bidon-475l.webp",
    galleryImages: ["/bidon475.png", "/bidons.png"],
    imageAlt: "Bidon plastique 4,75 litres, vue principale",
    galleryImageAlts: [
      "Bidon plastique 4,75 litres jaune, vues produit",
      "Gamme de bidons plastiques Pladet Emballages",
    ],
    technicalDetails: bidonDetails("4,75 L"),
    seoTitle: "Bidon PEHD 4,75 litres en Tunisie | Pladet Emballages",
    seoDescription: "Bidon PEHD 4,75 litres en Tunisie. Indiquez vos contraintes de remplissage et de mise en carton pour préparer un devis.",
  },
  {
    id: "bidon-3l",
    slug: "bidon-3l",
    name: "Bidon PEHD 3 litres",
    category: "Bidons",
    shortDescription: "Bidon plastique compact adapté aux petits et moyens volumes professionnels.",
    description: "Ce bidon de 3 litres convient au conditionnement de liquides en petites unités de vente. Pour chiffrer une série, précisez le liquide, le coloris et la quantité souhaitée.",
    mainImage: "/catalogue/bidon-3l.webp",
    galleryImages: ["/bidon3l.png", "/bidons.png"],
    imageAlt: "Bidon plastique 3 litres, vue principale",
    galleryImageAlts: [
      "Bidon plastique 3 litres jaune, vue principale",
      "Gamme de bidons plastiques Pladet Emballages",
    ],
    technicalDetails: bidonDetails("3 L"),
    seoTitle: "Bidon PEHD 3 litres en Tunisie | Pladet Emballages",
    seoDescription: "Bidon PEHD 3 litres en Tunisie. Pour chiffrer une série, précisez le liquide, le coloris et la quantité souhaitée.",
  },
  {
    id: "bidon-15l",
    slug: "bidon-15l",
    name: "Bidon PEHD 1,5 litre",
    category: "Bidons",
    shortDescription: "Petit bidon plastique pour conditionnement propre, pratique et personnalisable.",
    description: "Le format de 1,5 litre répond aux besoins de conditionnement en petits volumes. Pour prévoir la fermeture et le prix du bidon, transmettez à notre équipe le type de liquide et le nombre de pièces à fabriquer.",
    mainImage: "/catalogue/bidon-15l.webp",
    galleryImages: ["/bidon15.png", "/bidons.png"],
    imageAlt: "Bidon plastique 1,5 litre, vue principale",
    galleryImageAlts: [
      "Bidon plastique 1,5 litre jaune, vue principale",
      "Gamme de bidons plastiques Pladet Emballages",
    ],
    technicalDetails: bidonDetails("1,5 L"),
    seoTitle: "Bidon PEHD 1,5 litre en Tunisie | Pladet Emballages",
    seoDescription: "Bidon PEHD 1,5 litre en Tunisie. Pour prévoir la fermeture et le prix du bidon, transmettez à notre équipe le type de liquide et le nombre de pièces à fabriquer.",
  },
  {
    id: "bidon-10l",
    slug: "bidon-10l",
    name: "Bidon PEHD 10 litres",
    category: "Bidons",
    shortDescription: "Bidon de 375 g à poignée intégrée pour le conditionnement en 10 litres.",
    description: "Le bidon de 10 litres possède une poignée moulée dans le corps et un col fileté. Son volume à ras bord permet de distinguer la capacité totale du volume nominal de remplissage. Pour choisir le bouchon, communiquez le profil de votre fermeture et les caractéristiques du liquide à conditionner.",
    mainImage: "/catalogue/bidon-10l.webp",
    galleryImages: ["/10l1.png", "/10l2.png"],
    imageAlt: "Bidon plastique 10 litres avec bouchon rouge, vue principale",
    galleryImageAlts: [
      "Bidon plastique 10 litres avec bouchon rouge, vue de face",
      "Bidon plastique 10 litres avec bouchon rouge, vue latérale",
    ],
    technicalDetails: [
      { label: "Capacité nominale", labelEn: "Nominal capacity", value: "10 L" },
      { label: "Capacité à ras bord", labelEn: "Brimful capacity", value: "11 130 ± 300 ml", valueEn: "11,130 ± 300 ml" },
      { label: "Matière", labelEn: "Material", value: "PEHD", valueEn: "HDPE" },
      { label: "Masse à vide", labelEn: "Empty weight", value: "375 ± 5 g" },
      { label: "Dimensions (L × l × H)", labelEn: "Dimensions (L × W × H)", value: "230 × 185 × 320,5 mm", valueEn: "230 × 185 × 320.5 mm" },
      { label: "Diamètre extérieur du filetage", labelEn: "Outside thread diameter", value: "49,6 mm", valueEn: "49.6 mm" },
      { label: "Pas du filetage", labelEn: "Thread pitch", value: "3 mm" },
      { label: "Prise en main", labelEn: "Grip", value: "Poignée intégrée", valueEn: "Integral handle" },
    ],
    seoTitle: "Bidon plastique PEHD 10 L en Tunisie | Pladet Emballages",
    seoDescription: "Bidon PEHD 10 L à poignée intégrée, masse de 375 ± 5 g. Dimensions, volume à ras bord et filetage pour préparer votre demande de devis en Tunisie.",
  },
  {
    id: "bidon-20l",
    slug: "bidon-20l",
    name: "Bidon PEHD 20 litres",
    category: "Bidons",
    shortDescription: "Grand bidon plastique pour usages industriels et conditionnement de volumes importants.",
    description: "Ce bidon de 20 litres permet de regrouper un volume important de liquide dans un seul contenant. Précisez les conditions de manutention et de stockage pour faire valider la configuration de votre série.",
    mainImage: "/catalogue/bidon-20l.webp",
    galleryImages: ["/20l.png", "/20l1.png"],
    imageAlt: "Bidon plastique 20 litres avec bouchon bleu, vue principale",
    galleryImageAlts: [
      "Bidon plastique 20 litres avec bouchon bleu, vue latérale",
      "Bidon plastique 20 litres avec bouchon bleu, vue de face",
    ],
    technicalDetails: bidonDetails("20 L"),
    seoTitle: "Bidon PEHD 20 litres en Tunisie | Pladet Emballages",
    seoDescription: "Bidon PEHD 20 litres en Tunisie. Précisez les conditions de manutention et de stockage pour faire valider la configuration de votre série.",
  },
  {
    id: "bouchon-25mm",
    slug: "bouchon-25mm",
    name: "Bouchon plastique 25 mm",
    category: "Bouchons",
    shortDescription: "Bouchon plastique compact pour fermeture de contenants compatibles.",
    description: "Cette fermeture de 25 mm est destinée aux contenants de petit col. Joignez le dessin ou les dimensions de votre col à la demande de devis pour vérifier son adaptation.",
    mainImage: "/catalogue/bouchon-25mm.webp",
    galleryImages: ["/bouchon25.png", "/b25.png"],
    imageAlt: "Bouchon plastique 25 mm rouge, vue principale",
    galleryImageAlts: [
      "Bouchon plastique 25 mm rouge, vue produit",
      "Bouchons plastiques 25 mm disponibles en plusieurs couleurs",
    ],
    technicalDetails: bouchonDetails("25 mm"),
    seoTitle: "Bouchon plastique 25 mm en Tunisie | Pladet Emballages",
    seoDescription: "Bouchon plastique 25 mm en Tunisie. Joignez le dessin ou les dimensions de votre col à la demande de devis pour vérifier son adaptation.",
  },
  {
    id: "bouchon-29-21-monopiece",
    slug: "bouchon-29-21-monopiece",
    name: "Bouchon monopièce 29/21 en PE",
    category: "Bouchons plastiques",
    shortDescription: "Fermeture monopièce de 2 g pour contenants au format 29/21.",
    description: "Ce bouchon monopièce en polyéthylène est destiné aux contenants compatibles avec le format 29/21. Son diamètre extérieur de 30,6 mm et sa hauteur de 13,6 mm permettent de vérifier l’encombrement de la fermeture avant les essais de bouchage.",
    mainImage: "/catalogue/bouchon-29-21-monopiece.webp",
    galleryImages: [],
    imageAlt: "Bouchon plastique 29/21 mm monopièce",
    galleryImageAlts: [],
    technicalDetails: [
      { label: "Format", labelEn: "Format", value: "29/21 mm" },
      { label: "Matière", labelEn: "Material", value: "Polyéthylène (PE)", valueEn: "Polyethylene (PE)" },
      { label: "Masse à vide", labelEn: "Empty weight", value: "2 ± 0,5 g", valueEn: "2 ± 0.5 g" },
      { label: "Diamètre extérieur", labelEn: "Outer diameter", value: "30,6 mm", valueEn: "30.6 mm" },
      { label: "Hauteur extérieure", labelEn: "External height", value: "13,6 mm", valueEn: "13.6 mm" },
    ],
    seoTitle: "Bouchon monopièce 29/21 en polyéthylène en Tunisie | Pladet Emballages",
    seoDescription: "Bouchon plastique monopièce 29/21 en PE, masse de 2 ± 0,5 g. Dimensions et demande de devis auprès de PLADET EMBALLAGES à Tunis.",
  },
  {
    id: "bouchon-35mm",
    slug: "bouchon-35mm",
    name: "Bouchon PEHD pour col de 35 mm",
    category: "Bouchons",
    shortDescription: "Fermeture en PEHD à filet unique, disponible en version rouge.",
    description: "Le modèle rouge pour col de 35 mm pèse 5,4 g. Son filetage à un seul filet présente un pas de 4 mm. Pour équiper un bidon existant, comparez le profil de la bague du col avec ces caractéristiques avant de commander votre série.",
    mainImage: "/catalogue/bouchon-35mm.webp",
    galleryImages: ["/bouchon35.png", "/b35.png"],
    imageAlt: "Bouchon plastique 35 mm, vue principale",
    galleryImageAlts: [
      "Bouchons plastiques 35 mm en plusieurs couleurs",
      "Bouchon plastique 35 mm jaune, vue produit",
    ],
    technicalDetails: [
      { label: "Col nominal", labelEn: "Nominal neck size", value: "35 mm" },
      { label: "Matière", labelEn: "Material", value: "PEHD", valueEn: "HDPE" },
      { label: "Masse nominale", labelEn: "Nominal weight", value: "5,4 g", valueEn: "5.4 g" },
      { label: "Filetage", labelEn: "Thread", value: "Un filet, pas de 4 mm", valueEn: "Single start, 4 mm pitch" },
      { label: "Hauteur nominale", labelEn: "Nominal height", value: "20 ± 0,4 mm", valueEn: "20 ± 0.4 mm" },
      { label: "Coloris documenté", labelEn: "Documented colour", value: "Rouge", valueEn: "Red" },
    ],
    seoTitle: "Bouchon plastique 35 mm pour bidon en Tunisie | Pladet Emballages",
    seoDescription: "Bouchon rouge en PEHD pour col de 35 mm, masse de 5,4 g et pas de 4 mm. Consultez les caractéristiques et demandez un devis fabricant en Tunisie.",
  },
  {
    id: "bouchon-38mm",
    slug: "bouchon-38mm",
    name: "Bouchon PEHD pour col de 38 mm",
    category: "Bouchons",
    shortDescription: "Fermeture en PEHD injecté destinée au conditionnement de boissons.",
    description: "Ce bouchon pour col de 38 mm est destiné aux contenants de boissons. Le diamètre nominal désigne le col du contenant. Le diamètre extérieur de la capsule est de 40,6 mm, une cote utile pour vérifier son passage sur la ligne de bouchage.",
    mainImage: "/catalogue/bouchon-38mm.webp",
    galleryImages: ["/bouchon38.png", "/bouchons-plastique.jpeg"],
    imageAlt: "Bouchon plastique 38 mm bleu, vue principale",
    galleryImageAlts: [
      "Bouchon plastique 38 mm bleu, vue produit",
      "Bouchons plastiques disponibles en plusieurs couleurs",
    ],
    technicalDetails: [
      { label: "Col nominal", labelEn: "Nominal neck size", value: "38 mm" },
      { label: "Matière", labelEn: "Material", value: "PEHD injecté", valueEn: "Injection-moulded HDPE" },
      { label: "Masse cible", labelEn: "Target weight", value: "3,4 g", valueEn: "3.4 g" },
      { label: "Hauteur cible", labelEn: "Target height", value: "15,7 mm", valueEn: "15.7 mm" },
      { label: "Diamètre extérieur cible", labelEn: "Target outer diameter", value: "40,6 mm", valueEn: "40.6 mm" },
      { label: "Diamètre intérieur cible", labelEn: "Target inner diameter", value: "33,9 mm", valueEn: "33.9 mm" },
      { label: "Usage prévu", labelEn: "Intended use", value: "Conditionnement de boissons", valueEn: "Beverage packaging" },
    ],
    seoTitle: "Bouchon 38 mm pour boissons en Tunisie | Pladet Emballages",
    seoDescription: "Bouchon pour col de 38 mm destiné aux boissons, en PEHD injecté. Masse cible de 3,4 g et hauteur de 15,7 mm. Devis pour conditionneurs en Tunisie.",
  },
  {
    id: "bouchon-4048mm",
    slug: "bouchon-4048mm",
    name: "Bouchon plastique 40/48 mm",
    category: "Bouchons",
    shortDescription: "Bouchon plastique pour contenants compatibles avec formats 40/48 mm.",
    description: "Le bouchon 40/48 mm équipe les contenants dont le profil de col correspond à ce format. Pour une première commande, précisez votre modèle de contenant et le coloris souhaité.",
    mainImage: "/catalogue/bouchon-4048mm.webp",
    galleryImages: ["/bouchon48.png", "/plastic-caps-closures.png"],
    imageAlt: "Bouchon plastique 40/48 mm, vue principale",
    galleryImageAlts: [
      "Bouchons plastiques 40/48 mm en plusieurs couleurs",
      "Bouchons plastiques ouverts et fermés, détail produit",
    ],
    technicalDetails: bouchonDetails("40/48 mm"),
    seoTitle: "Bouchon plastique 40/48 mm en Tunisie | Pladet Emballages",
    seoDescription: "Bouchon plastique 40/48 mm en Tunisie. Pour une première commande, précisez votre modèle de contenant et le coloris souhaité.",
  },
  {
    id: "poignee-38mm",
    slug: "poignee-38mm",
    name: "Poignée pour col de 38 mm",
    category: "Poignées",
    shortDescription: "Poignée de portage en PEHD injecté pour contenants de boissons.",
    description: "Cette poignée se place sur un col compatible de 38 mm pour faciliter la manutention des contenants de boissons. La bague et la zone de préhension sont réunies dans une seule pièce. Pour une nouvelle bouteille ou un nouveau bidon, faites vérifier la géométrie du col et la charge de service.",
    mainImage: "/catalogue/poignee-38mm.webp",
    galleryImages: ["/poignee38.png", "/poignees.png"],
    imageAlt: "Poignée plastique 38 mm, vue principale",
    galleryImageAlts: [
      "Poignées plastiques 38 mm en plusieurs couleurs",
      "Poignées plastiques Pladet Emballages, vue groupée",
    ],
    technicalDetails: [
      { label: "Col nominal", labelEn: "Nominal neck size", value: "38 mm" },
      { label: "Matière", labelEn: "Material", value: "PEHD injecté", valueEn: "Injection-moulded HDPE" },
      { label: "Masse cible", labelEn: "Target weight", value: "6,7 g", valueEn: "6.7 g" },
      { label: "Longueur × largeur", labelEn: "Length × width", value: "89,71 × 85,1 mm", valueEn: "89.71 × 85.1 mm" },
      { label: "Diamètres de la bague (ext. / int.)", labelEn: "Ring diameters (outer / inner)", value: "52 / 46 mm" },
      { label: "Usage prévu", labelEn: "Intended use", value: "Préhension des contenants de boissons", valueEn: "Carrying beverage containers" },
    ],
    seoTitle: "Poignée plastique pour bidon 38 mm en Tunisie | Pladet Emballages",
    seoDescription: "Poignée pour col de 38 mm en PEHD injecté. Dimensions de la bague et masse de 6,7 g pour préparer vos essais de conditionnement en Tunisie.",
  },
  {
    id: "poignee-4048mm",
    slug: "poignee-4048mm",
    name: "Poignée pour bidon 40/48 mm",
    category: "Poignées",
    shortDescription: "Poignée plastique adaptable pour contenants compatibles 40/48 mm.",
    description: "Cette poignée permet de porter un contenant compatible avec le format 40/48 mm. Communiquez les dimensions du col et la masse du bidon rempli pour étudier le montage adapté.",
    mainImage: "/catalogue/poignee-4048mm.webp",
    galleryImages: ["/poignee48.png", "/poignees.png"],
    imageAlt: "Poignée plastique 40/48 mm, vue principale",
    galleryImageAlts: [
      "Poignées plastiques 40/48 mm en plusieurs couleurs",
      "Poignées plastiques Pladet Emballages, vue groupée",
    ],
    technicalDetails: poigneeDetails("40/48 mm"),
    seoTitle: "Poignée pour bidon 40/48 mm en Tunisie | Pladet Emballages",
    seoDescription: "Poignée pour bidon 40/48 mm en Tunisie. Communiquez les dimensions du col et la masse du bidon rempli pour étudier le montage adapté.",
  },
]

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug)
}
