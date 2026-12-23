const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emit a fully static site to `out/` on `next build`
  // (replaces the old `next export` command, removed in Next.js 14).
  output: 'export',
  poweredByHeader: false,
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    // The default next/image optimizer needs a server; static export
    // must serve images as-is (or via a custom loader).
    unoptimized: true,
  },
};

module.exports = withBundleAnalyzer(nextConfig);
