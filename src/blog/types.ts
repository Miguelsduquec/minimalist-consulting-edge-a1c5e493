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
    };

export type BlogArticle = {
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
  searchIntent: 'informational' | 'commercial';
  audience: string;
  language: 'pt-PT' | 'en';
  isTechnical?: boolean;
  status?: BlogArticleStatus;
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
  ctaVariant: 'discovery-call' | 'services';
  tableOfContentsEnabled: boolean;
  featured: boolean;
  internalLinks: BlogLink[];
  body: BlogContentBlock[];
};

export type EditorialCalendarItem = {
  slug: string;
  title: string;
  language: BlogArticle['language'];
  isTechnical: boolean;
  status: BlogArticleStatus;
  category: string;
  categorySlug: string;
  scheduledFor: string;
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
