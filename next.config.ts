import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/Chatbot",
        destination: "/chatbot",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
