import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=60",
          },
          {
            key: "CDN-Cache-Control",
            value: "max-age=60",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
