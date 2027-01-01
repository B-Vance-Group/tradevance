import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '/',
    '/about/',
    '/divisions/',
    '/catalog/',
    '/charcoal/',
    '/process/',
    '/tools/',
    '/guides/',
    '/track/',
    '/contact/',
    '/contact-us/',
  ];
  const now = new Date();
  return routes.map((route, idx) => ({
    url: `${SITE_CONFIG.domain}${route}`,
    lastModified: now,
    changeFrequency: idx === 0 || route === '/catalog/' ? 'weekly' : 'monthly',
    priority:
      idx === 0
        ? 1.0
        : route === '/catalog/' || route === '/contact/' || route === '/tools/'
        ? 0.9
        : 0.8,
  }));
}
