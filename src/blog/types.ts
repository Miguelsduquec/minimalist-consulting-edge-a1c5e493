export type BlogAuthorType = 'Person' | 'Organization';
export type BlogArticleStatus = 'draft' | 'scheduled' | 'published';

export type BlogFaqItem = {
  question: string;
  answer: string;
};

export type BlogLink = {
  label: string;
  href: string;
};

export type BlogLeadMagnetFormData = {
  name: string;
  email: string;
  company?: string;
};

export type SeoGeoCalendarEntry = {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  publishDate: string;
  publishTime: string;
  funnel: string;
  persona: string;
  vertical: string;
  topicCluster: string;
  searchIntent: string;
  geoAnswerTarget: string;
  problemAngle: string;
  cta: string;
  leadMagnet: string;
  offerFit: string;
  internalLink: string;
  schemaType: string[];
  faqQuestions: string[];
  contentBrief: string;
  sourceUrls: string[];
  status: string;
  priority: string;
};

export type BlogComparisonTable = {
  columns: string[];
  rows: string[][];
};

export type BlogContentBlock =
  | {
      type: 'intro';
      paragraphs: string[];
    }
  | {
      type: 'directAnswer';
      heading: string;
      content: string;
    }
  | {
      type: 'section';
      anchor: string;
      heading: string;
      paragraphs: string[];
    }
  | {
      type: 'subsection';
      anchor: string;
      heading: string;
      paragraphs: string[];
    }
  | {
      type: 'bulletList';
      title?: string;
      items: string[];
    }
  | {
      type: 'numberedList';
      title?: string;
      items: string[];
    }
  | {
      type: 'callout';
      tone: 'info' | 'note';
      title: string;
      content: string;
    }
  | {
      type: 'sourceList';
      title: string;
      links: BlogLink[];
    }
  | {
      type: 'comparisonTable';
      title: string;
      table: BlogComparisonTable;
    }
  | {
      type: 'conclusion';
      anchor: string;
      heading: string;
      paragraphs: string[];
    }
  | {
      type: 'ctaBlock';
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
    }
  | {
      type: 'leadMagnet';
      title: string;
      description: string;
      assetName: string;
      submitLabel: string;
    };

export type BlogArticle = {
  id?: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  tags: string[];
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  audience: string;
  language: 'pt-PT' | 'en';
  isTechnical?: boolean;
  status?: BlogArticleStatus;
  publishDate?: string;
  publishTime?: string;
  publishDateTime?: string;
  publishedAt: string;
  scheduledFor?: string;
  updatedAt?: string;
  authorName: string;
  authorType: BlogAuthorType;
  coverImage: string;
  coverImageAlt: string;
  ogImage: string;
  canonicalUrl: string;
  faq: BlogFaqItem[];
  relatedSlugs: string[];
  ctaVariant: 'discovery-call' | 'services' | 'audit';
  tableOfContentsEnabled: boolean;
  featured: boolean;
  internalLinks: BlogLink[];
  body?: BlogContentBlock[];
  bodyBlocks?: BlogContentBlock[];
  funnel?: string;
  persona?: string;
  vertical?: string;
  topicCluster?: string;
  geoAnswerTarget?: string;
  leadMagnet?: string;
  cta?: string;
  offerFit?: string;
  sourceUrls?: string[];
  schemaType?: string[];
  problemAngle?: string;
};

export type EditorialCalendarItem = {
  id?: string;
  slug: string;
  title: string;
  language: BlogArticle['language'];
  isTechnical: boolean;
  status: BlogArticleStatus;
  category: string;
  categorySlug: string;
  scheduledFor: string;
  publishTime?: string;
  funnel?: string;
  persona?: string;
  vertical?: string;
};

export type PublishingCadenceReport = {
  errors: string[];
  warnings: string[];
  upcomingDates: string[];
};

export type BlogCategory = {
  slug: string;
  name: string;
  description: string;
};

export type TocItem = {
  id: string;
  label: string;
  level: 2 | 3;
};

export type ArticleValidationReport = {
  errors: string[];
  warnings: string[];
  wordCount: number;
};
