import type { Post } from './blog';
import { business, siteUrl } from './business';
import { counties } from './service-areas';
import { serviceHref, services, type Service } from './services';

const businessId = `${siteUrl}/#business`;

export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': businessId,
  name: business.name,
  alternateName: business.legalName,
  slogan: business.tagline,
  description: `Licensed general contractor in Missouri and Illinois. ${business.message}`,
  url: siteUrl,
  logo: `${siteUrl}/cornerstone-logo-alt.png`,
  image: `${siteUrl}/og-image.png`,
  telephone: '+1-314-916-6337',
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.zip,
    addressCountry: 'US',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
  areaServed: counties.map((c) => ({ '@type': 'AdministrativeArea', name: `${c.name}, ${c.state}` })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: siteUrl + serviceHref(s.slug) },
    })),
  },
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: business.name,
  url: siteUrl,
  publisher: { '@id': businessId },
};

export const serviceAreaJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': businessId,
  name: business.name,
  url: siteUrl,
  areaServed: counties.flatMap((c) => c.towns.map((town) => ({ '@type': 'City', name: `${town}, ${c.state}` }))),
};

export const serviceJsonLd = (service: Service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.title,
  serviceType: service.name,
  description: service.metaDescription,
  url: siteUrl + serviceHref(service.slug),
  provider: { '@id': businessId },
  areaServed: ['Missouri', 'Illinois'].map((name) => ({ '@type': 'State', name })),
});

export const postJsonLd = (post: Post) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.metaDescription || post.excerpt,
  image: siteUrl + (post.coverImage || '/og-image.png'),
  datePublished: post.publishedDate,
  dateModified: post.updatedDate ?? post.publishedDate,
  author: { '@type': 'Organization', name: post.author },
  publisher: { '@id': businessId },
  mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
});
