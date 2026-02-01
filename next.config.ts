import { NextConfig } from "next";

const config: NextConfig = {
  experimental: {
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      // Example: If you use a custom CDN for your rhino assets
      {
        protocol: 'https',
        hostname: 'cdn.rhinotech.co.tz',
        pathname: '/**',
      },
    ],
  },
}
export default config;