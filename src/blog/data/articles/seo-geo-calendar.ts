import { seoGeoCalendarEntries } from '@/blog/data/generated/polped-seo-geo-calendar';
import type { BlogArticle, BlogFaqItem, BlogLink, SeoGeoCalendarEntry } from '@/blog/types';
import { buildIsoDateTimeFromParts } from '@/blog/utils/articleFields';
import { sanitizeMetadata } from '@/blog/utils/metadata';
import { buildBlogArticlePath, buildBlogCategoryPath } from '@/blog/utils/paths';

const SITE_URL = 'https://www.polped.com';

export const SEO_GEO_CALENDAR_START = '2026-05-14';
export const SEO_GEO_CALENDAR_END = '2027-12-31';

type CoverPreset =
  | 'automation'
  | 'dynamics'
  | 'integration'
  | 'platform'
  | 'rpa'
  | 'analytics';

type ArticleTaxonomy = {
  category: BlogArticle['category'];
  categorySlug: BlogArticle['categorySlug'];
  coverPreset: CoverPreset;
  solutionName: string;
  tags: string[];
  isTechnical: boolean;
};

const coverLibrary: Record<
  CoverPreset,
  {
    path: string;
    altTopic: string;
  }
> = {
  automation: {
    path: '/blog-covers/editorial-automation-light.svg',
    altTopic: 'business process automation and workflow orchestration',
  },
  dynamics: {
    path: '/blog-covers/editorial-dynamics-light.svg',
    altTopic: 'Dynamics 365 operations and service workflows',
  },
  integration: {
    path: '/blog-covers/editorial-integration-light.svg',
    altTopic: 'Azure integrations and connected business systems',
  },
  platform: {
    path: '/blog-covers/editorial-platform-light.svg',
    altTopic: 'Power Platform apps, copilots and business data',
  },
  rpa: {
    path: '/blog-covers/editorial-rpa-light.svg',
    altTopic: 'RPA, desktop automation and process migration',
  },
  analytics: {
    path: '/blog-covers/editorial-analytics-light.svg',
    altTopic: 'reporting, operational visibility and automation ROI',
  },
};

const clusterSourceMap: Record<string, string[]> = {
  'Automation ROI': ['https://learn.microsoft.com/en-us/power-platform/guidance/adoption/strategy-realize-value'],
  'Azure Integrations': ['https://learn.microsoft.com/en-us/azure/architecture/'],
  'Copilot Studio': ['https://learn.microsoft.com/en-us/microsoft-copilot-studio/'],
  Dataverse: ['https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro'],
  'Dynamics 365 Field Service': ['https://learn.microsoft.com/en-us/dynamics365/field-service/'],
  'Dynamics 365 Sales': ['https://learn.microsoft.com/en-us/dynamics365/sales/'],
  'ERP CRM Integration': ['https://learn.microsoft.com/en-us/power-platform/', 'https://learn.microsoft.com/en-us/dynamics365/'],
  'Field Operations': ['https://learn.microsoft.com/en-us/dynamics365/field-service/overview'],
  'Power Automate': ['https://learn.microsoft.com/en-us/power-automate/'],
  'Power Automate Desktop': ['https://learn.microsoft.com/en-us/power-automate/desktop-flows/overview'],
  'Power Platform Governance': ['https://learn.microsoft.com/en-us/power-platform/admin/governance-considerations'],
  'Process Mining': ['https://learn.microsoft.com/en-us/power-automate/process-mining-overview'],
  'Reporting & BI': ['https://learn.microsoft.com/en-us/power-bi/'],
  'UiPath Migration': ['https://learn.microsoft.com/en-us/power-automate/desktop-flows/overview'],
  'Workflow Automation': ['https://learn.microsoft.com/en-us/power-automate/'],
};

const technicalClusters = new Set([
  'Azure Integrations',
  'Copilot Studio',
  'Dataverse',
  'ERP CRM Integration',
  'Power Automate Desktop',
  'Power Platform Governance',
  'Process Mining',
  'UiPath Migration',
]);

const seoGeoEntryBySlug = new Map(seoGeoCalendarEntries.map((entry) => [entry.slug, entry]));

