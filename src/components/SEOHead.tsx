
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
  title = "Miguel Duque - Microsoft Dynamics 365 CRM & ERP Implementation | Business Central Consultant | Lisbon",
  description = "Expert Microsoft Dynamics 365 CRM and Business Central ERP implementation by Miguel Duque. Specialized consulting for mid-sized and enterprise companies in Lisbon, Portugal. Transform your sales, customer service, and financial operations.",
  keywords = "Miguel Duque consultant, Microsoft Dynamics 365 CRM implementation Lisbon, Business Central ERP consultant Portugal, Dynamics 365 Sales implementation, Customer Service automation, Finance operations Dynamics, CRM consultant Lisbon Portugal, ERP implementation services",
  image = "https://www.polped.com/miguel-duque-consultant.jpg",
  url = "https://www.polped.com",
  type = "website",
  structuredData
}) => {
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
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;
