import React from 'react';
import { LayoutDashboard } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const PowerApps = () => (
  <DynamicsLandingPage
    path="/powerapps"
    detailIcon={LayoutDashboard}
    en={{
      title: "Custom Power Apps",
      seoTitle: "Custom Power Apps | POLPED",
      description: "Bespoke low-code applications tailored to your business logic with Microsoft Power Apps, Dataverse, and governed delivery.",
      keywords: "custom power apps, microsoft power apps consulting, bespoke low-code applications, dataverse consulting, power platform partner",
      headlineLead: "Bespoke low-code",
      headlineAccent: "applications.",
      subheadline: "Tailored to your business logic.",
      intro: "POLPED designs Power Apps solutions that fit how your teams actually work, with clear governance, strong Dataverse foundations, and integration patterns that scale.",
      primaryCtaLabel: "Discuss your app",
      highlights: [
        "Canvas and model-driven apps designed around real business processes",
        "Dataverse architecture, security roles, and environment governance",
        "Integration with Microsoft 365, Dynamics 365, and external systems",
      ],
      sectionTitle: "What we typically deliver",
      bodyParagraphs: [
        "Custom Power Apps projects often start with fragmented spreadsheets, email-based approvals, or disconnected line-of-business tools. We replace that patchwork with governed apps that support operations without creating more maintenance overhead.",
        "Typical use cases include field data capture, service request handling, internal portals, approval workspaces, and operational applications built on Dataverse.",
      ],
      detailTitle: "Delivery focus",
      detailItems: [
        "Discovery workshops aligned to business rules and user journeys",
        "App architecture that stays maintainable after go-live",
        "Security and environment design suited to enterprise operations",
        "Rollout support, training, and phased adoption planning",
      ],
      serviceName: "Custom Power Apps",
      serviceType: "Power Apps consulting and delivery",
    }}
    pt={{
      title: "Power Apps à medida",
      seoTitle: "Power Apps à medida | POLPED",
      description: "Aplicações low-code à medida da lógica do seu negócio, com Microsoft Power Apps, Dataverse e uma entrega governada.",
      keywords: "power apps à medida, consultoria microsoft power apps, aplicações low-code, consultoria dataverse, parceiro power platform",
      headlineLead: "Aplicações low-code",
      headlineAccent: "à medida.",
      subheadline: "Feitas para a lógica do seu negócio.",
      intro: "A Polped desenha soluções Power Apps que se ajustam à forma como as suas equipas trabalham, com governação clara, bases sólidas em Dataverse e integrações que crescem com o negócio.",
      primaryCtaLabel: "Falar sobre a sua app",
      highlights: [
        "Apps canvas e model-driven desenhadas à volta de processos reais",
        "Arquitetura Dataverse, perfis de segurança e governação de ambientes",
        "Integração com Microsoft 365, Dynamics 365 e sistemas externos",
      ],
      sectionTitle: "O que costumamos entregar",
      bodyParagraphs: [
        "Os projetos de Power Apps começam muitas vezes com folhas de cálculo dispersas, aprovações por email ou ferramentas desligadas entre si. Substituímos essa manta de retalhos por apps governadas que apoiam a operação sem acrescentar trabalho de manutenção.",
        "Casos típicos: recolha de dados no terreno, gestão de pedidos de serviço, portais internos, áreas de aprovação e aplicações operacionais em Dataverse.",
      ],
      detailTitle: "Foco da entrega",
      detailItems: [
        "Workshops de levantamento alinhados com as regras de negócio e os percursos dos utilizadores",
        "Arquitetura que continua fácil de manter depois do go-live",
        "Segurança e ambientes desenhados para operações empresariais",
        "Apoio ao arranque, formação e adoção faseada",
      ],
      serviceName: "Power Apps à medida",
      serviceType: "Consultoria e desenvolvimento Power Apps",
    }}
  />
);

export default PowerApps;
