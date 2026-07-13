import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import BlogCard from '@/blog/components/BlogCard';
import { latestBlogArticles } from '@/blog/data';
import { Button } from '@/components/ui/button';

const homepageRecentArticles = latestBlogArticles.slice(0, 3);

const BlogSection = () => {
  return (
    <section id="blog" className="scroll-mt-32 bg-secondary/30 px-4 py-16 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-primary">
              From the Blog
            </p>
            <h2 className="text-2xl font-bold text-foreground sm:text-4xl md:text-5xl">
              Three latest articles from the blog
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              The homepage mirrors the latest public posts. The full archive, search, filters and
              topic hubs live on the dedicated blog page.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="h-auto w-full justify-between whitespace-normal px-4 py-3 text-left leading-6 md:w-auto"
          >
            <Link to="/blog">
              Open the blog
              <ArrowRight />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {homepageRecentArticles.map((article, index) => (
            <BlogCard
              key={article.slug}
              article={article}
              className={index === 2 ? 'md:col-span-2 xl:col-span-1' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
