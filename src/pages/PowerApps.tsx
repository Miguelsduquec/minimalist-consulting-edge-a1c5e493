import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import CTA from '@/components/CTA';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, LayoutDashboard } from 'lucide-react';
import { CONTACT_ROUTE } from '@/utils/contact';
import PartnerAvailabilityBadge from '@/components/PartnerAvailabilityBadge';
import GradientHeadline from '@/components/GradientHeadline';

const PowerApps = () => {
  const pageUrl = 'https://www.polped.com/powerapps';
  const title = 'Custom Power Apps | POLPED';
  const description = 'Bespoke low-code applications tailored to your business logic with Microsoft Power Apps, Dataverse, and governed delivery.';

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      description,
      isPartOf: {
        '@id': 'https://www.polped.com/#website',
      },
      about: {
        '@type': 'Service',
        name: 'Custom Power Apps',
        provider: {
          '@id': 'https://www.polped.com/#organization',
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: 'Custom Power Apps',
      description,
      serviceType: 'Power Apps consulting and delivery',
      url: pageUrl,
      provider: {
        '@id': 'https://www.polped.com/#organization',
      },
      areaServed: ['Portugal', 'Europe', 'United Kingdom', 'United States'],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={title}
        description={description}
        url={pageUrl}
        canonicalUrl={pageUrl}
        keywords="custom power apps, microsoft power apps consulting, bespoke low-code applications, dataverse consulting, power platform partner"
        structuredData={structuredData}
      />
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-gradient-hero px-3 pb-12 pt-[11.75rem] min-[390px]:pt-[12.5rem] min-[430px]:pt-[13rem] sm:px-6 sm:pb-24 sm:pt-[13.5rem] lg:px-8 lg:pt-28">
          <div className="absolute left-[-5rem] top-14 size-72 rounded-full bg-primary/12 blur-3xl" />
          <div className="absolute bottom-[-7rem] right-[-4rem] size-80 rounded-full bg-accent/10 blur-3xl" />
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
              <GradientHeadline lead="Bespoke low-code" accent="applications." />
              <p className="mx-auto mb-3 max-w-[22rem] px-2 text-[clamp(1.1rem,4.4vw,1.45rem)] leading-relaxed text-muted-foreground min-[390px]:max-w-[23rem] min-[430px]:max-w-[25rem] sm:mb-4 sm:max-w-3xl sm:px-0 sm:text-lg md:text-xl">
                Tailored to your business logic.
              </p>
              <p className="mx-auto max-w-[20.5rem] px-2 text-[0.95rem] text-muted-foreground/80 min-[390px]:max-w-[22rem] min-[390px]:text-base min-[430px]:max-w-[24rem] sm:max-w-2xl sm:px-0 md:text-lg">
                POLPED designs Power Apps solutions that fit how your teams actually work, with
                clear governance, strong Dataverse foundations, and integration patterns that scale.
              </p>

              <div className="mx-auto mt-8 flex w-full max-w-[21rem] flex-col items-stretch justify-center gap-3 px-1 min-[390px]:max-w-[22rem] min-[430px]:max-w-[24rem] sm:mx-0 sm:max-w-none sm:flex-row sm:items-center sm:gap-4 sm:px-0">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-lg px-4 py-4 text-sm font-medium leading-tight shadow-lg transition-all hover:-translate-y-0.5 min-[390px]:text-base sm:w-auto sm:px-6 sm:py-5 md:px-8 md:py-6 md:text-lg"
                >
                  <Link to={CONTACT_ROUTE}>
                    <span className="whitespace-normal sm:whitespace-nowrap">Discuss your app</span>
                    <ArrowRight className="ml-2 h-4 w-4 flex-shrink-0 sm:h-5 sm:w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="px-3 py-12 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
            {[
              'Canvas and model-driven apps designed around real business processes',
              'Dataverse architecture, security roles, and environment governance',
              'Integration with Microsoft 365, Dynamics 365, and external systems',
            ].map((item) => (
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
                What we typically deliver
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Custom Power Apps projects often start with fragmented spreadsheets, email-based
                  approvals, or disconnected line-of-business tools. We replace that patchwork with
                  governed apps that support operations without creating more maintenance overhead.
                </p>
                <p>
                  Typical use cases include field data capture, service request handling, internal
                  portals, approval workspaces, and operational applications built on Dataverse.
                </p>
              </div>
            </div>

            <Card className="surface-panel border-border/70">
              <CardContent className="p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <LayoutDashboard className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">Delivery focus</h3>
                </div>
                <ul className="space-y-3 text-sm leading-6 text-muted-foreground sm:text-base">
                  <li>Discovery workshops aligned to business rules and user journeys</li>
                  <li>App architecture that stays maintainable after go-live</li>
                  <li>Security and environment design suited to enterprise operations</li>
                  <li>Rollout support, training, and phased adoption planning</li>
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

export default PowerApps;
