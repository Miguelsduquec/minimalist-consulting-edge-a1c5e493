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
    altTopic: 'business process automation and operational workflows',
  },
  dynamics: {
    path: '/blog-covers/editorial-dynamics-light.svg',
    altTopic: 'Dynamics 365 process orchestration and operations',
  },
  integration: {
    path: '/blog-covers/editorial-integration-light.svg',
    altTopic: 'Azure and Microsoft business system integrations',
  },
  platform: {
    path: '/blog-covers/editorial-platform-light.svg',
    altTopic: 'Power Platform apps, data and low-code delivery',
  },
  rpa: {
    path: '/blog-covers/editorial-rpa-light.svg',
    altTopic: 'RPA, desktop automation and process mining',
  },
  analytics: {
    path: '/blog-covers/editorial-analytics-light.svg',
    altTopic: 'operational analytics, dashboards and reporting',
  },
};

const technicalClusters = new Set([
  'Azure Integrations',
  'Business Central Integration',
  'Copilot Studio',
  'Dataverse',
  'ERP CRM Integration',
  'Power Automate Desktop',
  'Power Platform Governance',
  'Process Mining',
  'UiPath Migration',
]);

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

const normalizeInternalHref = (value: string) =>
  value
    .replace(/^https?:\/\/(www\.)?polped\.com/i, '')
    .replace(/^$/, '/');

const dedupeLinks = (links: BlogLink[]) =>
  links.filter((link, index) => links.findIndex((candidate) => candidate.href === link.href) === index);

const dedupeTags = (tags: string[]) =>
  tags.filter((tag, index) => tags.findIndex((candidate) => candidate.toLowerCase() === tag.toLowerCase()) === index);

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
      solutionName: 'Azure integrations and Microsoft business systems',
      tags: [cluster, 'Azure integrations', entry.vertical],
      isTechnical: true,
    };
  }

  if (
    cluster.includes('Power Automate') ||
    cluster === 'Approval Workflows' ||
    cluster === 'Document Automation' ||
    cluster === 'Microsoft 365 Automation' ||
    cluster === 'Teams Automation'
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

  if (
    cluster === 'Power Apps' ||
    cluster === 'Dataverse' ||
    cluster === 'Copilot Studio' ||
    cluster === 'Low-Code Strategy' ||
    cluster === 'Power Platform Governance'
  ) {
    return {
      category: 'Power Platform',
      categorySlug: 'power-platform',
      coverPreset: 'platform',
      solutionName: cluster === 'Dataverse' ? 'Dataverse and Power Platform' : 'Power Platform',
      tags: [cluster, 'Power Platform', entry.vertical],
      isTechnical: technicalClusters.has(cluster),
    };
  }

  if (cluster === 'UiPath Migration' || cluster === 'Process Mining' || cluster === 'Power Automate Desktop') {
    return {
      category: 'RPA',
      categorySlug: 'rpa',
      coverPreset: 'rpa',
      solutionName: cluster === 'UiPath Migration' ? 'RPA migration to Microsoft automation' : 'RPA and process mining',
      tags: [cluster, 'RPA', entry.vertical],
      isTechnical: true,
    };
  }

  if (cluster === 'Reporting & BI') {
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
    coverPreset: 'automation',
    solutionName: 'the Microsoft automation stack',
    tags: [cluster, 'Business process automation', entry.vertical],
    isTechnical: technicalClusters.has(cluster),
  };
};

const buildSummaryItems = (entry: SeoGeoCalendarEntry, solutionName: string) => [
  `What usually slows ${entry.title.toLowerCase()} down in ${entry.vertical} environments and why manual work keeps compounding.`,
  `How ${solutionName} can support ${entry.primaryKeyword} without overengineering the first release.`,
  `Which governance, data and change-management checks matter before you scale this use case.`,
  `What a realistic next step looks like if you want Polped to scope the opportunity.`,
];

