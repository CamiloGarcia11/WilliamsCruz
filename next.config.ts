import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/Chatbot",
        destination: "/chatbot",
      },
    ];
  },
};

export default nextConfig;
