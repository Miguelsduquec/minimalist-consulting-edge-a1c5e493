import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import CTA from '@/components/CTA';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, LucideIcon } from 'lucide-react';
import { CONTACT_ROUTE } from '@/utils/contact';
import PartnerAvailabilityBadge from '@/components/PartnerAvailabilityBadge';
import GradientHeadline from '@/components/GradientHeadline';
import { absoluteUrl, localizePath, useLang } from '@/i18n';

export type DynamicsLandingContent = {
  title: string;
  seoTitle: string;
  description: string;
  keywords: string;
  headlineLead: string;
  headlineAccent: string;
  subheadline: string;
  intro: string;
  primaryCtaLabel: string;
  highlights: string[];
  sectionTitle: string;
  bodyParagraphs: string[];
  detailTitle: string;
  detailItems: string[];
  serviceName: string;
  serviceType: string;
};

type DynamicsLandingPageProps = {
  /** Path without language prefix, e.g. "/crm". */
  path: string;
  detailIcon: LucideIcon;
  en: DynamicsLandingContent;
  pt: DynamicsLandingContent;
};

const DynamicsLandingPage = ({ path, detailIcon: DetailIcon, en, pt }: DynamicsLandingPageProps) => {
  const lang = useLang();
  const pageUrl = absoluteUrl(path, lang);
  const {
  title,
  seoTitle,
  description,
  keywords,
  headlineLead,
  headlineAccent,
  subheadline,
  intro,
  primaryCtaLabel,
  highlights,
  sectionTitle,
  bodyParagraphs,
  detailTitle,
  detailItems,
  serviceName,
  serviceType,
  } = lang === 'pt' ? pt : en;
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: seoTitle,
      description,
      isPartOf: {
        '@id': 'https://www.polped.com/#website',
      },
      about: {
        '@type': 'Service',
        name: serviceName,
        provider: {
          '@id': 'https://www.polped.com/#organization',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: serviceName,
      description,
      serviceType,
      url: pageUrl,
      provider: {
        '@id': 'https://www.polped.com/#organization',
      },
      areaServed: ['Portugal', 'Europe', 'United Kingdom', 'United States'],
      inLanguage: lang === 'pt' ? 'pt-PT' : 'en',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={seoTitle}
        description={description}
        url={pageUrl}
        canonicalUrl={pageUrl}
        keywords={keywords}
        structuredData={structuredData}
        path={path}
      />
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-gradient-hero px-3 pb-12 pt-28 sm:px-6 sm:pb-24 sm:pt-32 lg:px-8 lg:pt-28">
          <div className="absolute left-[-6rem] top-16 size-72 rounded-full bg-primary/12 blur-3xl" />
          <div className="absolute bottom-[-8rem] right-[-5rem] size-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/50" />
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground)) 1px, transparent 0)',
              backgroundSize: '40px 40px',
            }}
          />
          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center sm:mx-0 sm:text-left">
              <PartnerAvailabilityBadge />
              <GradientHeadline lead={headlineLead} accent={headlineAccent} />
              <p className="mx-auto mb-3 max-w-[22rem] px-2 text-[clamp(1.1rem,4.4vw,1.45rem)] leading-relaxed text-muted-foreground min-[390px]:max-w-[23rem] min-[430px]:max-w-[25rem] sm:mb-4 sm:max-w-3xl sm:px-0 sm:text-lg md:text-xl">
                {subheadline}
              </p>
              <p className="mx-auto max-w-[20.5rem] px-2 text-[0.95rem] text-muted-foreground/80 min-[390px]:max-w-[22rem] min-[390px]:text-base min-[430px]:max-w-[24rem] sm:max-w-2xl sm:px-0 md:text-lg">
                {intro}
              </p>

              <div className="mx-auto mt-8 flex w-full max-w-[21rem] flex-col items-stretch justify-center gap-3 px-1 min-[390px]:max-w-[22rem] min-[430px]:max-w-[24rem] sm:mx-0 sm:max-w-none sm:flex-row sm:items-center sm:gap-4 sm:px-0">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-lg px-4 py-4 text-sm font-medium leading-tight shadow-lg transition-all hover:-translate-y-0.5 min-[390px]:text-base sm:w-auto sm:px-6 sm:py-5 md:px-8 md:py-6 md:text-lg"
                >
                  <Link to={localizePath(CONTACT_ROUTE, lang)}>
                    <span className="whitespace-normal sm:whitespace-nowrap">{primaryCtaLabel}</span>
                    <ArrowRight className="ml-2 h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="px-3 py-12 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
            {highlights.map((item) => (
              <Card key={item} className="surface-panel border-border/70">
                <CardContent className="flex items-start gap-3 p-6">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <p className="text-sm leading-6 text-muted-foreground sm:text-base">{item}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-secondary/35 px-3 py-12 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-foreground sm:text-4xl">
                {sectionTitle}
              </h2>
              <div className="space-y-4 text-muted-foreground">
                {bodyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <Card className="surface-panel border-border/70">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <DetailIcon className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">{detailTitle}</h3>
                </div>
                <ul className="space-y-3 text-sm leading-6 text-muted-foreground sm:text-base">
                  {detailItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="pt-4 sm:pt-6">
          <CTA />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DynamicsLandingPage;
