import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Ignore ESLint during production builds to avoid build failures caused by
    // environment-specific linting issues. ESLint should still run locally.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
