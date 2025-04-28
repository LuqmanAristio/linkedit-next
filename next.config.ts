import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tailwindcss.com',
        // Optional: You can also specify port and pathname if needed
      },
    ],
  },
};

export default nextConfig;
