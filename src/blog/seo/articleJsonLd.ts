import type { BlogArticle } from '@/blog/types';
import { getArticleBodyBlocks, getArticlePublishDateTime } from '@/blog/utils/articleFields';
import { toIsoDateTime } from '@/blog/utils/dates';
import { countWords } from '@/blog/utils/readingTime';

const buildArticleText = (article: BlogArticle) =>
  [
    article.title,
    article.excerpt,
    article.metaDescription,
    getArticleBodyBlocks(article)
      .map((block) => {
        if ('paragraphs' in block) return block.paragraphs.join(' ');
        if ('items' in block) return block.items.join(' ');
        if (block.type === 'callout') return `${block.title} ${block.content}`;
        if (block.type === 'directAnswer') return `${block.heading} ${block.content}`;
        if (block.type === 'sourceList') {
          return `${block.title} ${block.links.map((link) => `${link.label} ${link.href}`).join(' ')}`;
        }
        if (block.type === 'comparisonTable') {
          return `${block.title} ${block.table.columns.join(' ')} ${block.table.rows.flat().join(' ')}`;
        }
        if (block.type === 'ctaBlock') return `${block.title} ${block.description}`;
        if (block.type === 'leadMagnet') {
          return `${block.title} ${block.description} ${block.assetName} ${block.submitLabel}`;
        }
        return '';
      })
      .join(' '),
    article.faq.flatMap((item) => [item.question, item.answer]).join(' '),
  ].join(' ');

export const buildArticleJsonLd = (article: BlogArticle) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.title,
  alternativeHeadline: article.seoTitle,
  description: article.metaDescription,
  image: [
    {
      '@type': 'ImageObject',
      url: article.ogImage,
      width: 1600,
      height: 900,
    },
  ],
  inLanguage: article.language,
  keywords: [article.primaryKeyword, ...article.secondaryKeywords, ...article.tags].join(', '),
  articleSection: article.category,
  about: article.tags.map((tag) => ({
    '@type': 'Thing',
    name: tag,
  })),
  isAccessibleForFree: true,
  author:
    article.authorType === 'Person'
      ? {
          '@type': 'Person',
          name: article.authorName,
          url: 'https://www.linkedin.com/in/miguelduque',
        }
      : {
          '@type': 'Organization',
          name: article.authorName,
        },
  publisher: {
    '@type': 'Organization',
    name: 'Polped',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.polped.com/logo-polped.png',
    },
  },
  datePublished: toIsoDateTime(getArticlePublishDateTime(article)),
  dateModified: toIsoDateTime(article.updatedAt ?? getArticlePublishDateTime(article)),
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': article.canonicalUrl,
  },
  url: article.canonicalUrl,
  wordCount: countWords(buildArticleText(article)),
  citation: article.sourceUrls,
});
