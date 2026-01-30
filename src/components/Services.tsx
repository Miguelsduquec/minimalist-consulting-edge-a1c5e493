import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Cog, Zap, Building2, TrendingUp, Network, Bot, Database, Cloud, Settings } from 'lucide-react';

const Services = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services = [
    {
      icon: Zap,
      title: "Intelligent Automation Consulting",
      subtitle: "Automate end-to-end business processes, not just isolated tasks.",
      description: "I design and deliver Intelligent Automation solutions that reduce manual work, improve reliability, and scale with your business.",
      features: [
        "End-to-end process automation",
        "Power Automate (cloud flows)",
        "Power Automate Desktop (RPA – attended & unattended)",
        "Orchestration across legacy and modern systems",
        "Error handling, monitoring, and governance"
      ],
      outcomes: ["Lower operational costs", "Faster processing times", "Fewer errors", "Scalable operations"],
      cta: "Assess Automation Opportunities"
    },
    {
      icon: Settings,
      title: "Microsoft Power Platform Services",
      subtitle: "Enterprise-grade automation and low-code solutions, built the right way.",
      description: "Expertise across Power Automate, Power Apps, Dataverse, Custom connectors, and Copilot Studio.",
      features: [
        "Power Automate (approvals, workflows, integrations)",
        "Power Automate Desktop (RPA)",
        "Power Apps (model-driven & canvas)",
        "Dataverse & Custom connectors",
        "Copilot Studio (AI-powered agents)"
      ],
      outcomes: ["Business-first design", "Governance and security built-in", "Standard Microsoft capabilities first"],
      cta: "Explore Power Platform Solutions"
    },
    {
      icon: Building2,
      title: "Dynamics 365 Field Service",
      subtitle: "Turn field operations into a competitive advantage.",
      description: "I help organizations implement and optimize Dynamics 365 Field Service to improve operational efficiency, visibility, and service quality.",
      features: [
        "Work order management",
        "Scheduling and resource optimization",
        "Asset and inventory tracking",
        "Automated operational workflows",
        "Integration with ERP and external systems"
      ],
      outcomes: ["Improved operational efficiency", "Better resource utilization", "Increased service quality"],
      cta: "Optimize Field Operations"
    },
    {
      icon: TrendingUp,
      title: "Dynamics 365 Sales",
      subtitle: "Build a predictable, scalable sales engine.",
      description: "I implement and optimize Dynamics 365 Sales to bring structure, visibility, and automation to complex B2B sales processes.",
      features: [
        "Sales pipeline automation",
        "Lead and opportunity management",
        "Forecasting and reporting",
        "CRM adoption strategies",
        "System integrations"
      ],
      outcomes: ["Improved forecasting accuracy", "Higher pipeline transparency", "Faster sales execution"],
      cta: "Build a Scalable Sales Engine"
    },
    {
      icon: Network,
      title: "Integrations & Enterprise Architecture",
      subtitle: "Automation only works when systems work together.",
      description: "I specialize in enterprise-grade integrations that connect Dynamics 365, Power Platform, and external systems reliably and securely.",
      features: [
        "Azure Logic Apps",
        "REST & SOAP APIs",
        "Azure Functions",
        "Legacy system integration",
        "High-volume, mission-critical processes"
      ],
      outcomes: ["Reliable data flow", "Secure integrations", "Hybrid architectures"],
      cta: "Discuss Integration Architecture"
    }
  ];

  return (
    <section id="services" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Services
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            From process-heavy operations to complex field service and B2B sales organizations, 
            I design automation solutions that scale — without increasing operational complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {services.slice(0, 2).map((service, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300 group">
              <CardHeader className="pb-4 p-4 sm:p-6">
                <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-4">
                  <div className="p-2.5 sm:p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                    <service.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg sm:text-xl font-bold text-foreground">
                      {service.title}
                    </CardTitle>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">{service.subtitle}</p>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">{service.description}</p>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6 pt-0">
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">What I deliver</h4>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 sm:mt-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">Business outcomes</h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {service.outcomes.map((outcome, idx) => (
                      <span key={idx} className="px-2.5 py-0.5 sm:px-3 sm:py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20">
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>
                <Button 
                  className="w-full bg-secondary hover:bg-secondary/80 text-foreground text-xs sm:text-sm md:text-base px-3 sm:px-4 py-2 sm:py-2.5 leading-tight"
                  onClick={scrollToCalendly}
                >
                  <span className="whitespace-normal sm:whitespace-nowrap">{service.cta}</span>
                  <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.slice(2).map((service, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300 group">
              <CardHeader className="pb-4 p-4 sm:p-6">
                <div className="p-2.5 sm:p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors w-fit mb-3 sm:mb-4">
                  <service.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                </div>
                <CardTitle className="text-base sm:text-lg font-bold text-foreground mb-2">
                  {service.title}
                </CardTitle>
                <p className="text-xs sm:text-sm text-muted-foreground">{service.subtitle}</p>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4 p-4 sm:p-6 pt-0">
                <p className="text-xs sm:text-sm text-muted-foreground">{service.description}</p>
                <ul className="space-y-1 sm:space-y-1.5">
                  {service.features.slice(0, 4).map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <div className="w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="ghost" 
                  className="w-full text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto justify-start text-[11px] sm:text-xs md:text-sm leading-tight"
                  onClick={scrollToCalendly}
                >
                  <span className="whitespace-normal sm:whitespace-nowrap">{service.cta}</span>
                  <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
