import type { NextConfig } from "next";

const repo = "AGENCE";

const nextConfig: NextConfig = {
  output: "export",
  basePath: `/${repo}`,
  assetPrefix: `/${repo}/`,
  images: { unoptimized: true },
  trailingSlash: true,
  experimental: { agentUpgrade: "security" },
};

export default nextConfig;
