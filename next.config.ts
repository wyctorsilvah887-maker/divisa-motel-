import type { NextConfig } from "next";

// GitHub Pages serves the site from /<repo>/, so the static export needs a basePath.
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/divisa-motel-" : "";

const nextConfig: NextConfig = {
  cacheComponents: !isPages,
  partialPrefetching: !isPages,
  ...(isPages && { output: "export", basePath, assetPrefix: basePath }),
  images: { unoptimized: isPages },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
