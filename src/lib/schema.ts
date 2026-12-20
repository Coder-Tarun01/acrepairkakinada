import {
  ALL_15_SERVICES,
  FAQS,
  SITE_CONFIG,
  type FaqItem,
  type ServiceItem,
} from '@/data/siteData';
import type { BlogPostSummary } from './blog-utils';

export function buildHvacBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['HVACBusiness', 'LocalBusiness'],
    '@id': `${SITE_CONFIG.siteUrl}/#business`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    logo: `${SITE_CONFIG.siteUrl}/my%20logo.png`,
    image: `${SITE_CONFIG.siteUrl}/hero-living-room.jpg`,
    priceRange: 'Discuss Directly (Custom Quote)',
    description:
      'Certified residential and commercial AC repair, AC installation, foam-jet cleaning, vent sanitization, and HVAC maintenance all over Kakinada, Andhra Pradesh.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.hubAddress.locality,
      addressRegion: SITE_CONFIG.hubAddress.region,
      addressCountry: SITE_CONFIG.hubAddress.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    areaServed: {
      '@type': 'City',
      name: 'Kakinada, Andhra Pradesh',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: SITE_CONFIG.openingHours24h.opens,
        closes: SITE_CONFIG.openingHours24h.closes,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'AC, Heating & HVAC Services All Over Kakinada',
      itemListElement: ALL_15_SERVICES.map((srv, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: srv.label,
          url: `${SITE_CONFIG.siteUrl}/services/${srv.slug}`,
          areaServed: 'All Over Kakinada, Andhra Pradesh',
        },
      })),
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '480',
    },
  };
}

export function buildServiceSchema(service: ServiceItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.title} in Kakinada`,
    serviceType: service.title,
    description: service.longDescription,
    image: `${SITE_CONFIG.siteUrl}${service.image}`,
    url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
    provider: {
      '@type': 'HVACBusiness',
      '@id': `${SITE_CONFIG.siteUrl}/#business`,
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.phoneDisplay,
      url: SITE_CONFIG.siteUrl,
    },
    areaServed: {
      '@type': 'City',
      name: 'Kakinada, Andhra Pradesh',
    },
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'INR',
        description: 'Discuss directly on call or WhatsApp for a custom quote',
      },
    },
  };
}

export function buildFaqSchema(items: FaqItem[] = FAQS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildBlogPostingSchema(post: BlogPostSummary) {
  const url = `${SITE_CONFIG.siteUrl}/blog/${post.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Organization',
      name: post.author,
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      '@type': 'HVACBusiness',
      '@id': `${SITE_CONFIG.siteUrl}/#business`,
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.siteUrl}/my%20logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
    keywords: post.tags.join(', '),
  };
}
