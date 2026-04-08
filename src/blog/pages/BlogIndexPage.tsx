import { startTransition, useDeferredValue, useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

import BlogCard from '@/blog/components/BlogCard';
import CategoryPill from '@/blog/components/CategoryPill';
import { blogCategories, blogSearchIndex, featuredBlogArticles, latestBlogArticles } from '@/blog/data';
import { normalizeSearchText } from '@/blog/utils/slug';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

const ARTICLES_PER_PAGE = 6;
const MAX_VISIBLE_PAGE_NUMBERS = 5;

const buildVisiblePagination = (currentPage: number, totalPages: number) => {
  if (totalPages <= MAX_VISIBLE_PAGE_NUMBERS) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const interiorSlots = MAX_VISIBLE_PAGE_NUMBERS - 2;
  const halfWindow = Math.floor(interiorSlots / 2);
  let start = Math.max(2, currentPage - halfWindow);
  let end = start + interiorSlots - 1;

  if (end > totalPages - 1) {
    end = totalPages - 1;
    start = end - interiorSlots + 1;
  }

  const items: Array<number | 'ellipsis-left' | 'ellipsis-right'> = [1];

  if (start > 2) {
    items.push('ellipsis-left');
  }

  for (let pageNumber = start; pageNumber <= end; pageNumber += 1) {
    items.push(pageNumber);
  }

  if (end < totalPages - 1) {
    items.push('ellipsis-right');
  }

  items.push(totalPages);

  return items;
};

const BlogIndexPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const query = searchParams.get('q') ?? '';
  const activeCategory = searchParams.get('category') ?? 'all';
  const deferredQuery = useDeferredValue(normalizeSearchText(query.trim()));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    setPage(1);
  }, [activeCategory, deferredQuery]);

  const filteredFeaturedArticles = featuredBlogArticles.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.categorySlug === activeCategory;
    const searchEntry = blogSearchIndex.find((entry) => entry.slug === article.slug);
    const matchesQuery =
      deferredQuery.length === 0 || searchEntry?.haystack.includes(deferredQuery) === true;

    return matchesCategory && matchesQuery;
  });

  const filteredLatestArticles = latestBlogArticles.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.categorySlug === activeCategory;
    const searchEntry = blogSearchIndex.find((entry) => entry.slug === article.slug);
    const matchesQuery =
      deferredQuery.length === 0 || searchEntry?.haystack.includes(deferredQuery) === true;

    return matchesCategory && matchesQuery;
  });

  const totalResults = filteredFeaturedArticles.length + filteredLatestArticles.length;
  const totalPages = Math.max(1, Math.ceil(filteredLatestArticles.length / ARTICLES_PER_PAGE));
  const visiblePagination = buildVisiblePagination(page, totalPages);

  useEffect(() => {
    if (page > totalPages) {
      setPage(1);
    }
  }, [page, totalPages]);

  const paginatedLatestArticles = filteredLatestArticles.slice(
    (page - 1) * ARTICLES_PER_PAGE,
    page * ARTICLES_PER_PAGE,
  );

  const handleCategoryChange = (categorySlug: string) => {
    startTransition(() => {
      setPage(1);
      const nextParams = new URLSearchParams(searchParams);

      if (categorySlug === 'all') {
        nextParams.delete('category');
      } else {
        nextParams.set('category', categorySlug);
      }

      setSearchParams(nextParams, { replace: true });
    });
  };

  const handleQueryChange = (value: string) => {
    startTransition(() => {
      setPage(1);
      const nextParams = new URLSearchParams(searchParams);
      const trimmedValue = value.trim();

      if (trimmedValue) {
        nextParams.set('q', value);
      } else {
        nextParams.delete('q');
      }

      setSearchParams(nextParams, { replace: true });
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Polped Blog | Automation, Dynamics 365 and Power Platform"
        description="Practical Polped articles on Dynamics 365, Power Platform, Power Automate, Azure integrations and business process automation for B2B teams."
        url="https://www.polped.com/blog"
      />
      <Navbar />

      <main className="px-4 pb-16 pt-32 sm:px-6 sm:pt-36 lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-7xl space-y-8 sm:space-y-10">
          <section className="surface-panel-strong rounded-[1.75rem] bg-gradient-hero px-5 py-8 sm:px-10 sm:py-12">
            <div className="max-w-4xl space-y-5">
              <h1 className="break-words text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Polped Blog
              </h1>
              <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
                Practical articles on automation, Microsoft Dynamics 365, Power Platform and
                process integration for B2B teams that need to operate with more clarity.
              </p>
            </div>
          </section>

          <section className="surface-panel rounded-[1.75rem] px-4 py-5 sm:px-7 sm:py-6">
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <label className="relative block">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(event) => handleQueryChange(event.target.value)}
                  placeholder="Pesquisar por tema, tecnologia ou problema operacional"
                  className="h-12 rounded-full border-border/80 bg-background/80 pl-11"
                />
              </label>

              <div className="flex flex-wrap items-stretch gap-2 sm:items-center">
                <CategoryPill
                  label="Todos"
                  active={activeCategory === 'all'}
                  onClick={() => handleCategoryChange('all')}
                />
                {blogCategories.map((category) => (
                  <CategoryPill
                    key={category.slug}
                    label={category.name}
                    active={activeCategory === category.slug}
                    onClick={() => handleCategoryChange(category.slug)}
                  />
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {totalResults} artigo{totalResults === 1 ? '' : 's'} encontrado
              {activeCategory !== 'all' ? `s em ${blogCategories.find((item) => item.slug === activeCategory)?.name}` : ''}
              {deferredQuery ? ` para "${query.trim()}"` : ''}.
            </p>
          </section>

          {filteredFeaturedArticles.length > 0 && (
            <section className="space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                    Em destaque
                  </p>
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    Artigos em destaque
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                {filteredFeaturedArticles.map((article) => (
                  <BlogCard key={article.slug} article={article} />
                ))}
              </div>
            </section>
          )}

          <section id="blog-archive" className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                Arquivo editorial
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Artigos mais recentes
              </h2>
            </div>

            {paginatedLatestArticles.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {paginatedLatestArticles.map((article) => (
                    <BlogCard key={article.slug} article={article} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination className="pt-2 sm:pt-4">
                    <PaginationContent className="gap-1 sm:gap-2">
                      <PaginationItem>
                        <PaginationPrevious
                          href="#blog-archive"
                          aria-disabled={page === 1}
                          className={
                            page === 1
                              ? 'pointer-events-none h-9 px-2 opacity-50 sm:h-10 sm:px-3'
                              : 'cursor-pointer h-9 px-2 sm:h-10 sm:px-3'
                          }
                          onClick={(event) => {
                            event.preventDefault();
                            if (page > 1) setPage(page - 1);
                          }}
                        />
                      </PaginationItem>

                      {visiblePagination.map((item) => (
                        <PaginationItem key={item}>
                          {typeof item === 'number' ? (
                            <PaginationLink
                              href="#blog-archive"
                              isActive={item === page}
                              className="h-9 min-w-9 px-0 text-xs sm:h-10 sm:min-w-10 sm:text-sm cursor-pointer"
                              onClick={(event) => {
                                event.preventDefault();
                                setPage(item);
                              }}
                            >
                              {item}
                            </PaginationLink>
                          ) : (
                            <PaginationEllipsis />
                          )}
                        </PaginationItem>
                      ))}

                      <PaginationItem>
                        <PaginationNext
                          href="#blog-archive"
                          aria-disabled={page === totalPages}
                          className={
                            page === totalPages
                              ? 'pointer-events-none h-9 px-2 opacity-50 sm:h-10 sm:px-3'
                              : 'cursor-pointer h-9 px-2 sm:h-10 sm:px-3'
                          }
                          onClick={(event) => {
                            event.preventDefault();
                            if (page < totalPages) setPage(page + 1);
                          }}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                )}
              </>
            ) : (
              <div className="surface-panel rounded-[1.75rem] px-6 py-10 text-center">
                <h3 className="text-2xl font-semibold text-foreground">Sem resultados para já</h3>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  Ajuste a pesquisa ou remova alguns filtros para explorar o arquivo completo.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogIndexPage;
