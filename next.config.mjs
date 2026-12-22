/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    imageSizes: [16, 32, 64, 128, 256, 384],
    deviceSizes: [640, 750, 828, 1080, 1200],
  },
};

export default nextConfig;
