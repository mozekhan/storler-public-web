import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/login', '/signup'],
    },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://storler.com'}/sitemap.xml`,
  };
}
