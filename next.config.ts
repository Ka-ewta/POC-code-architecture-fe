import withBundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pictureapi.pea.co.th",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**",
        pathname: "/**",
      },
    ],
  },
  // Mounted as a subpath of vms-plus-main behind the same domain/ingress so it
  // feels like a single app (shared origin => shared localStorage/cookies for SSO).
  basePath: "/maintain-d",
  assetPrefix: "/maintain-d/",

  // Only /maintain-d needs an ingress rule pointing at this service. API
  // calls made by the browser to /maintain-d/api/* (see NEXT_PUBLIC_API_URL)
  // are proxied here, server-side, straight to the internal
  // vms-plus-maintain-d-be service - no separate ingress path/CORS setup
  // needed for the backend.
  async rewrites() {
    const maintainDBeUrl = process.env.MAINTAIN_D_BE_INTERNAL_URL;
    if (!maintainDBeUrl) return [];
    return [
      {
        source: "/api/:path*",
        destination: `${maintainDBeUrl}/api/:path*`,
      },
    ];
  },
};

export default withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})(nextConfig);
