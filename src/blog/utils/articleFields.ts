import type { BlogArticle, BlogContentBlock } from '@/blog/types';

const withLocalOffset = (date: Date) => {
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const absoluteOffset = Math.abs(offsetMinutes);
  const hours = `${Math.floor(absoluteOffset / 60)}`.padStart(2, '0');
  const minutes = `${absoluteOffset % 60}`.padStart(2, '0');

  return `${sign}${hours}:${minutes}`;
};

export const buildIsoDateTimeFromParts = (date: string, time = '09:00') => {
  const [year, month, day] = date.split('-').map(Number);
  const [hours, minutes] = time.split(':').map(Number);
  const localDate = new Date(year, month - 1, day, hours, minutes, 0);

  return `${date}T${time}:00${withLocalOffset(localDate)}`;
};

export const extractDatePart = (value?: string) => {
  if (!value) return '';
  return value.includes('T') ? value.slice(0, 10) : value.slice(0, 10);
};

export const extractTimePart = (value?: string) => {
  if (!value) return '';
  return value.includes('T') ? value.slice(11, 16) : '';
};

export const getArticleBodyBlocks = (article: BlogArticle): BlogContentBlock[] =>
  article.bodyBlocks ?? article.body ?? [];

export const getArticlePublishDate = (article: BlogArticle) =>
  article.publishDate ||
  extractDatePart(article.publishDateTime) ||
  extractDatePart(article.scheduledFor) ||
  extractDatePart(article.publishedAt);

export const getArticlePublishTime = (article: BlogArticle) =>
  article.publishTime || extractTimePart(article.publishDateTime) || extractTimePart(article.scheduledFor);

export const getArticlePublishDateTime = (article: BlogArticle) => {
  if (article.publishDateTime) return article.publishDateTime;

  const publishDate = getArticlePublishDate(article);
  const publishTime = getArticlePublishTime(article) || '09:00';

  if (!publishDate) {
    return buildIsoDateTimeFromParts(article.publishedAt, publishTime);
  }

  return buildIsoDateTimeFromParts(publishDate, publishTime);
};

export const getArticleVisibilityDateTime = (article: BlogArticle) =>
  article.scheduledFor ?? getArticlePublishDateTime(article);

export const buildArchiveSegments = (article: BlogArticle) => {
  const publishDate = getArticlePublishDate(article);

  return {
    year: publishDate.slice(0, 4),
    month: publishDate.slice(5, 7),
  };
};
