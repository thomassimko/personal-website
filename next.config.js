/** @type {import('next').NextConfig} */
const nextConfig = {
  // Emit a fully static site to `out/` on `next build`
  // (replaces the old `next export` command, removed in Next.js 14).
  // Cloudflare Pages serves `out/`; no server runtime is involved.
  output: 'export',
  poweredByHeader: false,
  trailingSlash: true,
  reactStrictMode: true,
};

module.exports = nextConfig;
