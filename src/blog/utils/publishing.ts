import type { BlogArticle, PublishingCadenceReport } from '@/blog/types';
import { extractDatePart, getArticleVisibilityDateTime } from '@/blog/utils/articleFields';

const toIsoDate = (value: Date) => {
  const year = value.getFullYear();
  const month = `${value.getMonth() + 1}`.padStart(2, '0');
  const day = `${value.getDate()}`.padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const getTodayIsoDate = () => toIsoDate(new Date());

export const getArticleVisibilityDate = (article: BlogArticle) =>
  extractDatePart(getArticleVisibilityDateTime(article));

export const getArticleStatus = (article: BlogArticle) => article.status ?? 'published';

export const isArticleLive = (article: BlogArticle, referenceDateTime = new Date().toISOString()) => {
  const status = getArticleStatus(article);

  if (status === 'draft') {
    return false;
  }

  return new Date(getArticleVisibilityDateTime(article)).getTime() <= new Date(referenceDateTime).getTime();
};

export const sortArticlesByVisibilityDateDesc = (articles: BlogArticle[]) =>
  [...articles].sort(
    (left, right) =>
      new Date(getArticleVisibilityDateTime(right)).getTime() -
      new Date(getArticleVisibilityDateTime(left)).getTime(),
  );

export const validatePublishingCadence = (
  articles: BlogArticle[],
  options: {
    today: string;
    scheduledCoverageDays: number;
    targetPublicationsPerDay: number;
    minimumPublicationGapDays: number;
    alternateLanguages?: boolean;
    technicalLanguage?: BlogArticle['language'];
  },
): PublishingCadenceReport => {
  const errors: string[] = [];
  const warnings: string[] = [];
  const technicalLanguage = options.technicalLanguage ?? 'en';

  articles
    .filter((article) => article.isTechnical)
    .forEach((article) => {
      if (article.language !== technicalLanguage) {
        errors.push(
          `Technical article "${article.slug}" must use ${technicalLanguage}, but is set to ${article.language}.`,
        );
      }
    });

  const upcomingArticles = articles
    .filter((article) => getArticleStatus(article) === 'scheduled')
    .filter((article) => getArticleVisibilityDate(article) > options.today)
    .sort(
      (left, right) =>
        new Date(getArticleVisibilityDateTime(left)).getTime() -
        new Date(getArticleVisibilityDateTime(right)).getTime(),
    );

  const upcomingDates = upcomingArticles.map((article) => getArticleVisibilityDate(article));
  const countsByDate = upcomingDates.reduce<Record<string, number>>((accumulator, value) => {
    accumulator[value] = (accumulator[value] ?? 0) + 1;
    return accumulator;
  }, {});

  let cursor = new Date(`${options.today}T00:00:00`);
  for (let index = 0; index < options.scheduledCoverageDays; index += 1) {
    cursor.setDate(cursor.getDate() + 1);
    const isoDate = toIsoDate(cursor);
    const publications = countsByDate[isoDate] ?? 0;

    if (publications < options.targetPublicationsPerDay) {
      warnings.push(
        `No scheduled article for ${isoDate}. Target is ${options.targetPublicationsPerDay} article per day.`,
      );
    }
  }

  const futurePublicationDates = [options.today, ...upcomingDates];
  for (let index = 1; index < futurePublicationDates.length; index += 1) {
    const previous = new Date(`${futurePublicationDates[index - 1]}T00:00:00`);
    const current = new Date(`${futurePublicationDates[index]}T00:00:00`);
    const diffDays = Math.round((current.getTime() - previous.getTime()) / 86400000);

    if (diffDays > options.minimumPublicationGapDays) {
      errors.push(
        `Gap of ${diffDays} days detected between ${futurePublicationDates[index - 1]} and ${futurePublicationDates[index]}. Maximum allowed gap is ${options.minimumPublicationGapDays} days.`,
      );
    }
  }

  if (options.alternateLanguages) {
    const firstArticleByDate = upcomingArticles.reduce<BlogArticle[]>((accumulator, article) => {
      const date = getArticleVisibilityDate(article);

      if (!accumulator.some((entry) => getArticleVisibilityDate(entry) === date)) {
        accumulator.push(article);
      }

      return accumulator;
    }, []);

    for (let index = 1; index < firstArticleByDate.length; index += 1) {
      const previous = firstArticleByDate[index - 1];
      const current = firstArticleByDate[index];

      if (previous.language === current.language) {
        errors.push(
          `Language alternation breaks between ${getArticleVisibilityDate(previous)} and ${getArticleVisibilityDate(current)} because both articles are ${current.language}.`,
        );
      }
    }
  }

  const lastScheduledDate = upcomingDates[upcomingDates.length - 1];
  if (!lastScheduledDate) {
    errors.push('No upcoming scheduled articles found.');
  } else {
    const lastDate = new Date(`${lastScheduledDate}T00:00:00`);
    const today = new Date(`${options.today}T00:00:00`);
    const diffDays = Math.round((lastDate.getTime() - today.getTime()) / 86400000);

    if (diffDays < options.scheduledCoverageDays) {
      errors.push(
        `Scheduled coverage ends after ${diffDays} days. Minimum required coverage is ${options.scheduledCoverageDays} days.`,
      );
    }
  }

  return { errors, warnings, upcomingDates };
};
