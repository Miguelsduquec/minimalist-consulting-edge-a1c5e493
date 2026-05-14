import type { BlogArticle } from '@/blog/types';
import { normalizeSearchText } from '@/blog/utils/slug';

type RemoteCoverTheme =
  | 'finance'
  | 'analytics'
  | 'office'
  | 'technicalOffice'
  | 'infrastructure'
  | 'industrial'
  | 'support';

type RemoteCoverPhoto = {
  baseUrl: string;
  descriptionEn: string;
  descriptionPt: string;
};

const REMOTE_COVER_LIBRARY: Record<RemoteCoverTheme, RemoteCoverPhoto[]> = {
  finance: [
    {
      baseUrl:
        'https://images.unsplash.com/photo-1762427907123-c7ab022a5de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4Nzc0NTAwfA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'finance paperwork, invoices and a calculator on a desk',
      descriptionPt: 'documentos financeiros, faturas e uma calculadora em cima de uma secretária',
    },
    {
      baseUrl:
        'https://images.unsplash.com/photo-1762427354397-854a52e0ded7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4NzQzMDI1fA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'financial charts, a calculator and planning notes on a desk',
      descriptionPt: 'gráficos financeiros, uma calculadora e notas de planeamento em cima de uma secretária',
    },
  ],
  analytics: [
    {
      baseUrl:
        'https://images.unsplash.com/photo-1753613648137-602c669cbe07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4Nzc0NTkzfA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'laptop displaying data analysis and reporting',
      descriptionPt: 'portátil a mostrar análise de dados e reporting',
    },
    {
      baseUrl:
        'https://images.unsplash.com/photo-1763718432504-7716caff6e99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4NzY4NDY2fA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'digital dashboard interface with alerts and quick access panels',
      descriptionPt: 'interface de dashboard digital com alertas e painéis de acesso rápido',
    },
  ],
  office: [
    {
      baseUrl:
        'https://images.unsplash.com/photo-1683770997177-0603bd44d070?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4NzM1NDg4fA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'team members working together at office computers',
      descriptionPt: 'membros de equipa a trabalhar em conjunto em computadores de escritório',
    },
    {
      baseUrl:
        'https://images.unsplash.com/photo-1748345952129-3bdd7d39f155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4NzU1MTMxfA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'technical office with multiple workstations and computer screens',
      descriptionPt: 'escritório técnico com vários postos de trabalho e ecrãs de computador',
    },
  ],
  technicalOffice: [
    {
      baseUrl:
        'https://images.unsplash.com/photo-1748345952129-3bdd7d39f155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4NzU1MTMxfA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'engineering office with computers, screens and technical teams',
      descriptionPt: 'escritório de engenharia com computadores, ecrãs e equipas técnicas',
    },
    {
      baseUrl:
        'https://images.unsplash.com/photo-1667372335962-5fd503a8ae5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4Nzc0NzE1fA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'technical diagram and cloud architecture on a computer screen',
      descriptionPt: 'diagrama técnico e arquitetura cloud num ecrã de computador',
    },
  ],
  infrastructure: [
    {
      baseUrl:
        'https://images.unsplash.com/photo-1762163516269-3c143e04175c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4NzYzOTAxfA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'server rack with network lights in a data infrastructure room',
      descriptionPt: 'rack de servidores com luzes de rede numa sala de infraestrutura',
    },
    {
      baseUrl:
        'https://images.unsplash.com/photo-1667372335962-5fd503a8ae5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4Nzc0NzE1fA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'system architecture diagram on a technical screen',
      descriptionPt: 'diagrama de arquitetura de sistemas num ecrã técnico',
    },
  ],
  industrial: [
    {
      baseUrl:
        'https://images.unsplash.com/photo-1748348077944-3d9be77b9940?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4NjgyNDI1fA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'engineer operating industrial equipment in a production setting',
      descriptionPt: 'engenheiro a operar equipamento industrial num ambiente de produção',
    },
  ],
  support: [
    {
      baseUrl:
        'https://images.unsplash.com/photo-1709102884400-b50ca1a12bc3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxhbGx8fHx8fHx8fHwxNzc4NzM3MjAzfA&ixlib=rb-4.1.0&q=80&w=1080',
      descriptionEn: 'technician repairing a laptop at an office desk',
      descriptionPt: 'técnico a reparar um portátil numa secretária de escritório',
    },
  ],
};

const DEFAULT_THEME_ORDER: RemoteCoverTheme[] = ['office', 'technicalOffice', 'analytics'];
const COVER_WIDTH = 1200;
const COVER_HEIGHT = 675;
const OG_HEIGHT = 630;

const buildArticleImageText = (article: BlogArticle) =>
  normalizeSearchText(
    [
      article.title,
      article.excerpt,
      article.primaryKeyword,
      article.secondaryKeywords.join(' '),
      article.tags.join(' '),
      article.category,
      article.categorySlug,
      article.persona,
      article.vertical,
      article.topicCluster,
      article.funnel,
    ]
      .filter(Boolean)
      .join(' '),
  );

