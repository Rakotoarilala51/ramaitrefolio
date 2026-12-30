import type { NextConfig } from "next";
import { apiUrl } from "./lib/api";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.microlink.io",
      },
    ],
  },
  /** Files sent from the backoffice are stored by the API. */
  async rewrites() {
    if (!apiUrl) return [];
    return [
      {
        source: "/uploads/:path*",
        destination: `${apiUrl}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
