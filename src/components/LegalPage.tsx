import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { useLang } from '@/i18n';

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  /** Lines shown one per row, e.g. contact details. */
  lines?: string[];
};

export type LegalContent = {
  title: string;
  updated: string;
  sections: LegalSection[];
};

type LegalPageProps = {
  path: string;
  en: LegalContent;
  pt: LegalContent;
};

const LegalPage = ({ path, en, pt }: LegalPageProps) => {
  const content = useLang() === 'pt' ? pt : en;

  return (
    <div className="min-h-screen bg-background">
      <SEOHead title={`${content.title} | POLPED`} path={path} includeDefaultStructuredData={false} />
      <Navbar />
      <div className="px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 text-4xl font-bold text-foreground">{content.title}</h1>
          <p className="mb-6 text-muted-foreground">{content.updated}</p>

          {content.sections.map((section) => (
            <section key={section.heading} className="mb-8">
              <h2 className="mb-4 text-2xl font-semibold text-foreground">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mb-4 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {section.items ? (
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.lines ? (
                <p className="text-muted-foreground">
                  {section.lines.map((line, index) => (
                    <React.Fragment key={line}>
                      {index > 0 ? <br /> : null}
                      {line}
                    </React.Fragment>
                  ))}
                </p>
              ) : null}
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default LegalPage;
