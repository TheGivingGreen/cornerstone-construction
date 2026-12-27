import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/blog';
import { siteUrl } from '@/lib/business';
import { serviceHref, services } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/contact', '/service-areas', '/blog', '/privacy', '/sms-terms', ...services.map((s) => serviceHref(s.slug))];
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path || '/'}` })),
    ...getPosts()
      .filter((p) => p.status === 'published')
      .map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.updatedDate ?? p.publishedDate })),
  ];
}
