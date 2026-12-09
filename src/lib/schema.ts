import {
  ALL_15_SERVICES,
  FAQS,
  LOCALITIES,
  SITE_CONFIG,
  type FaqItem,
  type LocalityItem,
  type ServiceItem,
} from '@/data/siteData';

export function buildHvacBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['HVACBusiness', 'LocalBusiness'],
    '@id': `${SITE_CONFIG.siteUrl}/#business`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    telephone: SITE_CONFIG.phoneDisplay,
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.siteUrl}/hero-living-room.jpg`,
    priceRange: 'Discuss Directly (Custom Quote)',
    description:
      'Certified residential and commercial AC repair, AC installation, foam-jet cleaning, vent sanitization, and HVAC maintenance across Kakinada, Andhra Pradesh.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.hubAddress.streetAddress,
      addressLocality: SITE_CONFIG.hubAddress.locality,
      addressRegion: SITE_CONFIG.hubAddress.region,
      postalCode: SITE_CONFIG.hubAddress.postalCode,
      addressCountry: SITE_CONFIG.hubAddress.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Kakinada',
      },
      ...LOCALITIES.map((area) => ({
        '@type': 'Place',
        name: `${area.name}, Kakinada, Andhra Pradesh`,
      })),
    ],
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
      name: 'AC, Heating & HVAC Services in Kakinada',
      itemListElement: ALL_15_SERVICES.map((srv, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: srv.label,
          url: `${SITE_CONFIG.siteUrl}/services/${srv.slug}`,
          areaServed: 'Kakinada, Andhra Pradesh',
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

export function buildLocalityServiceSchema(locality: LocalityItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `AC Repair & HVAC Services in ${locality.name}, Kakinada`,
    serviceType: 'AC Repair, Installation & Maintenance',
    description: locality.intro,
    url: `${SITE_CONFIG.siteUrl}/areas/${locality.slug}`,
    provider: {
      '@type': 'HVACBusiness',
      '@id': `${SITE_CONFIG.siteUrl}/#business`,
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.phoneDisplay,
    },
    areaServed: {
      '@type': 'Place',
      name: `${locality.name}, Kakinada, Andhra Pradesh ${locality.pincode}`,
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
