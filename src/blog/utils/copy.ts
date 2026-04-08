import type { BlogArticle } from '@/blog/types';

export const getLanguageLocale = (language: BlogArticle['language']) =>
  language === 'en' ? 'en-GB' : 'pt-PT';

export const getBlogUiCopy = (language: BlogArticle['language']) =>
  language === 'en'
    ? {
        publishedOn: 'Published on',
        updatedOn: 'Updated on',
        minutesRead: 'min read',
        inThisArticle: 'In this article',
        faqTitle: 'Frequently asked questions',
        relatedEyebrow: 'Related reading',
        relatedTitle: 'Related articles',
        usefulLinks: 'Useful links for this topic',
        audienceTitle: 'Who this article is for',
      }
    : {
        publishedOn: 'Publicado em',
        updatedOn: 'Atualizado em',
        minutesRead: 'min de leitura',
        inThisArticle: 'Neste artigo',
        faqTitle: 'Perguntas frequentes',
        relatedEyebrow: 'Leitura relacionada',
        relatedTitle: 'Artigos relacionados',
        usefulLinks: 'Ligações úteis para este tema',
        audienceTitle: 'Para quem é este artigo',
      };
