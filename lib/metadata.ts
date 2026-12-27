import type { Metadata } from 'next';
import { business } from './business';

type PageMeta = {
  /** Full title without the company name, which is added here once. */
  title: string;
  description: string;
  path: string;
  image?: string;
  article?: { publishedTime: string; modifiedTime?: string; authors: string[] };
};

export function pageMetadata({ title, description, path, image = '/og-image.png', article }: PageMeta): Metadata {
  const fullTitle = `${title} | ${business.name}`;
  const images = [image === '/og-image.png' ? { url: image, width: 1200, height: 630, alt: business.legalName } : { url: image }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: business.name,
      locale: 'en_US',
      images,
      ...(article ? { type: 'article' as const, ...article } : { type: 'website' as const }),
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
  };
}
