/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      {
        source: "/:path(.*)",
        has: [{ type: "host", value: "www\\.pladet-emballages\\.com" }],
        destination: "https://pladet-emballages.com/:path",
        permanent: true,
      },
      { source: "/produits/", destination: "/#produits", permanent: true },
      { source: "/en/products/", destination: "/en/#products", permanent: true },
    ]
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