const dedupeTags = (tags: string[]) =>
  tags.filter((tag, index) => tags.findIndex((candidate) => candidate.toLowerCase() === tag.toLowerCase()) === index);

const dedupeLinks = (links: BlogLink[]) =>
  links.filter((link, index) => links.findIndex((candidate) => candidate.href === link.href) === index);

const inferTaxonomy = (entry: SeoGeoCalendarEntry): ArticleTaxonomy => {
  const cluster = entry.topicCluster;

  if (cluster.includes('Dynamics 365')) {
    return {
      category: 'Dynamics 365',
      categorySlug: 'dynamics-365',
      coverPreset: 'dynamics',
      solutionName: cluster,
      tags: [cluster, 'Microsoft Dynamics 365', entry.vertical],
      isTechnical: technicalClusters.has(cluster),
    };
  }

  if (cluster.includes('Integration') || cluster.includes('Azure')) {
    return {
      category: 'Dynamics 365',
      categorySlug: 'dynamics-365',
      coverPreset: 'integration',
      solutionName: 'Azure integrations and connected Microsoft business systems',
      tags: [cluster, 'Azure integrations', entry.vertical],
      isTechnical: true,
    };
  }

  if (
    cluster === 'Power Automate' ||
    cluster === 'Workflow Automation' ||
    cluster === 'Power Automate Desktop'
  ) {
    return {
      category: 'Power Automate',
      categorySlug: 'power-automate',
      coverPreset: cluster === 'Power Automate Desktop' ? 'rpa' : 'automation',
      solutionName:
        cluster === 'Power Automate Desktop'
          ? 'Power Automate Desktop'
          : 'Power Automate and the Microsoft automation stack',
      tags: [cluster, 'Power Automate', entry.vertical],
      isTechnical: technicalClusters.has(cluster),
    };
  }

  if (cluster === 'Copilot Studio' || cluster === 'Dataverse' || cluster === 'Power Platform Governance') {
    return {
      category: 'Power Platform',
      categorySlug: 'power-platform',
      coverPreset: 'platform',
      solutionName: cluster === 'Dataverse' ? 'Dataverse and Power Platform' : 'Power Platform',
      tags: [cluster, 'Power Platform', entry.vertical],
      isTechnical: technicalClusters.has(cluster),
    };
  }

  if (cluster === 'UiPath Migration' || cluster === 'Process Mining') {
    return {
      category: 'RPA',
      categorySlug: 'rpa',
      coverPreset: 'rpa',
      solutionName: cluster === 'UiPath Migration' ? 'RPA migration into Microsoft automation' : 'RPA and process mining',
      tags: [cluster, 'RPA', entry.vertical],
      isTechnical: true,
    };
  }

  if (cluster === 'Reporting & BI' || cluster === 'Automation ROI') {
    return {
      category: 'Automação',
      categorySlug: 'automacao',
      coverPreset: 'analytics',
      solutionName: 'Power BI, Power Platform and operational analytics',
      tags: [cluster, 'Power BI', entry.vertical],
      isTechnical: false,
    };
  }

  return {
    category: 'Automação',
    categorySlug: 'automacao',
    coverPreset: cluster === 'Field Operations' ? 'dynamics' : 'automation',
    solutionName: 'the Microsoft automation stack',
    tags: [cluster, 'Business process automation', entry.vertical],
    isTechnical: technicalClusters.has(cluster),
  };
};

const parseSourceLabel = (value: string, index: number) => {
  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, '');
    const path = url.pathname === '/' ? '' : url.pathname;
    return `Source ${index + 1}: ${host}${path}`;
  } catch {
    return `Source ${index + 1}`;
  }
};

const buildSecondaryKeywords = (entry: SeoGeoCalendarEntry) =>
  dedupeTags([
    `${entry.topicCluster} for ${entry.vertical}`,
    `Microsoft automation for ${entry.vertical}`,
    `${entry.topicCluster} implementation`,
    `${entry.persona} workflow transformation`,
  ]);

const buildSeoTitle = (entry: SeoGeoCalendarEntry) =>
  sanitizeMetadata(`${entry.title} | ${entry.id.slice(-4)} | Polped`, 60);

