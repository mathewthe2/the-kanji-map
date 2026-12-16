import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export uses one directory per kanji so the add-on can load
  // /<kanji>/index.html from its installed package.
  trailingSlash: true,
  ...(process.env.NODE_ENV === "production" && { output: "export" }),
};

export default nextConfig;
