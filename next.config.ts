import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // OG images and icons read these fonts with fs at runtime when not prerendered.
  outputFileTracingIncludes: { "/**": ["./assets/fonts/**"] },
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "mdx"],
  // Demo files are never replaced in place (bump -vN instead), so cache them for a year.
  async headers() {
    return [
      {
        source: "/demos/:file(.+\\.(?:mp4|jpg))",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
