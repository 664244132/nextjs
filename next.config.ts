import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fastly.picsum.photos",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images-ext-1.discordapp.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.dmc.tv",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
