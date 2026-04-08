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
  title = "POLPED | Microsoft Dynamics 365 & Intelligent Automation Consulting",
  description = "Microsoft Dynamics 365 and Intelligent Automation consulting for B2B operations. Polped designs scalable solutions across Power Platform, Power Automate, Azure integrations and process automation.",
  keywords = "polped, microsoft dynamics 365 consulting, intelligent automation consulting, power platform consultant, power automate consulting, azure integrations, process automation consulting, dynamics 365 field service, dynamics 365 sales, enterprise automation solutions",
  image = "https://www.polped.com/logo-polped.png",
  imageAlt = 'Polped logo',
  url = "https://www.polped.com",
  type = "website",
  canonicalUrl,
  robots = 'index,follow,max-image-preview:large',
  author,
  section,
  publishedTime,
  modifiedTime,
  tags = [],
  language = 'en',
  structuredData,
  includeDefaultStructuredData = true,
}) => {
  const brandLogo = "https://www.polped.com/favicon-polped.png";
  const resolvedCanonicalUrl = canonicalUrl || url;
  const ogLocale = language === 'pt-PT' ? 'pt_PT' : 'en_GB';
  const htmlLang = language === 'pt-PT' ? 'pt-PT' : 'en';

  const defaultStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://www.polped.com/#organization",
      "name": "POLPED",
      "alternateName": "Polped",
      "description": description,
      "url": "https://www.polped.com",
      "logo": {
        "@type": "ImageObject",
        "url": brandLogo,
        "width": 216,
        "height": 216
      },
      "image": image,
      "telephone": "+351914394752",
      "email": "info@polped.com",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+351914394752",
          "email": "info@polped.com",
          "contactType": "sales",
          "availableLanguage": ["English", "Portuguese"]
        }
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "R. Dom Pedro V 70",
        "addressLocality": "Lisbon",
        "addressCountry": "Portugal"
      },
      "areaServed": [
        { "@type": "Place", "name": "Europe" },
        { "@type": "Place", "name": "United Kingdom" },
        { "@type": "Place", "name": "United States" },
        { "@type": "Place", "name": "Worldwide" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://www.polped.com/#website",
      "url": "https://www.polped.com",
      "name": "POLPED",
      "publisher": {
        "@id": "https://www.polped.com/#organization"
      }
    }
  ];

  const structuredDataEntries = structuredData
    ? Array.isArray(structuredData)
      ? structuredData
      : [structuredData]
    : includeDefaultStructuredData
      ? defaultStructuredData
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
