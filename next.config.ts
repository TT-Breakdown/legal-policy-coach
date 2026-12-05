import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/legal-policy-coach",
  devIndicators: false,
  images: { unoptimized: true },
};

export default nextConfig;
