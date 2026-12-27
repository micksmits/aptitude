import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // For the container. See scripts/deploy.sh.
  output: process.env.BUILD_FOR_CONTAINER ? "standalone" : undefined,
  experimental: {
    // Otherwise, pages in development wait for the hot reload connection before
    // they start. If that hangs, nothing on the page works.
    reactDebugChannel: false,
  },
}

export default nextConfig
