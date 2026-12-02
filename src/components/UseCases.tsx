import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Zap, Factory } from 'lucide-react';
import { scrollToContactSection } from '@/utils/contact';

const UseCases = () => {
  const caseStudies = [
    {
      icon: Shield,
      industry: "Insurance",
      title: "Intelligent Automation",
      challenge:
        "High-volume, compliance-driven back-office work done by hand, with heavy email traffic, frequent errors and no room to scale at peak times.",
      solution:
        "End-to-end processes orchestrated in Power Automate, desktop automation where data still had to be keyed in, and central monitoring and error handling.",
      results: ["50% less manual work", "50% faster claim resolution", "Claims and documents sorted automatically"],
      cta: "Talk to Polped",
    },
    {
      icon: Zap,
      industry: "Energy & Utilities",
      title: "Dynamics 365 Field Service",
      challenge:
        "Work orders handled manually across several teams, little visibility into field operations and a fragmented system landscape.",
      solution:
        "Dynamics 365 Field Service centralising work orders, automating scheduling and dispatch, tracking assets and inventory, and integrated with internal systems.",
      results: ["Better use of technicians and assets", "Lower operational overhead", "More reliable service"],
      cta: "Discuss your field operation",
    },
    {
      icon: Factory,
      industry: "Industrial / Manufacturing",
      title: "Dynamics 365 Sales",
      challenge:
        "Long B2B sales cycles with poor pipeline visibility, inconsistent processes, low CRM adoption and unreliable forecasts.",
      solution:
        "Dynamics 365 Sales with a standardised pipeline, automated lead and opportunity management, and integration with existing systems.",
      results: ["More accurate forecasting", "Higher CRM adoption", "Faster sales execution"],
      cta: "Discuss your sales operation",
    },
  ];

  return (
    <section id="use-cases" className="scroll-mt-32 bg-secondary/35 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Case Studies
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world implementations delivering measurable business impact across industries
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <Card key={study.title} className="surface-panel flex h-full flex-col overflow-hidden">
              <div className="flex items-center gap-3 border-b border-border/70 bg-secondary/55 p-5 sm:p-6">
                <div className="flex-shrink-0 rounded-lg bg-primary/10 p-2.5 ring-1 ring-primary/10">
                  <study.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-accent sm:text-sm">{study.industry}</p>
                  <h3 className="break-words text-lg font-bold text-foreground sm:text-xl">{study.title}</h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <dl className="space-y-4 text-sm leading-6">
                  <div>
                    <dt className="mb-1 font-semibold text-foreground">Challenge</dt>
                    <dd className="text-muted-foreground">{study.challenge}</dd>
                  </div>
                  <div>
                    <dt className="mb-1 font-semibold text-foreground">What we did</dt>
                    <dd className="text-muted-foreground">{study.solution}</dd>
                  </div>
                </dl>

                <div className="mt-5 rounded-xl border border-accent/20 bg-accent/5 p-4">
                  <p className="mb-2 text-sm font-semibold text-foreground">Results</p>
                  <ul className="flex flex-wrap gap-2">
                    {study.results.map((result) => (
                      <li
                        key={result}
                        className="rounded-full bg-background px-3 py-1 text-xs font-medium text-foreground/85 ring-1 ring-border/70 sm:text-sm"
                      >
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6">
                  <Button
                    className="h-auto w-full justify-between px-4 py-3 text-sm"
                    variant="outline"
                    onClick={() => scrollToContactSection()}
                  >
                    <span className="whitespace-normal text-left">{study.cta}</span>
                    <ArrowRight className="ml-2 h-4 w-4 flex-shrink-0" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
