import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      // Keep rendering and preview resources crawlable so bots can read noindex.
      ...["/_next/static/:path*", "/fonts/:path*", "/api/og", "/opengraph-image(.*)"].map(
        (source) => ({
          source,
          headers: [{ key: "X-Robots-Tag", value: "noindex" }],
        }),
      ),
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: '</llms.txt>; rel="describedby"',
          },
        ],
      },
      {
        source: "/en",
        headers: [
          {
            key: "Link",
            value: '</llms.txt>; rel="describedby"',
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  }
};

export default nextConfig;
