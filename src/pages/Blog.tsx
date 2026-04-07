import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, Clock3, Minus, Plus } from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { blogPosts } from '@/content/blogPosts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Blog = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedSlug, setExpandedSlug] = useState<string | null>(blogPosts[0]?.slug ?? null);

  useEffect(() => {
    const slugFromHash = location.hash.replace('#', '');
    if (!slugFromHash) {
      return;
    }

    const matchingArticle = blogPosts.find((post) => post.slug === slugFromHash);
    if (!matchingArticle) {
      return;
    }

    setExpandedSlug(matchingArticle.slug);

    const timer = window.setTimeout(() => {
      const articleElement = document.getElementById(matchingArticle.slug);
      if (articleElement) {
        articleElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  const handleToggleArticle = (slug: string) => {
    const isCurrentlyOpen = expandedSlug === slug;
    const nextSlug = isCurrentlyOpen ? null : slug;

    setExpandedSlug(nextSlug);

    if (nextSlug) {
      navigate(`/blog#${nextSlug}`, { replace: true });
    } else {
      navigate('/blog', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Blog | POLPED"
        description="Articles from Miguel Duque on Dynamics 365, Power Platform, Copilot, and operational improvement across Microsoft-based teams."
        url="https://www.polped.com/blog"
      />
      <Navbar />

      <main className="px-4 pb-16 pt-36 sm:px-6 sm:pt-40 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <section className="mb-14 rounded-[2rem] bg-gradient-hero px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
            <div className="max-w-4xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.26em] text-primary">
                Journal
              </p>
              <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Articles on Microsoft systems, automation, and operational clarity
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
                A collection of practical articles drawn from the kinds of operational questions
                teams ask before implementing or improving Dynamics 365, Power Platform, Business
                Central, and Copilot.
              </p>
            </div>
          </section>

          <section className="space-y-5">
            {blogPosts.map((post) => {
              const isExpanded = expandedSlug === post.slug;

              return (
                <Card
                  key={post.slug}
                  id={post.slug}
                  className={`surface-panel scroll-mt-44 rounded-[2rem] transition-all duration-200 ${
                    isExpanded ? 'surface-panel-strong' : ''
                  }`}
                >
                  <div className="flex h-full flex-col">
                    <CardHeader className="pb-5">
                      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium text-muted-foreground">
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                          {post.tags[0]}
                        </span>
                        <span className="rounded-full border border-border/80 bg-background/80 px-3 py-1 text-muted-foreground">
                          {post.tags[1]}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="size-3.5" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock3 className="size-3.5" />
                          {post.readTime}
                        </span>
                      </div>

                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="max-w-4xl">
                          <button
                            type="button"
                            onClick={() => handleToggleArticle(post.slug)}
                            className="text-left"
                          >
                            <CardTitle className="text-2xl leading-snug text-foreground transition-colors hover:text-primary sm:text-3xl">
                              {post.title}
                            </CardTitle>
                          </button>
                          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                            {post.excerpt}
                          </p>
                        </div>

                        <Button
                          variant="outline"
                          className="w-full justify-between lg:w-auto lg:min-w-[180px]"
                          onClick={() => handleToggleArticle(post.slug)}
                        >
                          {isExpanded ? 'Collapse article' : 'Read article'}
                          {isExpanded ? <Minus /> : <Plus />}
                        </Button>
                      </div>
                    </CardHeader>

                    {isExpanded && (
                      <CardContent className="pt-0">
                        <div className="grid gap-8 border-t border-border/80 pt-8 lg:grid-cols-[minmax(0,2.1fr)_minmax(260px,0.9fr)]">
                          <article className="space-y-8">
                            <div className="space-y-4">
                              {post.introduction.map((paragraph) => (
                                <p
                                  key={paragraph}
                                  className="text-base leading-8 text-muted-foreground"
                                >
                                  {paragraph}
                                </p>
                              ))}
                            </div>

                            {post.sections.map((section) => (
                              <section key={section.heading} className="space-y-4">
                                <h2 className="text-2xl font-semibold text-foreground">
                                  {section.heading}
                                </h2>

                                {section.paragraphs.map((paragraph) => (
                                  <p
                                    key={paragraph}
                                    className="text-base leading-8 text-muted-foreground"
                                  >
                                    {paragraph}
                                  </p>
                                ))}

                                {section.bullets && (
                                  <ul className="space-y-3">
                                    {section.bullets.map((bullet) => (
                                      <li
                                        key={bullet}
                                        className="flex items-start gap-3 text-base leading-7 text-muted-foreground"
                                      >
                                        <span className="mt-2 size-2 rounded-full bg-primary/70" />
                                        <span>{bullet}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </section>
                            ))}
                          </article>

                          <aside className="space-y-5">
                            <div className="surface-panel rounded-3xl p-5">
                              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                                Article Summary
                              </p>
                              <p className="mt-4 text-base leading-7 text-foreground">
                                {post.takeaway}
                              </p>
                            </div>

                            <div className="surface-panel rounded-3xl p-5">
                              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                                Written by
                              </p>
                              <p className="mt-4 text-lg font-semibold text-foreground">
                                {post.author}
                              </p>
                              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                Consulting on Microsoft business applications, automation design,
                                and operational improvement.
                              </p>
                            </div>

                            <div className="surface-panel rounded-3xl p-5">
                              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                                Next step
                              </p>
                              <Button asChild className="mt-4 w-full justify-between">
                                <Link to="/#calendly">
                                  Discuss a similar use case
                                  <ArrowRight />
                                </Link>
                              </Button>
                            </div>
                          </aside>
                        </div>
                      </CardContent>
                    )}
                  </div>
                </Card>
              );
            })}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
