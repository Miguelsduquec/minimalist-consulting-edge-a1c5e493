import React from 'react';
import { Helmet } from 'react-helmet-async';
import { absoluteUrl, useLang } from '@/i18n';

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
  /**
   * Page path without language prefix (e.g. "/crm"). When set, the page is treated as
   * available in English and Portuguese: canonical, og:url, language and hreflang
   * alternates are derived from the current route.
   */
  path?: string;
}

const DEFAULTS = {
  en: {
    title: 'POLPED | Microsoft Dynamics 365 & Intelligent Automation Consulting',
    description:
      'Microsoft Dynamics 365 and Intelligent Automation consulting for B2B operations. Polped designs scalable solutions across Power Platform, Power Automate, Azure integrations and process automation.',
    keywords:
      'polped, microsoft dynamics 365 consulting, intelligent automation consulting, power platform consultant, power automate consulting, azure integrations, process automation consulting, dynamics 365 field service, dynamics 365 sales, enterprise automation solutions',
  },
  pt: {
    title: 'POLPED | Consultoria Microsoft Dynamics 365 e Copilot Studio',
    description:
      'Consultoria em Microsoft Dynamics 365, Copilot Studio e automação para empresas. A Polped implementa, desenvolve e dá suporte a soluções Dynamics 365, Power Platform e Power Automate.',
    keywords:
      'polped, consultoria microsoft dynamics 365, consultor dynamics 365 portugal, copilot studio, consultoria power platform, power automate, automação de processos, dynamics 365 sales, dynamics 365 field service, parceiro microsoft lisboa',
  },
};

const SEOHead: React.FC<SEOHeadProps> = ({
  title: titleProp,
  description: descriptionProp,
  keywords: keywordsProp,
  image = "https://www.polped.com/logo-polped.png",
  imageAlt = 'Polped logo',
  url: urlProp,
  type = "website",
  canonicalUrl,
  robots = 'index,follow,max-image-preview:large',
  author,
  section,
  publishedTime,
  modifiedTime,
  tags = [],
  language: languageProp,
  structuredData,
  includeDefaultStructuredData = true,
  path,
}) => {
  const routeLang = useLang();
  const isLocalized = path !== undefined;
  const lang = isLocalized ? routeLang : languageProp === 'pt-PT' ? 'pt' : 'en';
  const language = isLocalized ? (lang === 'pt' ? 'pt-PT' : 'en') : languageProp ?? 'en';
  const defaults = DEFAULTS[lang];
  const title = titleProp ?? defaults.title;
  const description = descriptionProp ?? defaults.description;
  const keywords = keywordsProp ?? defaults.keywords;
  const url = isLocalized ? absoluteUrl(path, lang) : urlProp ?? 'https://www.polped.com';
  const alternates = isLocalized
    ? [
        { hrefLang: 'en', href: absoluteUrl(path, 'en') },
        { hrefLang: 'pt-PT', href: absoluteUrl(path, 'pt') },
        { hrefLang: 'x-default', href: absoluteUrl(path, 'en') },
      ]
    : [];
  const brandLogo = "https://www.polped.com/favicon-polped.png";
  const resolvedCanonicalUrl = isLocalized ? url : canonicalUrl || url;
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
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": "https://www.polped.com/#primary-navigation",
      "name": "Primary site navigation",
      "itemListElement": [
        {
          "@type": "SiteNavigationElement",
          "position": 1,
          "name": "Services",
          "url": "https://www.polped.com/services"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 2,
          "name": "Dynamics CRM Solutions",
          "url": "https://www.polped.com/crm"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 3,
          "name": "System Migrations",
          "url": "https://www.polped.com/migration"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 4,
          "name": "Custom Power Apps",
          "url": "https://www.polped.com/powerapps"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 5,
          "name": "Dynamics Support",
          "url": "https://www.polped.com/support"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 6,
          "name": "Get a Turnkey Quote",
          "url": "https://www.polped.com/contact-d365"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 7,
          "name": "Dedicated Consultant",
          "url": "https://www.polped.com/about-d365"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 8,
          "name": "D365 & Power Platform",
          "url": "https://www.polped.com/integration-d365"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 9,
          "name": "Turnkey IT Projects",
          "url": "https://www.polped.com/turnkey-pp"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 10,
          "name": "Workflow Automation",
          "url": "https://www.polped.com/automate"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 11,
          "name": "Copilot Studio",
          "url": "https://www.polped.com/#copilotstudio"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 12,
          "name": "Blog",
          "url": "https://www.polped.com/blog"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 13,
          "name": "Contact",
          "url": "https://www.polped.com/#contact"
        }
      ]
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
      {alternates.map((alternate) => (
        <link key={alternate.hrefLang} rel="alternate" hrefLang={alternate.hrefLang} href={alternate.href} />
      ))}
      {isLocalized ? (
        <meta property="og:locale:alternate" content={lang === 'pt' ? 'en_GB' : 'pt_PT'} />
      ) : null}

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
