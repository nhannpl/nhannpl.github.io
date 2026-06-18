import type { NextConfig } from "next";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isProjectPagesBuild =
  process.env.GITHUB_ACTIONS === "true" &&
  repoName.length > 0 &&
  !repoName.endsWith(".github.io");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  ...(isProjectPagesBuild ? { basePath: `/${repoName}` } : {}),
};

export default nextConfig;
