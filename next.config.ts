import type { NextConfig } from "next";
import {
  API_SECURITY_HEADERS,
  COMMON_SECURITY_HEADERS,
} from "./src/lib/server/security-headers";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/systems",
        destination: "/projects",
        permanent: false,
      },
      {
        source: "/:locale(en|ms)/systems",
        destination: "/:locale/projects",
        permanent: false,
      },
      {
        source: "/projects",
        destination: "/en/projects",
        permanent: false,
      },
      {
        source: "/security",
        destination: "/en/security",
        permanent: false,
      },
      {
        source: "/contact",
        destination: "/en/contact",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [...COMMON_SECURITY_HEADERS],
      },
      {
        source: "/api/(.*)",
        headers: [...API_SECURITY_HEADERS],
      },
    ];
  },
};

export default nextConfig;
