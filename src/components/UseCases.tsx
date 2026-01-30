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
        "Multiple disconnected systems",
        "High error rates",
        "Limited scalability during peak periods"
      ],
      solution: [
        "Power Automate for orchestration",
        "Power Automate Desktop for RPA where APIs were unavailable",
        "Centralized monitoring and error handling",
        "Full process ownership, not isolated task automation"
      ],
      results: [
        "Significant reduction in processing time",
        "Substantial decrease in manual errors",
        "Improved scalability without increasing headcount",
        "Faster turnaround on critical operations"
      ],
      impact: "Automation became a core operational capability, not just a cost-saving initiative.",
      cta: "See how Intelligent Automation can scale your operations"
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
      cta: "Optimize your field operations with Dynamics 365"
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
      cta: "Build a scalable sales engine with Dynamics 365"
    }
  ];

  return (
    <section id="use-cases" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Case Studies
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world implementations delivering measurable business impact across industries
          </p>
        </div>

        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <Card key={index} className="bg-card border-border overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                {/* Header Section */}
                <div className="lg:col-span-3 bg-secondary/50 p-6 lg:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <study.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-sm text-accent font-medium mb-1">{study.industry}</p>
                  <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-3">{study.title}</h3>
                  <p className="text-sm text-muted-foreground">{study.context}</p>
                </div>

                {/* Content Section */}
                <div className="lg:col-span-9 p-6 lg:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-destructive" />
                        Business Challenge
                      </h4>
                      <ul className="space-y-2">
                        {study.challenge.map((item, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-muted-foreground/50">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        Solution
                      </h4>
                      <ul className="space-y-2">
                        {study.solution.map((item, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-muted-foreground/50">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-accent" />
                        Results
                      </h4>
                      <ul className="space-y-2">
                        {study.results.map((item, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-muted-foreground/50">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-accent">Strategic Impact:</span>
                      <span className="text-sm text-muted-foreground">{study.impact}</span>
                    </div>
                    <Button 
                      className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0"
                      onClick={scrollToCalendly}
                    >
                      {study.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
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