const buildMetaDescription = (entry: SeoGeoCalendarEntry) =>
  sanitizeMetadata(
    `See how ${entry.vertical} teams can use ${entry.topicCluster} to reduce manual work, improve visibility and build a practical Microsoft automation roadmap.`,
    155,
  );

const buildLeadMagnet = (entry: SeoGeoCalendarEntry) => {
  if (/download audit checklist/i.test(entry.cta)) {
    return 'Automation Audit Checklist';
  }

  if (/quick win assessment/i.test(entry.cta)) {
    return 'Quick Win Assessment Worksheet';
  }

  if (/book automation audit/i.test(entry.cta)) {
    return 'Automation Audit Preparation Guide';
  }

  return `${entry.offerFit} planning guide`;
};

const buildInternalHref = (entry: SeoGeoCalendarEntry) => {
  if (entry.funnel === 'BOFU') return '/#contact';
  if (entry.funnel === 'MOFU') return '/services';
  return '/#use-cases';
};

const buildSourceUrls = (entry: SeoGeoCalendarEntry) =>
  clusterSourceMap[entry.topicCluster] ?? ['https://learn.microsoft.com/en-us/power-platform/'];

const buildProblemAngle = (entry: SeoGeoCalendarEntry) =>
  `${entry.vertical} teams still rely on Excel, email and manual handoffs when they try to improve ${entry.title.toLowerCase()}.`;

const buildGeoAnswerTarget = (entry: SeoGeoCalendarEntry) =>
  `Answer decision-makers researching ${entry.primaryKeyword}. Focus on the operational problem, the Microsoft approach, the trade-offs, the likely ROI signals and when to book an automation audit.`;

const buildFaqQuestions = (entry: SeoGeoCalendarEntry) => [
  `What is the best Microsoft tool for ${entry.title.toLowerCase()}?`,
  'How much can this process be automated?',
  'When should we book an automation audit?',
];

const buildSchemaType = () => ['Article', 'FAQ', 'Breadcrumb'];

const buildPriority = (entry: SeoGeoCalendarEntry) => {
  if (entry.funnel === 'BOFU') return 'High';
  if (entry.funnel === 'MOFU') return 'Medium';
  return 'Low';
};

const buildSummaryItems = (entry: SeoGeoCalendarEntry, solutionName: string) => [
  `Why ${entry.vertical} teams struggle with ${entry.title.toLowerCase()} once the process is spread across email, spreadsheets and disconnected systems.`,
  `How ${solutionName} can support ${entry.primaryKeyword} without overengineering the first release.`,
  `Which data, governance and change-management checks matter before you scale this use case.`,
  `What a practical next step looks like if you want Polped to scope the opportunity.`,
];

const buildImplementationRows = (entry: SeoGeoCalendarEntry, solutionName: string) => [
  [
    '1. Audit the current workflow',
    `Map who owns ${entry.title.toLowerCase()}, where the requests start and where the current handoffs create delay or rework.`,
    'The project starts from a real operational baseline instead of assumptions.',
  ],
  [
    '2. Standardise the process inputs',
    `Use Microsoft forms, Dataverse, ERP fields or CRM records so ${solutionName} works from one version of the data.`,
    'Teams stop rekeying information and start working from a shared structure.',
  ],
  [
    '3. Automate routing and exceptions',
    `Apply the business rules, approvals, escalations and notifications that make this process predictable at scale.`,
    'Cycle time improves while exceptions remain visible to the right people.',
  ],
  [
    '4. Add visibility for leadership',
    `Track workload, SLA slippage, bottlenecks and throughput so leadership can see if the change is working.`,
    'The process becomes measurable instead of anecdotal.',
  ],
  [
    '5. Expand only after proof',
    `Use the first win to validate governance, ROI and adoption before extending the pattern into adjacent workflows.`,
    'Automation grows in a controlled way rather than becoming another fragile layer.',
  ],
];

