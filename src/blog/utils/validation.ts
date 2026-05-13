import { PROGRAMMATIC_SEO_RULES } from '@/content/programmaticSeoRules';
import type { ArticleValidationReport, BlogArticle, BlogContentBlock } from '@/blog/types';
import { getArticleBodyBlocks } from '@/blog/utils/articleFields';
import { countWords } from '@/blog/utils/readingTime';

const blockToText = (block: BlogContentBlock) => {
  switch (block.type) {
    case 'intro':
    case 'section':
    case 'subsection':
    case 'conclusion':
      return block.paragraphs.join(' ');
    case 'bulletList':
    case 'numberedList':
      return `${block.title ?? ''} ${block.items.join(' ')}`.trim();
    case 'callout':
      return `${block.title} ${block.content}`;
    case 'directAnswer':
      return `${block.heading} ${block.content}`;
    case 'sourceList':
      return `${block.title} ${block.links.map((link) => `${link.label} ${link.href}`).join(' ')}`;
    case 'comparisonTable':
      return `${block.title} ${block.table.columns.join(' ')} ${block.table.rows.flat().join(' ')}`;
    case 'ctaBlock':
      return `${block.title} ${block.description} ${block.buttonLabel}`;
    case 'leadMagnet':
      return `${block.title} ${block.description} ${block.assetName} ${block.submitLabel}`;
    default:
      return '';
  }
};

const buildArticleText = (article: BlogArticle) =>
  [
    article.title,
    article.excerpt,
    article.metaDescription,
    article.faq.flatMap((faq) => [faq.question, faq.answer]).join(' '),
    getArticleBodyBlocks(article).map(blockToText).join(' '),
  ].join(' ');

export const validateArticle = (
  article: BlogArticle,
  allArticles: BlogArticle[],
): ArticleValidationReport => {
  const errors: string[] = [];
  const warnings: string[] = [];
  const wordCount = countWords(buildArticleText(article));

  if (!article.title.trim()) errors.push('Missing H1/title.');
  if (!article.metaDescription.trim()) errors.push('Missing meta description.');
  if (article.title.trim().length > 40) errors.push('Article title must stay under 40 characters.');
  if (article.seoTitle.trim().length > 60) errors.push('SEO title must stay under 60 characters.');
  if (article.metaDescription.trim().length > 155) {
    errors.push('Meta description must stay under 155 characters.');
  }
  if (!article.coverImageAlt.trim()) errors.push('Meaningful cover image alt text is required.');
  if (article.faq.length < 3) errors.push('Every article must include at least 3 FAQ questions.');
  if (!getArticleBodyBlocks(article).some((block) => block.type === 'intro')) {
    errors.push('Article needs an intro block.');
  }
  if (!getArticleBodyBlocks(article).some((block) => block.type === 'ctaBlock')) {
    errors.push('Article needs a CTA block.');
  }
  if (article.internalLinks.length === 0 && article.relatedSlugs.length === 0) {
    errors.push('Article needs internal links or related articles.');
  }
  if (article.isTechnical && article.language !== 'en') {
    errors.push('Technical articles must be written in English.');
  }

  const firstIntroParagraph =
    getArticleBodyBlocks(article).find((block) => block.type === 'intro')?.paragraphs[0] ?? '';
  const titleContainsPrimaryKeyword =
    article.title
      .toLowerCase()
      .includes(article.primaryKeyword.toLowerCase()) ||
    article.seoTitle
    .toLowerCase()
    .includes(article.primaryKeyword.toLowerCase());
  const introContainsPrimaryKeyword = firstIntroParagraph
    .toLowerCase()
    .includes(article.primaryKeyword.toLowerCase());

  if (!titleContainsPrimaryKeyword) {
    warnings.push('Primary keyword is not present in the title/H1.');
  }

  if (!introContainsPrimaryKeyword) {
    warnings.push('Primary keyword is not present in the first intro paragraph.');
  }

  if (wordCount < PROGRAMMATIC_SEO_RULES.minWordCountTarget) {
    warnings.push(`Article is below the ${PROGRAMMATIC_SEO_RULES.minWordCountTarget}-word target.`);
  }

  const duplicatedSeoTitle = allArticles.some(
    (candidate) => candidate.slug !== article.slug && candidate.seoTitle === article.seoTitle,
  );
  if (duplicatedSeoTitle) warnings.push('SEO title is duplicated in the collection.');

  const duplicatedMeta = allArticles.some(
    (candidate) =>
      candidate.slug !== article.slug && candidate.metaDescription === article.metaDescription,
  );
  if (duplicatedMeta) warnings.push('Meta description is duplicated in the collection.');

  return { errors, warnings, wordCount };
};

export const validateArticleCollection = (articles: BlogArticle[]) =>
  articles.map((article) => ({
    slug: article.slug,
    report: validateArticle(article, articles),
  }));
