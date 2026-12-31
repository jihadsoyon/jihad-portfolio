// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   /* config options here */
//   cacheComponents: true,
//   partialPrefetching: true,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
//   images: {
//     formats: ["image/avif", "image/webp"],
//     imageSizes: [16, 32, 64, 128, 256, 384],
//     deviceSizes: [640, 750, 828, 1080, 1200],
//   },
// };

// export default nextConfig;




/** @type {import('next').NextConfig} */
const nextConfig = {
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
  async redirects() {
    return [
      { source: "/about", destination: "/?open=about", permanent: false },
      { source: "/skills", destination: "/?open=skills", permanent: false },
      { source: "/projects", destination: "/?open=projects", permanent: false },
      { source: "/contact", destination: "/?open=contact", permanent: false },
      { source: "/services", destination: "/?open=services", permanent: false },
      { source: "/terminal", destination: "/?open=terminal", permanent: false },
    ];
  },
};

export default nextConfig;