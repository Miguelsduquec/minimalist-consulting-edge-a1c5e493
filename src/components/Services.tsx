import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Zap, Settings, Building2 } from "lucide-react";
import { scrollToContactSection } from "@/utils/contact";

type Service = {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  deliverables: string[];
  cta: string;
  href?: string;
  linkLabel?: string;
  anchorId?: string;
  secondaryHref?: string;
  secondaryLinkLabel?: string;
  spotlightTitle?: string;
  spotlightLines?: string[];
};

const Services = () => {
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
        "Copilot Studio agents for repetitive requests",
        "Monitoring, error handling & governance",
      ],
      cta: "Contact us",
      href: "/automate",
      linkLabel: "Workflow automation details",
      anchorId: "copilotstudio",
      secondaryHref: "/#copilotstudio",
      secondaryLinkLabel: "Copilot Studio",
      spotlightTitle: "Copilot Studio",
      spotlightLines: [
        "AI agents that answer, triage and act on requests across Teams, web and Dynamics 365.",
        "Connected to your Dataverse data and Power Automate flows, with governance built in.",
      ],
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
        "Microsoft 365 & Azure integrations",
      ],
      cta: "Contact us",
      href: "/powerapps",
      linkLabel: "Custom Power Apps details",
      secondaryHref: "/turnkey-pp",
      secondaryLinkLabel: "Turnkey IT Projects",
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
      cta: "Contact us",
      href: "/crm",
      linkLabel: "Dynamics CRM solutions",
      secondaryHref: "/integration-d365",
      secondaryLinkLabel: "D365 & Power Platform",
    },
  ];

  return (
    <section
      id="services"
      className="scroll-mt-32 bg-gradient-subtle px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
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
                id={service.anchorId}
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
                      {service.href && service.linkLabel ? (
                        <Link
                          to={service.href}
                          className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                        >
                          {service.linkLabel}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : null}

                      {service.secondaryHref && service.secondaryLinkLabel ? (
                        <Link
                          to={service.secondaryHref}
                          className="inline-flex items-center gap-2 text-sm font-medium text-primary/80 transition-colors hover:text-primary"
                        >
                          {service.secondaryLinkLabel}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : null}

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

                      {service.spotlightTitle && service.spotlightLines ? (
                        <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4">
                          <h4 className="mb-2 text-sm font-semibold text-foreground">
                            {service.spotlightTitle}
                          </h4>
                          <div className="space-y-2 text-xs leading-6 text-muted-foreground sm:text-sm">
                            {service.spotlightLines.map((line) => (
                              <p key={line}>{line}</p>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>

                    {/* CTA pinned consistently at bottom (horizontal alignment across cards) */}
                    <div className="mt-auto pt-6 border-t border-border">
                      <Button
                        variant="outline"
                        className="h-auto w-full justify-between border-border/80 bg-background/80 px-4 py-3 text-left text-xs leading-6 hover:bg-background sm:text-sm md:text-base"
                        onClick={() => scrollToContactSection()}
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