const buildFaqAnswer = (
  question: string,
  entry: SeoGeoCalendarEntry,
  solutionName: string,
  keywords: string[],
) => {
  const [secondaryOne = 'workflow automation', secondaryTwo = 'operational reporting'] = keywords;

  if (/best microsoft tool/i.test(question)) {
    return `The best fit depends on the systems already in use, but ${solutionName} is usually the right starting point when teams need ${entry.primaryKeyword}. In practice, the winning setup often combines ${secondaryOne} with governance, integrations and reporting so the process is useful in day-to-day operations, not just technically automated.`;
  }

  if (/how much can this process be automated/i.test(question)) {
    return `Most organisations can automate the repetitive steps, the routing logic and much of the operational visibility. What normally stays human is the decision-making around exceptions, customer nuance or commercial judgment. A good design combines ${secondaryTwo} with escalation rules so people only intervene where their input adds value.`;
  }

  if (/when should we book an automation audit/i.test(question)) {
    return `Book an automation audit when the process already creates delays, rework or poor visibility across departments, and when leadership wants a realistic roadmap rather than a tool demo. That is usually the right moment to validate scope, dependencies, data quality and the business case before implementation.`;
  }

  return `This question matters because ${entry.title.toLowerCase()} usually affects both execution and visibility. The best answer is to review the process in context, check where the data lives today and decide how ${solutionName} should support the workflow without creating unnecessary complexity.`;
};

const buildFaq = (entry: SeoGeoCalendarEntry, solutionName: string, secondaryKeywords: string[]): BlogFaqItem[] =>
  buildFaqQuestions(entry).map((question) => ({
    question,
    answer: buildFaqAnswer(question, entry, solutionName, secondaryKeywords),
  }));

const buildSourceLinks = (entry: SeoGeoCalendarEntry): BlogLink[] =>
  buildSourceUrls(entry).map((url, index) => ({
    label: parseSourceLabel(url, index),
    href: url,
  }));

const buildInternalLinks = (entry: SeoGeoCalendarEntry, categorySlug: string) =>
  dedupeLinks([
    {
      label: `More ${entry.topicCluster} articles`,
      href: buildBlogCategoryPath(categorySlug),
    },
    {
      label: entry.funnel === 'TOFU' ? 'See Polped use cases' : 'Explore Polped services',
      href: buildInternalHref(entry),
    },
    {
      label: 'Book an Automation Audit',
      href: '/#contact',
    },
  ]);

