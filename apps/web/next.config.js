/** @type {import('next').NextConfig} */
module.exports = {
  transpilePackages: ["@mcki/brand", "@mcki/content", "@mcki/ui"],
  reactStrictMode: true,
  output: "standalone",
  compress: true,
  productionBrowserSourceMaps: false,
  experimental: {
    // Tree-shake icon libraries and the shared UI package so homepage bundles
    // stop pulling in every component path (/partners, /kya, etc.).
    optimizePackageImports: ["lucide-react", "@mcki/ui"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
};
