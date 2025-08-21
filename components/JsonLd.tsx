'use client';

import Script from 'next/script';

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Avelix Digital Studio",
  "url": "https://avelix.aeria.my.id",
  "logo": "https://avelix.aeria.my.id/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+6285213097595",
    "contactType": "customer service",
    "areaServed": "ID",
    "email": "hello@avelix.com"
  },
  "sameAs": [
    "https://instagram.com/avelix.digital",
    "https://linkedin.com/company/avelix-digital"
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://avelix.aeria.my.id",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://avelix.aeria.my.id/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Avelix",
  "image": "https://avelix.aeria.my.id/logo.png",
  "url": "https://avelix.aeria.my.id",
  "telephone": "+6285213097595",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Cintanagara - Jatinagara", // Ganti dengan alamat yang valid
    "addressLocality": "Ciamis",
    "addressRegion": "Jawa Barat",
    "postalCode": "46273",
    "addressCountry": "ID"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "20:00"
    }
  ],
  "sameAs": [
    "https://instagram.com/avelix.digital"
  ]
};

export function JsonLd() {
  const schemas = [
    organizationSchema,
    websiteSchema,
    localBusinessSchema
  ];

  return (
    <Script
      id="json-ld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}