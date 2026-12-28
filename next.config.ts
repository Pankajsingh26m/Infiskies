import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    unoptimized: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/facebook',
        destination: 'https://www.facebook.com/InfiSkiesTech',
        permanent: true,
      },
      {
        source: '/github',
        destination: 'https://github.com/InfiSkies',
        permanent: true,
      },
      {
        source: '/instagram',
        destination: 'https://www.instagram.com/infiskiestech',
        permanent: true,
      },
      {
        source: '/linkedin',
        destination: 'https://www.linkedin.com/company/infiskiestech',
        permanent: true,
      },
      {
        source: '/x',
        destination: 'https://x.com/InfiSkiesTech',
        permanent: true,
      },
      {
        source: '/youtube',
        destination: 'https://www.youtube.com/@InfiSkiesTech',
        permanent: true,
      },
      {
        source: '/whatsapp',
        destination: 'https://whatsapp.com/channel/0029VbDYpiQ1XquSrTFd202m',
        permanent: true,
      },
      {
        source: '/googlemap',
        destination: 'https://maps.app.goo.gl/hZGUpqPu7uD6epvk9',
        permanent: true,
      },
      {
        source: '/googleplaystore',
        destination: 'https://play.google.com/store/apps/dev?id=8283183784519872105',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
