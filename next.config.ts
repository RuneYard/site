import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  async rewrites() {
    return [
      {
        source: "/__/auth/:path*",
        destination: "https://runeyard-8f068.firebaseapp.com/__/auth/:path*",
      },
    ];
  },
};

export default nextConfig;
