import type { NextConfig } from "next";
import { profile } from "./content/portfolio";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  async redirects() {
    return [
      { source: "/resume", destination: profile.resumeHref, permanent: true },
      { source: "/cv", destination: profile.resumeHref, permanent: true },
      { source: "/projects/quikcv", destination: "/projects/quik-cv", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
