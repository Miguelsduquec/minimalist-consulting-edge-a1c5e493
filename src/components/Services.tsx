import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Zap, Settings, Building2 } from "lucide-react";

type Service = {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  cta: string;
};

const Services = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector("#calendly");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const services: Service[] = [
    {
      icon: Zap,
      title: "Intelligent Automation",
      subtitle: "Reduce manual work. Increase speed. Scale safely.",
      description:
        "End-to-end automation of critical business processes — designed for reliability, governance, and scale.",
      benefits: [
        "Less manual effort & rework",
        "Faster processing cycles",
        "Lower operational risk",
        "Scalable automation patterns",
      ],
      deliverables: [
        "Process assessment & automation roadmap",
        "Power Automate (cloud flows)",
        "Power Automate Desktop (RPA where needed)",
        "Monitoring, error handling & governance",
      ],
      cta: "Schedule a call",
    },
    {
      icon: Settings,
      title: "Microsoft Power Platform",
      subtitle: "Low-code solutions built to last.",
      description:
        "Power Platform implementations focused on adoption, security, and long-term maintainability — not quick hacks.",
      benefits: [
        "Faster delivery with less technical debt",
        "Secure & governed environments",
        "Higher user adoption",
        "Microsoft standards first",
      ],
      deliverables: [
        "Power Apps (model-driven & canvas)",
        "Dataverse data modeling & security",
        "Custom connectors & workflows",
        "Copilot Studio (when it adds value)",
      ],
      cta: "Schedule a call",
    },
    {
      icon: Building2,
      title: "Dynamics 365",
      subtitle: "Make sales and operations predictable.",
      description:
        "Implementation and optimization of Dynamics 365 for Sales and Field Service — focused on visibility, execution, and adoption.",
      benefits: [
        "Clear pipeline & better forecasting",
        "Improved service execution",
        "Higher CRM adoption",
        "Single source of truth",
      ],
      deliverables: [
        "Sales: leads, opportunities, forecasting",
        "Field Service: work orders & scheduling",
        "Automation of key business workflows",
        "Governance & rollout strategy",
      ],
      cta: "Schedule a call",
    },
  ];

  return (
    <section
      id="services"
      className="bg-gradient-subtle px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Services
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Practical Microsoft solutions focused on business outcomes — speed,
            reliability, and systems your teams actually use.
          </p>
        </div>

        {/* 3 services side by side */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3 items-stretch">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Card
                key={index}
                className={`surface-panel h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 ${
                  index === 2 ? 'md:col-span-2 xl:col-span-1' : ''
                }`}
              >
                {/* Equal height + CTA pinned to bottom */}
                <div className="h-full flex flex-col">
                  <CardHeader className="p-5 sm:p-6 pb-0">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 rounded-xl bg-primary/10 p-3 ring-1 ring-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <CardTitle className="break-words text-lg font-bold text-foreground sm:text-xl">
                          {service.title}
                        </CardTitle>

                        {/* More spacing here */}
                        <p className="text-xs sm:text-sm text-muted-foreground mt-2 mb-4 leading-relaxed">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* More separation from subtitle */}
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardHeader>

                  <CardContent className="p-5 sm:p-6 pt-5 flex-1 flex flex-col">
                    <div className="space-y-5">
                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2">
                          Benefits
                        </h4>
                        <ul className="space-y-2">
                          {service.benefits.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                            >
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2">
                          What you get
                        </h4>
                        <ul className="space-y-2">
                          {service.deliverables.map((d) => (
                            <li
                              key={d}
                              className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                            >
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* CTA pinned consistently at bottom (horizontal alignment across cards) */}
                    <div className="mt-auto pt-6 border-t border-border">
                      <Button
                        variant="outline"
                        className="h-auto w-full justify-between border-border/80 bg-background/80 px-4 py-3 text-left text-xs leading-6 hover:bg-background sm:text-sm md:text-base"
                        onClick={scrollToCalendly}
                      >
                        {service.cta}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
