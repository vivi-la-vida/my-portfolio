import type { NextConfig } from "next";

const pagesBasePath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  ...(pagesBasePath === undefined
    ? {
        async redirects() {
          return [
            { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
          ];
        },
        experimental: { agentFeedback: true },
        cacheComponents: true,
        partialPrefetching: true,
        turbopack: {
          rules: {
            "*.css": {
              condition: { not: { path: /\.module\.css$/ } },
              loaders: ["@tailwindcss/turbopack"],
              as: "*.css",
            },
          },
        },
      }
    : {
        output: "export",
        basePath: pagesBasePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }),
};

export default nextConfig;
