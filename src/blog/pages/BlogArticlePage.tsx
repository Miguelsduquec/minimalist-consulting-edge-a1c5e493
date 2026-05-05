import { ArrowRight } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';

import ArticleContentRenderer from '@/blog/components/ArticleContentRenderer';
import ArticleHero from '@/blog/components/ArticleHero';
import ArticleTOC from '@/blog/components/ArticleTOC';
import CTAInline from '@/blog/components/CTAInline';
import FAQSection from '@/blog/components/FAQSection';
import JsonLd from '@/blog/components/JsonLd';
import RelatedArticles from '@/blog/components/RelatedArticles';
import {
  getArticleReadingTime,
  getBlogArticleBySlug,
  getRelatedArticles,
} from '@/blog/data';
import { buildArticleJsonLd } from '@/blog/seo/articleJsonLd';
import { buildBreadcrumbJsonLd } from '@/blog/seo/breadcrumbJsonLd';
import { buildFaqJsonLd } from '@/blog/seo/faqJsonLd';
import type { BlogContentBlock } from '@/blog/types';
import { getBlogUiCopy } from '@/blog/utils/copy';
import { toIsoDateTime } from '@/blog/utils/dates';
import { sanitizeMetadata } from '@/blog/utils/metadata';
import {
  buildBlogArticlePath,
  buildBlogCategoryPath,
  buildBlogIndexPath,
} from '@/blog/utils/paths';
import { extractTocItems } from '@/blog/utils/toc';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { CONTACT_ROUTE } from '@/utils/contact';
import NotFound from '@/pages/NotFound';

const findIntroParagraphs = (blocks: BlogContentBlock[]) =>
  blocks.find((block) => block.type === 'intro' && block.paragraphs.length > 0)?.paragraphs ?? [];

const BlogArticlePage = () => {
  const { slug, category } = useParams();
  const article = slug ? getBlogArticleBySlug(slug) : undefined;

  if (!article) {
    return <NotFound />;
  }

  const canonicalPath = buildBlogArticlePath(article);

  if (category !== article.categorySlug) {
    return <Navigate to={canonicalPath} replace />;
  }

  const introParagraphs = findIntroParagraphs(article.body);
  const heroIntroParagraph = introParagraphs[0];
  const readingTime = getArticleReadingTime(article);
  const relatedArticles = getRelatedArticles(article, 3);
  const tocItems = article.tableOfContentsEnabled ? extractTocItems(article) : [];
  const pageTitle = `${article.title} | Polped`;
  const copy = getBlogUiCopy(article.language);
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: buildBlogIndexPath() },
    { label: article.category, href: buildBlogCategoryPath(article.categorySlug) },
    { label: article.title },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={pageTitle}
        description={sanitizeMetadata(article.metaDescription, 160)}
        keywords={[article.primaryKeyword, ...article.secondaryKeywords, ...article.tags].join(', ')}
        image={article.ogImage}
        imageAlt={article.coverImageAlt}
        url={article.canonicalUrl}
        canonicalUrl={article.canonicalUrl}
        type="article"
        robots="index,follow"
        author={article.authorName}
        publishedTime={toIsoDateTime(article.publishedAt)}
        modifiedTime={toIsoDateTime(article.updatedAt ?? article.publishedAt)}
        section={article.category}
        tags={article.tags}
        language={article.language}
        includeDefaultStructuredData={false}
      />
      <JsonLd data={buildArticleJsonLd(article)} />
      {article.faq.length > 0 && <JsonLd data={buildFaqJsonLd(article.faq)} />}
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', url: 'https://www.polped.com/' },
          { name: 'Blog', url: 'https://www.polped.com/blog' },
          { name: article.category, url: `https://www.polped.com${buildBlogCategoryPath(article.categorySlug)}` },
          { name: article.title, url: article.canonicalUrl },
        ])}
      />

      <Navbar />

      <main className="px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-7xl">
          <article className="space-y-8 sm:space-y-10">
            <header>
              <ArticleHero
                article={article}
                breadcrumbs={breadcrumbItems}
                readingTime={readingTime}
                introParagraph={heroIntroParagraph}
              />
            </header>

            <div className="grid gap-8 lg:gap-10 xl:grid-cols-[minmax(0,1fr)_320px]">
              <div className="min-w-0 space-y-10">
                {tocItems.length > 0 && (
                  <div className="xl:hidden">
                    <ArticleTOC items={tocItems} language={article.language} />
                  </div>
                )}

                <ArticleContentRenderer article={article} skipFirstIntro />
                <FAQSection faq={article.faq} language={article.language} />
                <RelatedArticles articles={relatedArticles} language={article.language} />
              </div>

              <aside className="hidden xl:block">
                <div className="sticky top-32 space-y-5">
                  <ArticleTOC items={tocItems} language={article.language} />

                  <div className="surface-panel rounded-[1.75rem] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                      {copy.audienceTitle}
                    </p>
                    <p className="mt-4 text-base leading-7 text-muted-foreground">
                      {article.audience}
                    </p>
                    <Button asChild className="mt-5 w-full justify-between">
                      <Link to={CONTACT_ROUTE}>
                        Contact Polped
                        <ArrowRight />
                      </Link>
                    </Button>
                  </div>

                  <CTAInline
                    title="Need help applying this in your operation?"
                    description="Polped turns these ideas into concrete initiatives with process design, implementation and integration."
                    buttonLabel="Contact Polped"
                    buttonHref={CONTACT_ROUTE}
                    variant={article.ctaVariant}
                  />
                </div>
              </aside>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogArticlePage;
