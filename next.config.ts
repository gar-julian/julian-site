import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // /notes (Quartz) needs trailing slashes kept; src/proxy.ts handles the rest.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
