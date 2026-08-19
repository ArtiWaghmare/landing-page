/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  compiler: {
    // Strip console output from the production bundle.
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