const buildImplementationRows = (entry: SeoGeoCalendarEntry, solutionName: string) => [
  [
    '1. Clarify the current workflow',
    `Map who owns ${entry.title.toLowerCase()}, where requests start and where visibility is currently lost.`,
    'The project starts from an operational baseline instead of assumptions.',
  ],
  [
    '2. Standardise the data layer',
    `Use Microsoft forms, Dataverse, ERP or CRM fields to remove duplicate entries and manual rekeying.`,
    'Teams work from one version of the process and one version of the data.',
  ],
  [
    '3. Orchestrate the approvals or routing',
    `Configure ${solutionName} so the right people, rules and escalations trigger automatically.`,
    'Cycle time drops and exceptions become visible earlier.',
  ],
  [
    '4. Add reporting and controls',
    `Track workload, SLA slippage, exceptions, bottlenecks and adoption through operational reporting.`,
    'Decision-makers can see whether the new flow is actually improving throughput.',
  ],
  [
    '5. Expand only after evidence',
    `Scale the design to adjacent processes once the first use case proves ROI, governance and usability.`,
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

const buildFaq = (entry: SeoGeoCalendarEntry, solutionName: string): BlogFaqItem[] =>
  entry.faqQuestions.map((question) => ({
    question,
    answer: buildFaqAnswer(question, entry, solutionName, entry.secondaryKeywords),
  }));

const buildInternalLinks = (entry: SeoGeoCalendarEntry, categorySlug: string) =>
  dedupeLinks([
    {
      label: `More ${entry.topicCluster} articles`,
      href: buildBlogCategoryPath(categorySlug),
    },
    {
      label:
        entry.internalLink.includes('use-cases') || entry.internalLink.includes('#use-cases')
          ? 'See Polped use cases'
          : entry.internalLink.includes('services')
            ? 'Explore Polped services'
            : 'Visit Polped',
      href: normalizeInternalHref(entry.internalLink),
    },
    {
      label: 'Explore Polped services',
      href: '/services',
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
) => [
  {
    type: 'intro' as const,
    paragraphs: [
      `${entry.primaryKeyword} is relevant because ${entry.persona}s in ${entry.vertical} teams are usually not dealing with a tooling problem first. They are dealing with handoffs, missing context and slow decisions that make the process harder to scale as volume increases.`,
      `${entry.problemAngle} The practical question is how to use ${solutionName} to create a cleaner operating model, better visibility and a rollout that decision-makers can defend commercially.`,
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
      `That is why ${entry.searchIntent.toLowerCase()} searches around ${entry.primaryKeyword} have high commercial value. The teams searching for this are usually trying to reduce friction in a process that already has visible cost: delayed responses, weak auditability, inconsistent service delivery or a backlog that never feels fully under control.`,
    ],
  },
  {
    type: 'section' as const,
    anchor: 'microsoft-approach',
    heading: `What the Microsoft approach looks like in practice`,
    paragraphs: [
      `A sensible design uses ${solutionName} to standardise the intake, enforce the routing rules and expose the workflow status in real time. That could mean Power Platform on top of an existing ERP, Dynamics 365 coordinating the commercial or service context, or Azure integrations connecting systems that currently behave like separate islands.`,
      `The important point is not the product label. It is the operating model behind it. A good implementation makes the process easier for the frontline teams and more legible for leadership. It supports ${entry.secondaryKeywords.slice(0, 3).join(', ')} without forcing the organisation into a large transformation before the first use case has proved itself.`,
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
    title: `Get the ${entry.leadMagnet}`,
    description: `Use this asset to structure the conversation internally before you commit budget or implementation time.`,
    assetName: entry.leadMagnet,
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
      `${entry.primaryKeyword} becomes valuable when it is treated as an operational design problem, not just as a tooling request. The right Microsoft setup should make the process clearer, easier to govern and easier to improve over time.`,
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

const createSeoGeoArticle = (entry: SeoGeoCalendarEntry): BlogArticle => {
  const taxonomy = inferTaxonomy(entry);
  const cover = coverLibrary[taxonomy.coverPreset];
  const publishDateTime = buildIsoDateTimeFromParts(entry.publishDate, entry.publishTime);
  const ctaLabel = entry.cta || 'Book an Automation Audit';
  const sourceLinks = entry.sourceUrls.map((url, index) => ({
    label: parseSourceLabel(url, index),
    href: url,
  }));

  const article: BlogArticle = {
    id: entry.id,
    slug: entry.slug,
    title: entry.title,
    seoTitle: sanitizeMetadata(entry.seoTitle, 60),
    metaDescription: sanitizeMetadata(entry.metaDescription, 155),
    excerpt: sanitizeMetadata(
      `${entry.vertical} teams can use ${taxonomy.solutionName} to improve ${entry.title.toLowerCase()}, reduce manual handoffs and create clearer operational visibility.`,
      180,
    ),
    category: taxonomy.category,
    categorySlug: taxonomy.categorySlug,
    tags: dedupeTags([
      ...taxonomy.tags,
      entry.topicCluster,
      entry.persona,
      entry.funnel,
      ...entry.secondaryKeywords.slice(0, 2),
    ]),
    primaryKeyword: entry.primaryKeyword,
    secondaryKeywords: entry.secondaryKeywords,
    searchIntent: entry.searchIntent,
    audience: `${entry.persona}s, operations leaders and IT stakeholders in ${entry.vertical} organisations.`,
    language: 'en',
    isTechnical: taxonomy.isTechnical,
    status: 'scheduled',
    publishDate: entry.publishDate,
    publishTime: entry.publishTime,
    publishDateTime,
    publishedAt: entry.publishDate,
    scheduledFor: publishDateTime,
    authorName: 'Miguel Duque',
    authorType: 'Person',
    coverImage: cover.path,
    coverImageAlt: `Light editorial illustration about ${cover.altTopic} for ${entry.primaryKeyword}.`,
    ogImage: `${SITE_URL}${cover.path}`,
    canonicalUrl: '',
    faq: buildFaq(entry, taxonomy.solutionName),
    relatedSlugs: [],
    ctaVariant: 'audit',
    tableOfContentsEnabled: true,
    featured: false,
    internalLinks: buildInternalLinks(entry, taxonomy.categorySlug),
    bodyBlocks: buildBodyBlocks(entry, taxonomy.solutionName, ctaLabel, entry.offerFit, sourceLinks),
    funnel: entry.funnel,
    persona: entry.persona,
    vertical: entry.vertical,
    topicCluster: entry.topicCluster,
    geoAnswerTarget: entry.geoAnswerTarget,
    leadMagnet: entry.leadMagnet,
    cta: ctaLabel,
    offerFit: entry.offerFit,
    sourceUrls: entry.sourceUrls,
    schemaType: entry.schemaType,
    problemAngle: entry.problemAngle,
  };

  article.canonicalUrl = `${SITE_URL}${buildBlogArticlePath(article)}`;
  return article;
};

export const seoGeoCalendarArticles = seoGeoCalendarEntries.map(createSeoGeoArticle);
