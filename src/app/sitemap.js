

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap() {
  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
    },
  ];
}