import type { BlogArticle, TocItem } from '@/blog/types';
import { getArticleBodyBlocks } from '@/blog/utils/articleFields';

export const extractTocItems = (article: BlogArticle): TocItem[] =>
  getArticleBodyBlocks(article).flatMap((block) => {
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
