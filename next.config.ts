import type { NextConfig } from "next";

/**
 * Avatars, icons and background photos are served by the Go API, whose host is
 * configured per environment. Rather than maintain an allowlist that breaks on
 * every deploy target, those images are rendered `unoptimized`; this pattern
 * only covers the local API so `next dev` can still optimise them.
 */
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "4000",
      },
    ],
  },
};

export default nextConfig;