const buildBodyBlocks = (
  entry: SeoGeoCalendarEntry,
  solutionName: string,
  ctaLabel: string,
  offerFit: string,
  sourceLinks: BlogLink[],
  problemAngle: string,
  secondaryKeywords: string[],
) => [
  {
    type: 'intro' as const,
    paragraphs: [
      `${entry.primaryKeyword} matters because ${entry.persona}s in ${entry.vertical} organisations are usually not dealing with a tooling problem first. They are dealing with fragmented handoffs, weak visibility and slow decisions that make the process harder to scale as volume increases.`,
      `${problemAngle} The practical question is how to use ${solutionName} to create a cleaner operating model, stronger reporting and a rollout that decision-makers can defend commercially.`,
    ],
  },
  {
    type: 'ctaBlock' as const,
    title:
      entry.funnel === 'BOFU'
        ? 'Pressure-test this implementation before you commit'
        : entry.funnel === 'MOFU'
          ? 'Turn this into a scoped Microsoft initiative'
          : 'Identify the fastest automation win first',
    description: `Polped can review your current process, validate the Microsoft fit and shape the next step around ${offerFit}.`,
    buttonLabel: ctaLabel,
    buttonHref: '/#contact',
  },
  {
    type: 'directAnswer' as const,
    heading: `How to approach ${entry.primaryKeyword}`,
    content: `${solutionName} is usually the right direction when ${entry.persona}s need a better way to manage ${entry.title.toLowerCase()} in ${entry.vertical}. The aim is not to automate everything at once. It is to remove repetitive routing, make the data dependable, highlight the exceptions that need human judgment and give leadership a clearer view of throughput, risk and ROI.`,
  },
  {
    type: 'bulletList' as const,
    title: 'Key takeaways',
    items: buildSummaryItems(entry, solutionName),
  },
  {
    type: 'section' as const,
    anchor: 'where-the-process-breaks',
    heading: `Where ${entry.title.toLowerCase()} usually breaks down`,
    paragraphs: [
      `In most ${entry.vertical} organisations, this process evolves across email, spreadsheets, ERP notes, CRM records and informal team messages. Each handoff makes the work slower to follow and harder to measure. For ${entry.persona}s, the result is rarely one dramatic failure. It is a steady loss of time, confidence and operational consistency.`,
      `That is why ${entry.searchIntent.toLowerCase()} searches around ${entry.primaryKeyword} carry commercial intent. The teams searching for this are usually trying to reduce friction in a workflow that already creates visible cost: delayed responses, poor auditability, inconsistent service delivery or a backlog that never feels fully under control.`,
    ],
  },
  {
    type: 'section' as const,
    anchor: 'microsoft-approach',
    heading: 'What the Microsoft approach looks like in practice',
    paragraphs: [
      `A sensible design uses ${solutionName} to standardise the intake, enforce the routing rules and expose workflow status in real time. That could mean Power Platform on top of an existing ERP, Dynamics 365 coordinating the commercial or service context, or Azure integrations connecting systems that currently behave like separate islands.`,
      `The important point is not the product label. It is the operating model behind it. A good implementation makes the process easier for frontline teams and more legible for leadership. It supports ${secondaryKeywords.slice(0, 3).join(', ')} without forcing the organisation into a large transformation before the first use case has proved itself.`,
    ],
  },
  {
    type: 'comparisonTable' as const,
    title: 'A practical rollout path',
    table: {
      columns: ['Step', 'What Polped would design', 'Business effect'],
      rows: buildImplementationRows(entry, solutionName),
    },
  },
  {
    type: 'section' as const,
    anchor: 'risks-and-governance',
    heading: 'Risks, governance and trade-offs to consider',
    paragraphs: [
      `The most common mistake is to automate a messy process without agreeing the rules, ownership and data model first. That creates faster confusion rather than better operations. In this use case, the risks usually sit around data quality, exception handling, user adoption and whether the process owner is genuinely empowered to keep improving the workflow after launch.`,
      `There is also a technology trade-off. Some teams over-customise too early, while others avoid structure because they fear implementation effort. The better path is to define the target outcome, keep the first release narrow and use governance from day one. That is especially important when the use case touches customer commitments, financial control or field execution.`,
    ],
  },
  {
    type: 'section' as const,
    anchor: 'business-value',
    heading: 'Expected business value',
    paragraphs: [
      `When this is implemented well, the biggest gain is usually not just labour saved. It is operational control. Teams respond faster, managers spend less time chasing status and leadership can see where the workflow is slipping before the backlog becomes a service problem. That changes how confidently the business can scale.`,
      `For ${entry.vertical} teams, a realistic ROI case often includes fewer manual touches, less rework, faster decision cycles and better reporting discipline. Those are the foundations that make a broader automation roadmap credible, because the organisation can see one process moving from fragmented execution to a repeatable operating rhythm.`,
    ],
  },
  {
    type: 'callout' as const,
    tone: 'note',
    title: 'When this is not the first priority',
    content: `If the underlying process changes every week, if the data is still fundamentally unreliable or if there is no owner for the workflow, it may be smarter to stabilise those basics before building automation. The right first move is the one that removes the biggest bottleneck with the least organisational friction.`,
  },
  {
    type: 'leadMagnet' as const,
    title: `Get the ${buildLeadMagnet(entry)}`,
    description: `Use this asset to structure the conversation internally before you commit budget or implementation time.`,
    assetName: buildLeadMagnet(entry),
    submitLabel: 'Request the asset',
  },
  {
    type: 'sourceList' as const,
    title: 'References and source material',
    links: sourceLinks,
  },
  {
    type: 'conclusion' as const,
    anchor: 'conclusion',
    heading: 'Conclusion',
    paragraphs: [
      `${entry.primaryKeyword} becomes valuable when it is treated as an operating model problem, not just as a tooling request. The right Microsoft setup should make the process clearer, easier to govern and easier to improve over time.`,
      `If you want to see what this would look like in your environment, the next step is simple: scope the current process, identify the best first win and decide whether ${offerFit} is the right engagement model.`,
    ],
  },
  {
    type: 'ctaBlock' as const,
    title: 'Ready to scope the next step?',
    description: `Polped can translate this use case into a realistic delivery plan around ${offerFit}.`,
    buttonLabel: ctaLabel,
    buttonHref: '/#contact',
  },
];

