import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Bot, Settings, Building2 } from "lucide-react";
import { scrollToContactSection } from "@/utils/contact";
import { localizePath, useCopy, useLang } from "@/i18n";

type Service = {
  icon: React.ElementType;
  title: string;
  description: string;
  includes: string[];
  href: string;
  linkLabel: string;
  anchorId?: string;
};

type ServiceCopy = Omit<Service, 'icon' | 'href' | 'anchorId'>;

const serviceMeta = [
  { icon: Building2, href: '/crm' },
  { icon: Bot, href: '/copilot-studio', anchorId: 'copilotstudio' },
  { icon: Settings, href: '/powerapps' },
];

const copy: Record<'en' | 'pt', { heading: string; intro: string; cta: string; services: ServiceCopy[] }> = {
  en: {
    heading: 'Services',
    intro:
      'Practical Microsoft solutions focused on business outcomes — speed, reliability, and systems your teams actually use.',
    cta: 'Contact us',
    services: [
      {
        title: 'Dynamics 365',
        description:
          'Implementation, extension and support of Dynamics 365 Sales, Customer Service and Field Service, so your teams work from one reliable system.',
        includes: ['Sales & pipeline', 'Field Service', 'Customisation & plugins', 'Support & evolution'],
        linkLabel: 'Dynamics 365 solutions',
      },
      {
        title: 'Copilot Studio & Automation',
        description:
          'AI agents and Power Automate flows that take repetitive requests and manual steps off your team, connected to your Dataverse data.',
        includes: ['Copilot Studio agents', 'Power Automate', 'Monitoring & governance'],
        linkLabel: 'Copilot Studio details',
      },
      {
        title: 'Power Platform',
        description:
          'Model-driven and canvas Power Apps on Dataverse, built with security and long-term maintenance in mind.',
        includes: ['Power Apps', 'Dataverse & security', 'Microsoft 365 & Azure integrations'],
        linkLabel: 'Power Apps details',
      },
    ],
  },
  pt: {
    heading: 'Serviços',
    intro:
      'Soluções Microsoft práticas, focadas em resultados: rapidez, fiabilidade e sistemas que as suas equipas usam de facto.',
    cta: 'Fale connosco',
    services: [
      {
        title: 'Dynamics 365',
        description:
          'Implementação, desenvolvimento e suporte de Dynamics 365 Sales, Customer Service e Field Service, para que as suas equipas trabalhem num único sistema fiável.',
        includes: ['Vendas e pipeline', 'Field Service', 'Personalização e plugins', 'Suporte e evolução'],
        linkLabel: 'Soluções Dynamics 365',
      },
      {
        title: 'Copilot Studio e Automação',
        description:
          'Agentes de IA e fluxos Power Automate que tiram à sua equipa pedidos repetitivos e passos manuais, ligados aos seus dados no Dataverse.',
        includes: ['Agentes Copilot Studio', 'Power Automate', 'Monitorização e governação'],
        linkLabel: 'Saber mais sobre Copilot Studio',
      },
      {
        title: 'Power Platform',
        description:
          'Power Apps model-driven e canvas sobre Dataverse, construídas com segurança e manutenção a longo prazo em mente.',
        includes: ['Power Apps', 'Dataverse e segurança', 'Integrações Microsoft 365 e Azure'],
        linkLabel: 'Saber mais sobre Power Apps',
      },
    ],
  },
};

const Services = () => {
  const t = useCopy(copy);
  const lang = useLang();
  const services: Service[] = t.services.map((service, index) => ({
    ...service,
    ...serviceMeta[index],
    href: localizePath(serviceMeta[index].href, lang),
  }));

  return (
    <section
      id="services"
      className="scroll-mt-32 bg-gradient-subtle px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t.heading}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.intro}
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
                  <CardHeader className="p-5 pb-0 sm:p-6 sm:pb-0">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex-shrink-0 rounded-xl bg-primary/10 p-3 ring-1 ring-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="break-words text-lg font-bold text-foreground sm:text-xl">
                        {service.title}
                      </CardTitle>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {service.description}
                    </p>
                  </CardHeader>

                  <CardContent className="flex flex-1 flex-col p-5 pt-5 sm:p-6 sm:pt-5">
                    <ul className="flex flex-wrap gap-2" aria-label={service.title}>
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-border/80 bg-background/70 px-3 py-1 text-xs text-foreground/80 sm:text-sm"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={service.href}
                      className="mb-6 mt-5 inline-flex w-fit items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                    >
                      {service.linkLabel}
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    {/* CTA pinned consistently at bottom (horizontal alignment across cards) */}
                    <div className="mt-auto pt-6 border-t border-border">
                      <Button
                        variant="outline"
                        className="h-auto w-full justify-between border-border/80 bg-background/80 px-4 py-3 text-left text-xs leading-6 hover:bg-background sm:text-sm md:text-base"
                        onClick={() => scrollToContactSection()}
                      >
                        {t.cta}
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
