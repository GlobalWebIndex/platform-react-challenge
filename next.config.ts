import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["masonic"],
  images: {
    remotePatterns: [new URL("https://cdn2.thecatapi.com/**")],
  },
};

export default nextConfig;
