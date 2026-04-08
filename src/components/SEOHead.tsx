import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  type?: string;
  canonicalUrl?: string;
  robots?: string;
  author?: string;
  section?: string;
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  language?: 'pt-PT' | 'en';
  structuredData?: object | object[];
  includeDefaultStructuredData?: boolean;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title = "Intelligent Automation & Dynamics 365 Consulting | Miguel Duque | POLPED",
  description = "Expert Intelligent Automation, Microsoft Power Platform, and Dynamics 365 consulting for enterprise operations. Scalable solutions for Insurance, Energy, Manufacturing. Book a free discovery call.",
  keywords = "intelligent automation consulting, business process automation consulting, microsoft power platform consultant, power automate consulting services, dynamics 365 consultant, dynamics 365 field service implementation, dynamics 365 sales consulting, rpa with power automate, enterprise automation solutions, power platform developer, copilot studio, azure integration",
  image = "https://www.polped.com/miguel-duque-consultant.jpg",
  imageAlt = 'Polped consulting website preview image',
  url = "https://www.polped.com",
  type = "website",
  canonicalUrl,
  robots = 'index,follow',
  author,
  section,
  publishedTime,
  modifiedTime,
  tags = [],
  language = 'en',
  structuredData,
  includeDefaultStructuredData = true,
}) => {
  const brandLogo = "https://www.polped.com/logo-polped.png";
  const resolvedCanonicalUrl = canonicalUrl || url;
  const ogLocale = language === 'pt-PT' ? 'pt_PT' : 'en_GB';
  const htmlLang = language === 'pt-PT' ? 'pt-PT' : 'en';

  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "POLPED - Intelligent Automation & Dynamics 365 Consulting",
    "description": description,
    "url": url,
    "logo": brandLogo,
    "image": image,
    "telephone": "+351914394752",
    "email": "info@polped.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "R. Dom Pedro V 70",
      "addressLocality": "Lisbon",
      "addressCountry": "Portugal"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "38.7169",
      "longitude": "-9.1399"
    },
    "areaServed": [
      { "@type": "Place", "name": "Europe" },
      { "@type": "Place", "name": "United Kingdom" },
      { "@type": "Place", "name": "United States" },
      { "@type": "Place", "name": "Worldwide" }
    ],
    "serviceType": [
      "Intelligent Automation Consulting",
      "Microsoft Power Platform Consulting",
      "Dynamics 365 Implementation",
      "RPA Solutions",
      "Enterprise Integration"
    ],
    "founder": {
      "@type": "Person",
      "name": "Miguel Duque",
      "jobTitle": "Automation Consultant",
      "image": image
    },
    "sameAs": [
      "https://www.linkedin.com/in/miguelduque"
    ]
  };

  const structuredDataEntries = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : includeDefaultStructuredData
      ? [defaultStructuredData]
      : [];

  return (
    <Helmet>
      <html lang={htmlLang} />
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content={robots} />
      {author && <meta name="author" content={author} />}

      <meta property="og:type" content={type} />
      <meta property="og:url" content={resolvedCanonicalUrl} />
      <meta property="og:site_name" content="Polped" />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:alt" content={imageAlt} />

      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {author && <meta property="article:author" content={author} />}
      {section && <meta property="article:section" content={section} />}
      {tags.map((tag) => (
        <meta key={tag} property="article:tag" content={tag} />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={resolvedCanonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />

      <link rel="canonical" href={resolvedCanonicalUrl} />

      <meta name="geo.region" content="PT" />
      <meta name="geo.placename" content="Lisbon" />

      {structuredDataEntries.map((entry, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEOHead;
