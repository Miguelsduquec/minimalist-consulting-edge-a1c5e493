import type { BlogArticle, TocItem } from '@/blog/types';

export const extractTocItems = (article: BlogArticle): TocItem[] =>
  article.body.flatMap((block) => {
    if (block.type === 'section') {
      return [{ id: block.anchor, label: block.heading, level: 2 as const }];
    }

    if (block.type === 'subsection') {
      return [{ id: block.anchor, label: block.heading, level: 3 as const }];
    }

    if (block.type === 'conclusion') {
      return [{ id: block.anchor, label: block.heading, level: 2 as const }];
    }

    return [];
  });
