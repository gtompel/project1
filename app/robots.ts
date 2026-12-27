import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || '';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/private/', '/_studio-x7', '/studio-x7'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
