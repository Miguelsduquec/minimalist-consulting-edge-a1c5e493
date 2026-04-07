import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: object;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title = "Intelligent Automation & Dynamics 365 Consulting | Miguel Duque | POLPED",
  description = "Expert Intelligent Automation, Microsoft Power Platform, and Dynamics 365 consulting for enterprise operations. Scalable solutions for Insurance, Energy, Manufacturing. Book a free discovery call.",
  keywords = "intelligent automation consulting, business process automation consulting, microsoft power platform consultant, power automate consulting services, dynamics 365 consultant, dynamics 365 field service implementation, dynamics 365 sales consulting, rpa with power automate, enterprise automation solutions, power platform developer, copilot studio, azure integration",
  image = "https://www.polped.com/miguel-duque-consultant.jpg",
  url = "https://www.polped.com",
  type = "website",
  structuredData
}) => {
  const brandLogo = "https://www.polped.com/logo-polped.png";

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

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />

      {/* Geographic targeting */}
      <meta name="geo.region" content="PT" />
      <meta name="geo.placename" content="Lisbon" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData || defaultStructuredData)}
      </script>
    </Helmet>
  );
};

export default SEOHead;
