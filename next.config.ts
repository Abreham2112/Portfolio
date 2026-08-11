import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Ignore TypeScript errors during build to bypass WASM compiler toolchain issues on Windows
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
