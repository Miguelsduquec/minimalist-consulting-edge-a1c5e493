/**
 * Post-build step: writes a static HTML file per page and language (dist/crm/index.html,
 * dist/pt/crm/index.html, ...) with the right <html lang>, title, description, canonical,
 * hreflang and social tags already in the HTML.
 *
 * The site is a single-page app, so without this every URL is served the same English
 * index.html head and search engines may show English titles/descriptions for every page,
 * including the Portuguese ones. The React app still takes over in the browser as before.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const pagesDir = path.join(root, 'src/pages');
const siteUrl = 'https://www.polped.com';

const homeMeta = {
  en: {
    title: 'POLPED | Microsoft Dynamics 365 & Intelligent Automation Consulting',
    description:
      'Microsoft Dynamics 365 and Intelligent Automation consulting for B2B operations. Polped designs scalable solutions across Power Platform, Power Automate, Azure integrations and process automation.',
  },
  pt: {
    title: 'POLPED | Consultoria Microsoft Dynamics 365 e Copilot Studio',
    description:
      'Consultoria em Microsoft Dynamics 365, Copilot Studio e automação para empresas. A Polped implementa, desenvolve e dá suporte a soluções Dynamics 365, Power Platform e Power Automate.',
  },
};

const fixedPages = {
  '/': homeMeta,
  '/contact': {
    en: {
      title: 'Contact Polped | Microsoft Dynamics 365 & Automation Consulting',
      description:
        'Contact Polped to discuss Microsoft Dynamics 365, Power Platform, Power Automate and intelligent automation projects.',
    },
    pt: {
      title: 'Contactar a Polped | Consultoria Microsoft Dynamics 365 e Automação',
      description:
        'Fale com a Polped sobre projetos de Microsoft Dynamics 365, Power Platform, Power Automate e automação inteligente.',
    },
  },
  '/privacy': {
    en: { title: 'Privacy Policy | POLPED', description: homeMeta.en.description },
    pt: { title: 'Política de Privacidade | POLPED', description: homeMeta.pt.description },
  },
  '/terms': {
    en: { title: 'Terms of Service | POLPED', description: homeMeta.en.description },
    pt: { title: 'Termos de Serviço | POLPED', description: homeMeta.pt.description },
  },
};

/** Reads seoTitle/description for both languages from a DynamicsLandingPage-based page. */
const readLandingPage = (file) => {
  const source = fs.readFileSync(path.join(pagesDir, file), 'utf8');
  const pagePath = source.match(/\n\s*path="([^"]+)"/)?.[1];
  const enStart = source.indexOf('en={{');
  const ptStart = source.indexOf('pt={{');
  if (!pagePath || enStart === -1 || ptStart === -1) return null;

  const pick = (block) => ({
    title: JSON.parse(block.match(/seoTitle: ("(?:[^"\\]|\\.)*")/)[1]),
    description: JSON.parse(block.match(/description: ("(?:[^"\\]|\\.)*")/)[1]),
  });

  return {
    path: pagePath,
    meta: { en: pick(source.slice(enStart, ptStart)), pt: pick(source.slice(ptStart)) },
  };
};

const landingPages = fs
  .readdirSync(pagesDir)
  .filter((file) => file.endsWith('.tsx'))
  .map(readLandingPage)
  .filter(Boolean);

const pages = { ...fixedPages };
for (const page of landingPages) pages[page.path] = page.meta;

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const urlFor = (pagePath, lang) => {
  if (lang === 'en') return pagePath === '/' ? `${siteUrl}/` : `${siteUrl}${pagePath}`;
  return pagePath === '/' ? `${siteUrl}/pt` : `${siteUrl}/pt${pagePath}`;
};

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const setMeta = (html, attr, key, value) => {
  const pattern = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`);
  return pattern.test(html) ? html.replace(pattern, `$1${escapeHtml(value)}$2`) : html;
};

const render = (pagePath, lang) => {
  const { title, description } = pages[pagePath][lang];
  const url = urlFor(pagePath, lang);
  let html = template;

  html = html.replace(/<html lang="[^"]*">/, `<html lang="${lang === 'pt' ? 'pt-PT' : 'en'}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  for (const [attr, key, value] of [
    ['name', 'title', title],
    ['name', 'description', description],
    ['property', 'og:url', url],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:locale', lang === 'pt' ? 'pt_PT' : 'en_GB'],
    ['name', 'twitter:url', url],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
  ]) {
    html = setMeta(html, attr, key, value);
  }

  const links = [
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${urlFor(pagePath, 'en')}" />`,
    `<link rel="alternate" hreflang="pt-PT" href="${urlFor(pagePath, 'pt')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${urlFor(pagePath, 'en')}" />`,
  ].join('\n    ');
  return html.replace('</head>', `    ${links}\n  </head>`);
};

let written = 0;
for (const pagePath of Object.keys(pages)) {
  for (const lang of ['en', 'pt']) {
    // dist/index.html is also the fallback for every other URL (blog, 404), so it keeps
    // the generic head; the app sets the canonical tag for those pages in the browser.
    if (pagePath === '/' && lang === 'en') continue;
    const relative = lang === 'pt' ? path.join('pt', pagePath) : pagePath;
    const outFile = path.join(distDir, relative, 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, render(pagePath, lang));
    written += 1;
  }
}

console.log(`prerender-meta: wrote ${written} pages`);
