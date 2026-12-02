import { build } from 'esbuild';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const projectRoot = path.resolve(new URL('.', import.meta.url).pathname, '..');
const siteUrl = 'https://www.polped.com';
const tempDir = await mkdtemp(path.join(os.tmpdir(), 'polped-sitemap-'));
const bundlePath = path.join(tempDir, 'sitemap-bundle.mjs');
const outputPath = path.join(projectRoot, 'public', 'sitemap.xml');

// Pages that exist in English (/path) and Portuguese (/pt/path).
const localizedRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/crm', changefreq: 'monthly', priority: '0.9' },
  { path: '/migration', changefreq: 'monthly', priority: '0.8' },
  { path: '/powerapps', changefreq: 'monthly', priority: '0.8' },
  { path: '/support', changefreq: 'monthly', priority: '0.8' },
  { path: '/contact-d365', changefreq: 'monthly', priority: '0.8' },
  { path: '/about-d365', changefreq: 'monthly', priority: '0.8' },
  { path: '/integration-d365', changefreq: 'monthly', priority: '0.8' },
  { path: '/turnkey-pp', changefreq: 'monthly', priority: '0.8' },
  { path: '/automate', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
  { path: '/terms', changefreq: 'yearly', priority: '0.3' },
];

const enUrl = (routePath) => `${siteUrl}${routePath}`;
const ptUrl = (routePath) => `${siteUrl}/pt${routePath === '/' ? '' : routePath}`;
const alternateLinks = (routePath) => [
  `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl(routePath)}"/>`,
  `    <xhtml:link rel="alternate" hreflang="pt-PT" href="${ptUrl(routePath)}"/>`,
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl(routePath)}"/>`,
];

const baseRoutes = [
  ...localizedRoutes.flatMap((route) => [
    { ...route, loc: enUrl(route.path), alternates: alternateLinks(route.path) },
    { ...route, loc: ptUrl(route.path), alternates: alternateLinks(route.path) },
  ]),
  { loc: `${siteUrl}/about`, changefreq: 'monthly', priority: '0.8' },
  { loc: `${siteUrl}/services`, changefreq: 'monthly', priority: '0.9' },
  { loc: `${siteUrl}/blog`, changefreq: 'weekly', priority: '0.9' },
];

try {
  await build({
    entryPoints: [path.join(projectRoot, 'scripts', 'blog-sitemap-entry.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node20',
    tsconfig: path.join(projectRoot, 'tsconfig.app.json'),
    outfile: bundlePath,
    define: {
      'import.meta.env.DEV': 'false',
      'import.meta.env.PROD': 'true',
    },
  });

  const bundledModule = await import(`${pathToFileURL(bundlePath).href}?ts=${Date.now()}`);
  const articleRoutes = bundledModule.default.map((article) => ({
    loc: article.canonicalUrl,
    lastmod: article.lastModified,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const latestLastModified =
    articleRoutes[0]?.lastmod ?? new Date().toISOString().slice(0, 10);

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset',
    '  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '  xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    '  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"',
    '  xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd"',
    '>',
    ...baseRoutes.map(
      (route) => [
        '  <url>',
        `    <loc>${route.loc}</loc>`,
        `    <lastmod>${latestLastModified}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        ...(route.alternates ?? []),
        '  </url>',
      ].join('\n'),
    ),
    ...articleRoutes.map(
      (route) => [
        '  <url>',
        `    <loc>${route.loc}</loc>`,
        `    <lastmod>${route.lastmod}</lastmod>`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        '  </url>',
      ].join('\n'),
    ),
    '</urlset>',
    '',
  ].join('\n');

  await writeFile(outputPath, xml, 'utf8');
  console.log(`Wrote sitemap to ${outputPath}`);
} finally {
  await rm(tempDir, { recursive: true, force: true });
}
