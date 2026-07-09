import type { MetadataRoute } from "next"

import { siteConfig } from "@/lib/site"

export const dynamic = "force-static"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Pladet",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#8dc63f",
    icons: [
      {
        src: siteConfig.googleIcon,
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: siteConfig.favicon96,
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: siteConfig.appleIcon,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  }
}
