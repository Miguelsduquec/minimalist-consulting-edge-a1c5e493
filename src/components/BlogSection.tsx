import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock3 } from 'lucide-react';

import { featuredBlogPosts } from '@/content/blogPosts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const BlogSection = () => {
  return (
    <section id="blog" className="bg-secondary/30 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-primary">
              From the Blog
            </p>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
              Three recent articles from the journal
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              The full article library lives on the blog page. Here on the landing page we keep a
              smaller editorial selection.
            </p>
          </div>

          <Button asChild variant="outline" className="w-full justify-between md:w-auto">
            <Link to="/blog">
              Open the blog
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredBlogPosts.map((post, index) => (
            <Card
              key={post.slug}
              className={`surface-panel h-full transition-transform duration-200 hover:-translate-y-1 ${
                index === 2 ? 'md:col-span-2 xl:col-span-1' : ''
              }`}
            >
              <div className="flex h-full flex-col">
                <CardHeader className="pb-4">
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
                  <Link to={`/blog#${post.slug}`} className="block">
                    <CardTitle className="text-xl leading-snug text-foreground transition-colors hover:text-primary sm:text-2xl">
                      {post.title}
                    </CardTitle>
                  </Link>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col">
                  <p className="mb-6 text-sm leading-6 text-muted-foreground sm:text-base">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/80 pt-5">
                    <span className="text-sm font-medium text-foreground">{post.author}</span>
                    <Button asChild variant="ghost" className="px-0">
                      <Link to={`/blog#${post.slug}`}>
                        Read article
                        <ArrowRight />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
