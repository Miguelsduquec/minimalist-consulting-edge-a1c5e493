import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Zap, Factory } from 'lucide-react';

const UseCases = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const caseStudies = [
    {
      icon: Shield,
      industry: "Insurance Industry",
      title: "Intelligent Automation",
      context: "Large organization in the insurance sector with high-volume, compliance-driven back-office operations.",
      challenge: [
        "Repetitive administrative work",
        "Heavy email inbox management",
        "High error rates",
        "Limited scalability during peak periods"
      ],
      solution: [
        "Power Automate for orchestration",
        "Power Automate Desktop where manual data entry was required",
        "Centralized monitoring and error handling",
        "Full process ownership, not isolated task automation"
      ],
      results: [
        "Significant reduction in processing time",
        "Manual work reduced by 50%",
        "Improved scalability without increasing headcount",
        "Categorize claims and documents automatically",
        "Reduced time to resolve claims by 50%"
      ],
      impact: "Automation became a core operational capability, not just a cost-saving initiative.",
      cta: "See how can we scale your operations"
    },
    {
      icon: Zap,
      industry: "Energy & Utilities",
      title: "Dynamics 365 Field Service",
      context: "Enterprise organization managing complex field service operations across multiple teams and assets.",
      challenge: [
        "Manual work order handling",
        "Limited visibility into field operations",
        "Inefficient scheduling",
        "Fragmented system landscape"
      ],
      solution: [
        "Centralized work order management",
        "Automated scheduling and dispatch",
        "Asset and inventory tracking",
        "Integration with internal enterprise systems"
      ],
      results: [
        "Improved operational efficiency",
        "Better utilization of technicians and assets",
        "Reduced operational overhead",
        "Increased service quality and reliability"
      ],
      impact: "Field operations shifted from reactive to proactive, data-driven execution.",
      cta: "Optimize your Dynamics 365 Field Service"
    },
    {
      icon: Factory,
      industry: "Industrial / Manufacturing",
      title: "Dynamics 365 Sales",
      context: "Industrial organization with complex B2B sales cycles and long decision-making processes.",
      challenge: [
        "Poor pipeline visibility",
        "Inconsistent sales processes",
        "Low CRM adoption",
        "Limited forecasting accuracy"
      ],
      solution: [
        "Structure and standardize the sales pipeline",
        "Automate lead and opportunity management",
        "Integrate CRM with existing systems",
        "Enable real-time sales visibility"
      ],
      results: [
        "Improved forecasting accuracy",
        "Higher pipeline transparency",
        "Increased CRM adoption",
        "Faster sales execution"
      ],
      impact: "Sales operations became measurable, predictable, and scalable.",
      cta: "Build a Scalable Sales Engine"
    }
  ];

  return (
    <section id="use-cases" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8 bg-secondary/35">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Case Studies
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world implementations delivering measurable business impact across industries
          </p>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {caseStudies.map((study, index) => (
            <Card key={index} className="surface-panel overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="flex flex-col justify-center bg-secondary/55 p-4 sm:p-6 lg:col-span-3 lg:p-8">
                  <div className="flex items-center gap-3 mb-3 sm:mb-4">
                    <div className="rounded-lg bg-primary/10 p-2.5 ring-1 ring-primary/10 sm:p-3">
                      <study.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-accent font-medium mb-1">{study.industry}</p>
                  <h3 className="mb-2 break-words text-lg font-bold text-foreground sm:mb-3 sm:text-xl lg:text-2xl">{study.title}</h3>
                  <p className="text-xs leading-6 text-muted-foreground sm:text-sm">{study.context}</p>
                </div>

                {/* Content Section */}
                <div className="min-w-0 p-4 sm:p-6 lg:col-span-9 lg:p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-destructive flex-shrink-0" />
                        Business Challenge
                      </h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {study.challenge.map((item, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-muted-foreground/50 flex-shrink-0">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary flex-shrink-0" />
                        Solution
                      </h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {study.solution.map((item, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-muted-foreground/50 flex-shrink-0">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent flex-shrink-0" />
                        Results
                      </h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {study.results.map((item, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-muted-foreground/50 flex-shrink-0">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-3 sm:flex-row sm:items-center sm:gap-4 sm:pt-4">
                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                      <span className="text-xs sm:text-sm font-medium text-accent">Strategic Impact:</span>
                      <span className="text-xs sm:text-sm text-muted-foreground">{study.impact}</span>
                    </div>
                    <Button 
                      className="h-auto w-full shrink-0 bg-primary px-3 py-2 text-[11px] leading-tight text-primary-foreground hover:bg-primary/90 sm:w-auto sm:px-4 sm:py-2.5 sm:text-xs md:text-sm"
                      onClick={scrollToCalendly}
                    >
                      <span className="whitespace-normal sm:whitespace-nowrap">{study.cta}</span>
                      <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                    </Button>
                  </div>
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
