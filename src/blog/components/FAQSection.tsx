import type { BlogArticle, BlogFaqItem } from '@/blog/types';
import { getBlogUiCopy } from '@/blog/utils/copy';

type FAQSectionProps = {
  faq: BlogFaqItem[];
  language?: BlogArticle['language'];
};

const FAQSection = ({ faq, language = 'pt-PT' }: FAQSectionProps) => {
  if (faq.length === 0) {
    return null;
  }

  const copy = getBlogUiCopy(language);

  return (
    <section className="scroll-mt-32 space-y-5 sm:space-y-6" id="faq">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">FAQ</p>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {copy.faqTitle}
        </h2>
      </div>

      <div className="space-y-4">
        {faq.map((item) => (
          <article
            key={item.question}
            className="surface-panel rounded-[1.5rem] border border-border/80 px-5 py-4 sm:px-7 sm:py-5"
          >
            <h3 className="break-words text-lg font-semibold leading-snug text-foreground sm:text-xl">
              {item.question}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
