import {
  FAQS,
  SERVICES,
  SITE_CONFIG,
  type FaqItem,
  type ServiceItem,
} from '@/data/siteData';
import type { BlogPostSummary } from './blog-utils';

/**
 * Accurate structured data for Inti Tarun Services:
 * A local technician referral and coordination service without a physical shop
 * or in-house employees. No unverified ratings, review counts, or fake geo pins.
 */
export function buildBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.businessName,
    alternateName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    logo: `${SITE_CONFIG.siteUrl}/my%20logo.png`,
    description: SITE_CONFIG.businessModelSummary,
    areaServed: {
      '@type': 'City',
      name: 'Kakinada',
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'Andhra Pradesh',
      },
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.phoneDisplay,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['en', 'te'],
        hoursAvailable: {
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
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'AC, Heating & HVAC Technician Referral Services in Kakinada',
      itemListElement: SERVICES.map((srv, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: srv.title,
          url: `${SITE_CONFIG.siteUrl}/services/${srv.slug}`,
          areaServed: 'Kakinada, Andhra Pradesh',
        },
      })),
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.siteUrl}/#website`,
    url: SITE_CONFIG.siteUrl,
    name: `${SITE_CONFIG.businessName} — ${SITE_CONFIG.brandName}`,
    publisher: {
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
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
    broker: {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.businessName,
      telephone: SITE_CONFIG.phoneDisplay,
      url: SITE_CONFIG.siteUrl,
    },
    areaServed: {
      '@type': 'City',
      name: 'Kakinada',
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: 'Andhra Pradesh',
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
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.businessName,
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
