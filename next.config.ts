import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const repository = "portfolio-l1-barbershop";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isGithubActions ? `/${repository}` : "",
  assetPrefix: isGithubActions ? `/${repository}/` : undefined,
};

export default nextConfig;
