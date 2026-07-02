import type React from "react"
import type { Metadata } from "next"
import Script from "next/script"

import { absoluteAssetUrl, absoluteUrl, siteConfig } from "@/lib/site"
import "./globals.css"

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
const gaId = process.env.NEXT_PUBLIC_GA_ID
const shouldLoadAnalytics = process.env.NODE_ENV === "production" && Boolean(gaId)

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
  keywords: [...siteConfig.keywords],
  alternates: {
    canonical: absoluteUrl("/"),
    languages: {
      fr: absoluteUrl("/"),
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
        width: 1200,
        height: 630,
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
    icon: siteConfig.miniLogo,
    shortcut: siteConfig.miniLogo,
    apple: siteConfig.miniLogo,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang={siteConfig.language} className="antialiased">
      <body className="font-sans">
        {shouldLoadAnalytics ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        ) : null}
        {children}
      </body>
    </html>
  )
}
