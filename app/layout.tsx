import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"

import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"
import { getOrganizationJsonLd, safeJsonLd } from "@/lib/seo"
import "./globals.css"

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
const gaId = process.env.VERCEL_ENV === "preview" ? undefined : process.env.NEXT_PUBLIC_GA_ID || "G-C24FX01Z4R"

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Pladet Emballages",
    template: "%s | Pladet Emballages",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: absoluteUrl("/") }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Fabrication industrielle",
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      fr: absoluteUrl("/"),
      en: absoluteUrl("/en"),
      "x-default": absoluteUrl("/"),
    },
  },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    images: [
      {
        url: absoluteAssetUrl(siteConfig.defaultOgImage),
        width: 1449,
        height: 1086,
        alt: "Produits plastiques fabriqués par Pladet Emballages",
      },
    ],
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    images: [absoluteAssetUrl(siteConfig.defaultOgImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: googleSiteVerification ? { google: googleSiteVerification } : undefined,
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  icons: {
    icon: {
      url: siteConfig.miniLogo,
      type: "image/png",
    },
    shortcut: {
      url: siteConfig.miniLogo,
      type: "image/png",
    },
    apple: {
      url: siteConfig.appleIcon,
      type: "image/png",
      sizes: "180x180",
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={siteConfig.language} className="antialiased">
      <head>
        {gaId && (
          <script dangerouslySetInnerHTML={{ __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', ${safeJsonLd(gaId)});
          ` }} />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(getOrganizationJsonLd()) }}
        />
      </head>
      <body className="font-sans">
        {children}
        {gaId && <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />}
      </body>
    </html>
  )
}
