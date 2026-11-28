import type { NextConfig } from "next";

/**
 * Static export so the site can be hosted on GitHub Pages.
 * NEXT_PUBLIC_BASE_PATH is set by the deploy workflow to "/<repo-name>".
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
