import type { NextConfig } from "next";

// GitHub Pages serves plain files from a subfolder. Everywhere else this is a normal Next.js app.
const pages: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

const config: NextConfig = {
  devIndicators: false,
  experimental: { globalNotFound: true },
  ...(process.env.PAGES_EXPORT ? pages : {}),
};
export default config;