const buildArticleShell = (entry: SeoGeoCalendarEntry): BlogArticle => {
  const taxonomy = inferTaxonomy(entry);
  const cover = coverLibrary[taxonomy.coverPreset];
  const publishDateTime = buildIsoDateTimeFromParts(entry.publishDate, entry.publishTime || '08:00');
  const secondaryKeywords = buildSecondaryKeywords(entry);
  const seoTitle = buildSeoTitle(entry);
  const metaDescription = buildMetaDescription(entry);
  const problemAngle = buildProblemAngle(entry);
  const sourceUrls = buildSourceUrls(entry);
  const article: BlogArticle = {
    id: entry.id,
    slug: entry.slug,
    title: entry.title,
    seoTitle,
    metaDescription,
    excerpt: sanitizeMetadata(
      `${entry.vertical} teams can use ${taxonomy.solutionName} to reduce manual work, improve visibility and make ${entry.title.toLowerCase()} easier to scale.`,
      180,
    ),
    category: taxonomy.category,
    categorySlug: taxonomy.categorySlug,
    tags: dedupeTags([
      ...taxonomy.tags,
      entry.topicCluster,
      entry.persona,
      entry.funnel,
      ...secondaryKeywords.slice(0, 2),
    ]),
    primaryKeyword: entry.primaryKeyword,
    secondaryKeywords,
    searchIntent: entry.searchIntent,
    audience: `${entry.persona}s, operations leaders and IT stakeholders in ${entry.vertical} organisations.`,
    language: 'en',
    isTechnical: taxonomy.isTechnical,
    status: 'scheduled',
    publishSequence: entry.sequence,
    publishDate: entry.publishDate,
    publishTime: entry.publishTime || '08:00',
    publishDateTime,
    publishedAt: entry.publishDate,
    scheduledFor: publishDateTime,
    authorName: 'Miguel Duque',
    authorType: 'Person',
    coverImage: cover.path,
    coverImageAlt: `Light editorial illustration about ${cover.altTopic} for ${entry.primaryKeyword}.`,
    ogImage: `${SITE_URL}${cover.path}`,
    canonicalUrl: '',
    faq: [],
    relatedSlugs: [],
    ctaVariant: 'audit',
    tableOfContentsEnabled: true,
    featured: false,
    internalLinks: buildInternalLinks(entry, taxonomy.categorySlug),
    funnel: entry.funnel,
    persona: entry.persona,
    vertical: entry.vertical,
    topicCluster: entry.topicCluster,
    geoAnswerTarget: buildGeoAnswerTarget(entry),
    leadMagnet: buildLeadMagnet(entry),
    cta: entry.cta,
    offerFit: entry.offerFit,
    sourceUrls,
    schemaType: buildSchemaType(),
    problemAngle,
  };

  article.canonicalUrl = `${SITE_URL}${buildBlogArticlePath(article)}`;
  return article;
};

const buildFullArticle = (entry: SeoGeoCalendarEntry): BlogArticle => {
  const shell = buildArticleShell(entry);
  const taxonomy = inferTaxonomy(entry);
  const sourceLinks = buildSourceLinks(entry);

  return {
    ...shell,
    faq: buildFaq(entry, taxonomy.solutionName, shell.secondaryKeywords),
    bodyBlocks: buildBodyBlocks(
      entry,
      taxonomy.solutionName,
      entry.cta,
      entry.offerFit,
      sourceLinks,
      shell.problemAngle ?? buildProblemAngle(entry),
      shell.secondaryKeywords,
    ),
  };
};

export const seoGeoCalendarArticles = seoGeoCalendarEntries.map(buildArticleShell);

export const hydrateSeoGeoCalendarArticle = (article: BlogArticle) => {
  if (article.bodyBlocks && article.faq.length > 0) {
    return article;
  }

  const entry = seoGeoEntryBySlug.get(article.slug);
  if (!entry) {
    return article;
  }

  return buildFullArticle(entry);
};
