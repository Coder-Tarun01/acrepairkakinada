import type { MetadataRoute } from 'next';
import { SERVICES, SITE_CONFIG } from '@/data/siteData';
import { getAllLocalPosts } from '@/lib/blog';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  const blogRoutes: MetadataRoute.Sitemap = getAllLocalPosts().map((post) => {
    const parsedDate = new Date(post.date);
    return {
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: Number.isNaN(parsedDate.getTime()) ? now : parsedDate,
      changeFrequency: 'monthly',
      priority: 0.75,
    };
  });

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.reduce<MetadataRoute.Sitemap>(
    (acc, service) => {
      const cleanSlug =
        typeof service?.slug === 'string'
          ? service.slug.trim().replace(/^\/+|\/+$/g, '')
          : '';

      if (!cleanSlug) {
        return acc;
      }

      acc.push({
        url: `${BASE_URL}/services/${cleanSlug}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.85,
      });

      return acc;
    },
    []
  );

  const seenUrls = new Set<string>();

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes].filter((entry) => {
    if (
      typeof entry.url !== 'string' ||
      entry.url.trim().length === 0 ||
      !entry.url.startsWith('https://acrepairinkakinada.taruninti.in')
    ) {
      return false;
    }

    if (seenUrls.has(entry.url)) {
      return false;
    }

    seenUrls.add(entry.url);
    return true;
  });
}
