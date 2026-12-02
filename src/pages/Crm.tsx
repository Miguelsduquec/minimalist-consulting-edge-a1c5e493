import React from 'react';
import { Database } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const Crm = () => (
  <DynamicsLandingPage
    path="/crm"
    detailIcon={Database}
    en={{
      title: "Dynamics CRM Solutions",
      seoTitle: "Dynamics CRM Solutions | POLPED",
      description: "Tailored CRM system setup for Microsoft Dynamics 365. Optimize your sales and operations with a governed, business-ready CRM implementation.",
      keywords: "dynamics crm solutions, microsoft dynamics 365 crm consulting, tailored crm system setup, dynamics sales implementation, b2b crm partner",
      headlineLead: "Tailored CRM system",
      headlineAccent: "setup.",
      subheadline: "Optimize your sales & operations.",
      intro: "POLPED designs Dynamics 365 CRM implementations around pipeline visibility, process discipline, and the operating needs of B2B teams that need more than a generic rollout.",
      primaryCtaLabel: "Discuss your CRM",
      highlights: [
        "Sales process design aligned to your real commercial workflow",
        "Entity, form, and automation setup tailored to operations and reporting",
        "Governed CRM foundations that support adoption and long-term maintainability",
      ],
      sectionTitle: "CRM designed around how teams actually sell",
      bodyParagraphs: [
        "Many CRM projects fail because the system is configured before the operating model is clarified. We start with process, ownership, handoffs, and reporting needs before translating that into Dynamics 365.",
        "This is a strong fit for organizations that want structured pipeline management, better forecast confidence, cleaner sales operations, and less spreadsheet dependence.",
      ],
      detailTitle: "Typical CRM delivery",
      detailItems: [
        "Sales stages, workflows, dashboards, and core record model design",
        "Role-based views, data structure, and reporting-ready CRM setup",
        "Automation of repetitive sales and service administration tasks",
        "Rollout support, governance, and user adoption guidance",
      ],
      serviceName: "Dynamics CRM Solutions",
      serviceType: "Microsoft Dynamics 365 CRM implementation and optimization",
    }}
    pt={{
      title: "Soluções Dynamics CRM",
      seoTitle: "Soluções Dynamics CRM | POLPED",
      description: "Implementação de CRM à medida em Microsoft Dynamics 365. Otimize vendas e operações com um CRM governado e pronto para o negócio.",
      keywords: "soluções dynamics crm, consultoria microsoft dynamics 365, implementação crm, dynamics 365 sales portugal, parceiro crm b2b",
      headlineLead: "CRM configurado à medida",
      headlineAccent: "do seu negócio.",
      subheadline: "Otimize as suas vendas e operações.",
      intro: "A Polped desenha implementações de CRM em Dynamics 365 centradas na visibilidade do pipeline, na disciplina de processo e nas necessidades operacionais de equipas B2B que precisam de mais do que uma implementação genérica.",
      primaryCtaLabel: "Falar sobre o seu CRM",
      highlights: [
        "Processo comercial desenhado à volta da forma como a sua equipa realmente vende",
        "Entidades, formulários e automações configurados para a operação e o reporting",
        "Bases de CRM governadas, que favorecem a adoção e a manutenção a longo prazo",
      ],
      sectionTitle: "Um CRM desenhado à volta da forma como as equipas vendem",
      bodyParagraphs: [
        "Muitos projetos de CRM falham porque o sistema é configurado antes de o modelo operacional estar claro. Começamos pelo processo, pelas responsabilidades, pelas passagens entre equipas e pelas necessidades de reporting, e só depois passamos isso para o Dynamics 365.",
        "É indicado para organizações que querem gerir o pipeline de forma estruturada, ter mais confiança nas previsões, operações comerciais mais limpas e menos dependência de folhas de cálculo.",
      ],
      detailTitle: "Implementação típica de CRM",
      detailItems: [
        "Fases de venda, fluxos, dashboards e modelo de dados principal",
        "Vistas por perfil, estrutura de dados e CRM preparado para reporting",
        "Automação de tarefas administrativas repetitivas de vendas e serviço",
        "Apoio ao arranque, governação e orientação para a adoção pelos utilizadores",
      ],
      serviceName: "Soluções Dynamics CRM",
      serviceType: "Implementação e otimização de CRM em Microsoft Dynamics 365",
    }}
  />
);

export default Crm;
