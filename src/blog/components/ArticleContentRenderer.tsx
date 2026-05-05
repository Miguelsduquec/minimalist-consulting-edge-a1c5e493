import { Link } from 'react-router-dom';

import CTAInline from '@/blog/components/CTAInline';
import type { BlogArticle, BlogContentBlock } from '@/blog/types';
import { getBlogUiCopy } from '@/blog/utils/copy';
import { Button } from '@/components/ui/button';
import { isLegacyContactHref, normalizeContactHref } from '@/utils/contact';

type ArticleContentRendererProps = {
  article: BlogArticle;
  skipFirstIntro?: boolean;
};

const renderBlock = (block: BlogContentBlock, index: number, article: BlogArticle) => {
  switch (block.type) {
    case 'section':
      return (
        <section
          key={`${block.anchor}-${index}`}
          id={block.anchor}
          className="scroll-mt-32 space-y-3 sm:space-y-4"
        >
          <h2 className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {block.heading}
          </h2>
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>
      );

    case 'subsection':
      return (
        <div
          key={`${block.anchor}-${index}`}
          id={block.anchor}
          className="scroll-mt-32 space-y-3 sm:space-y-4"
        >
          <h3 className="break-words text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {block.heading}
          </h3>
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      );

    case 'bulletList':
      return (
        <section key={`bullets-${index}`} className="space-y-3 sm:space-y-4">
          {block.title && (
            <h3 className="break-words text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {block.title}
            </h3>
          )}
          <ul className="space-y-3">
            {block.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-7 text-muted-foreground">
                <span className="mt-2 size-2.5 rounded-full bg-primary/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      );

    case 'numberedList':
      return (
        <section key={`numbered-${index}`} className="space-y-3 sm:space-y-4">
          {block.title && (
            <h3 className="break-words text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {block.title}
            </h3>
          )}
          <ol className="space-y-3">
            {block.items.map((item, itemIndex) => (
              <li key={item} className="flex items-start gap-4 text-base leading-7 text-muted-foreground">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {itemIndex + 1}
                </span>
                <span className="pt-0.5">{item}</span>
              </li>
            ))}
          </ol>
        </section>
      );

    case 'callout':
      return (
        <section
          key={`callout-${index}`}
          className={`rounded-[1.5rem] border px-4 py-4 sm:px-6 sm:py-5 ${
            block.tone === 'info'
              ? 'border-primary/20 bg-primary/5'
              : 'border-accent/20 bg-accent/5'
          }`}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {block.title}
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">{block.content}</p>
        </section>
      );

    case 'comparisonTable':
      return (
        <section key={`table-${index}`} className="space-y-3 sm:space-y-4">
          <h3 className="break-words text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {block.title}
          </h3>
          <div className="overflow-x-auto rounded-[1.5rem] border border-border/80 bg-background/80">
            <table className="min-w-full divide-y divide-border/70 text-left">
              <thead className="bg-secondary/50">
                <tr>
                  {block.table.columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-4 py-3 text-sm font-semibold text-foreground sm:px-5"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {block.table.rows.map((row, rowIndex) => (
                  <tr key={`${row[0]}-${rowIndex}`}>
                    {row.map((cell) => (
                      <td key={cell} className="px-4 py-3 text-sm leading-7 text-muted-foreground sm:px-5">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      );

    case 'ctaBlock':
      return (
        <CTAInline
          key={`cta-${index}`}
          title={block.title}
          description={block.description}
          buttonLabel={block.buttonLabel}
          buttonHref={block.buttonHref}
          variant={article.ctaVariant}
        />
      );

    case 'conclusion':
      return (
        <section
          key={`${block.anchor}-${index}`}
          id={block.anchor}
          className="scroll-mt-32 space-y-3 sm:space-y-4"
        >
          <h2 className="break-words text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {block.heading}
          </h2>
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>
      );

    case 'intro':
      return (
        <section key={`intro-${index}`} className="space-y-3 sm:space-y-4">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>
      );

    default:
      return null;
  }
};

const ArticleContentRenderer = ({
  article,
  skipFirstIntro = false,
}: ArticleContentRendererProps) => {
  let skippedIntro = false;
  const copy = getBlogUiCopy(article.language);

  const visibleBlocks = article.body.filter((block) => {
    if (!skipFirstIntro || block.type !== 'intro' || skippedIntro) {
      return true;
    }

    skippedIntro = true;
    return false;
  });

  return (
    <div className="space-y-8 sm:space-y-10">
      {visibleBlocks.map((block, index) => renderBlock(block, index, article))}

      <section className="space-y-3 sm:space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {copy.usefulLinks}
        </h2>
        <div className="flex flex-wrap gap-3">
          {article.internalLinks.map((link) => (
            <Button
              key={link.href}
              asChild
              variant="outline"
              className="h-auto max-w-full justify-between whitespace-normal px-4 py-3 text-left leading-6"
            >
              <Link to={normalizeContactHref(link.href)}>
                {isLegacyContactHref(link.href) && /book|call|discovery/i.test(link.label)
                  ? 'Contact Polped'
                  : link.label}
              </Link>
            </Button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ArticleContentRenderer;