const hashText = (value: string) =>
  [...value].reduce((accumulator, character) => accumulator + character.charCodeAt(0), 0);

const dedupeThemes = (themes: RemoteCoverTheme[]) =>
  themes.filter((theme, index) => themes.indexOf(theme) === index);

const inferRemoteCoverThemes = (article: BlogArticle): RemoteCoverTheme[] => {
  const haystack = buildArticleImageText(article);
  const themes: RemoteCoverTheme[] = [];

  if (
    /(power bi|dashboard|analytics|analytic|reporting|data analysis|business intelligence|\bkpi\b|\bkpis\b|roi|metric|metrics|visibility)/.test(
      haystack,
    )
  ) {
    themes.push('analytics');
  }

  if (
    /(fatura|faturas|invoice|invoices|billing|bill|bills|accounting|finance|financial|contas a pagar|cash flow|payment|payments|budget|budgeting|procurement|purchase|compras|pricing)/.test(
      haystack,
    )
  ) {
    themes.push('finance');
  }

  if (
    /(azure|integration|integrations|api|apis|server|servers|cloud|crm|erp|dataverse|synchroni[sz]ation|network|storage|data center|infrastructure|architecture)/.test(
      haystack,
    )
  ) {
    themes.push('infrastructure');
  }

  if (
    /(repair|repar|support|helpdesk|incident|ticket|laptop|desktop|device|workstation|desktop flow|rpa)/.test(
      haystack,
    )
  ) {
    themes.push('support');
  }

  if (
    /(field service|maintenance|manutencao|manutenção|technician|industrial|factory|engineer|plant|shop floor|asset|warehouse|control panel|production|manufacturing|preventive)/.test(
      haystack,
    )
  ) {
    themes.push('industrial');
  }

  if (
    /(power platform|copilot|governance|sales|onboarding|workflow|approval|approvals|office|team|customer|service|operations|automation)/.test(
      haystack,
    )
  ) {
    themes.push(article.categorySlug === 'power-platform' ? 'technicalOffice' : 'office');
  }

  if (themes.length === 0) {
    themes.push(...DEFAULT_THEME_ORDER);
  }

  return dedupeThemes([...themes, ...DEFAULT_THEME_ORDER]);
};

const buildSizedUnsplashImageUrl = (sourceUrl: string, width: number, height: number) => {
  const url = new URL(sourceUrl);
  url.searchParams.set('w', `${width}`);
  url.searchParams.set('h', `${height}`);
  url.searchParams.set('fit', 'crop');
  url.searchParams.set('crop', 'entropy');
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fm', 'jpg');
  url.searchParams.set('q', '80');
  return url.toString();
};

const buildCoverImageAlt = (article: BlogArticle, photo: RemoteCoverPhoto) =>
  article.language === 'pt-PT'
    ? `Fotografia de ${photo.descriptionPt}, relacionada com ${article.title}.`
    : `Photo of ${photo.descriptionEn}, related to ${article.title}.`;

const selectRemoteCoverPhoto = (article: BlogArticle) => {
  const candidateThemes = inferRemoteCoverThemes(article);
  const articleHash = hashText(article.slug || article.title);
  const selectedTheme = candidateThemes[0] ?? 'office';
  const photos = REMOTE_COVER_LIBRARY[selectedTheme];

  return photos[articleHash % photos.length];
};

const shouldReplaceLocalCover = (article: BlogArticle) =>
  article.coverImage.startsWith('/blog-covers/') ||
  article.ogImage.includes('/blog-covers/');

export const applyRemoteArticleCoverImage = (article: BlogArticle): BlogArticle => {
  if (!shouldReplaceLocalCover(article)) {
    return article;
  }

  const photo = selectRemoteCoverPhoto(article);

  return {
    ...article,
    coverImage: buildSizedUnsplashImageUrl(photo.baseUrl, COVER_WIDTH, COVER_HEIGHT),
    coverImageAlt: buildCoverImageAlt(article, photo),
    ogImage: buildSizedUnsplashImageUrl(photo.baseUrl, COVER_WIDTH, OG_HEIGHT),
  };
};

type ResponsiveCoverImageOptions = {
  aspectRatio: number;
  widths: number[];
};

export const buildResponsiveCoverImageSet = (
  sourceUrl: string,
  { aspectRatio, widths }: ResponsiveCoverImageOptions,
) => {
  if (!sourceUrl.includes('images.unsplash.com/photo-')) {
    return {
      src: sourceUrl,
      srcSet: undefined,
    };
  }

  const responsiveSrcSet = widths
    .map((width) => {
      const height = Math.round(width * aspectRatio);
      return `${buildSizedUnsplashImageUrl(sourceUrl, width, height)} ${width}w`;
    })
    .join(', ');

  const largestWidth = Math.max(...widths);

  return {
    src: buildSizedUnsplashImageUrl(sourceUrl, largestWidth, Math.round(largestWidth * aspectRatio)),
    srcSet: responsiveSrcSet,
  };
};
