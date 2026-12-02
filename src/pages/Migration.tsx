import React from 'react';
import { RefreshCcw } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const Migration = () => (
  <DynamicsLandingPage
    path="/migration"
    detailIcon={RefreshCcw}
    en={{
      title: "System Migrations",
      seoTitle: "System Migrations | POLPED",
      description: "Smooth move to Dynamics 365 with secure data transfer and integration. Migration planning, cutover support, and transition delivery for B2B teams.",
      keywords: "system migrations, dynamics 365 migration consulting, secure data transfer, crm migration, microsoft platform transition",
      headlineLead: "Smooth move to Dynamics",
      headlineAccent: "365.",
      subheadline: "Secure data transfer & integration.",
      intro: "POLPED plans and executes migrations into Dynamics 365 with attention to data quality, cutover risks, connected systems, and the operational continuity your teams need during transition.",
      primaryCtaLabel: "Plan your migration",
      highlights: [
        "Structured migration planning before records are moved",
        "Secure transfer of business-critical data and process context",
        "Integration-aware cutover that avoids disconnecting downstream systems",
      ],
      sectionTitle: "Migration work that protects operations",
      bodyParagraphs: [
        "Moving to Dynamics 365 is not just a data export and import exercise. The real work is in field mapping, business rules, process continuity, and making sure teams can operate confidently from day one.",
        "We support migrations from legacy CRM tools, spreadsheets, homegrown systems, and fragmented workflows that need a cleaner Microsoft-based operating model.",
      ],
      detailTitle: "Migration focus",
      detailItems: [
        "Migration audit, data mapping, and target-state design",
        "Validation of records, structure, and business logic before cutover",
        "Integration planning across ERP, forms, automation, and reporting tools",
        "Transition support, stabilization, and post-go-live corrections",
      ],
      serviceName: "System Migrations",
      serviceType: "Dynamics 365 migration planning and delivery",
    }}
    pt={{
      title: "Migrações de sistemas",
      seoTitle: "Migrações para Dynamics 365 | POLPED",
      description: "Migração tranquila para o Dynamics 365, com transferência segura de dados e integração. Planeamento, apoio no cutover e transição para equipas B2B.",
      keywords: "migração dynamics 365, migração de crm, transferência segura de dados, consultoria de migração microsoft, migração de sistemas",
      headlineLead: "Migração tranquila para o Dynamics",
      headlineAccent: "365.",
      subheadline: "Transferência segura de dados e integração.",
      intro: "A Polped planeia e executa migrações para o Dynamics 365 com atenção à qualidade dos dados, aos riscos do cutover, aos sistemas ligados e à continuidade operacional de que as suas equipas precisam durante a transição.",
      primaryCtaLabel: "Planear a sua migração",
      highlights: [
        "Planeamento estruturado antes de mover qualquer registo",
        "Transferência segura de dados críticos e do contexto dos processos",
        "Cutover que tem em conta as integrações, sem desligar os sistemas que dependem do CRM",
      ],
      sectionTitle: "Migrações que protegem a operação",
      bodyParagraphs: [
        "Mudar para o Dynamics 365 não é só exportar e importar dados. O trabalho real está no mapeamento de campos, nas regras de negócio, na continuidade dos processos e em garantir que as equipas trabalham com confiança desde o primeiro dia.",
        "Apoiamos migrações a partir de CRM antigos, folhas de cálculo, sistemas desenvolvidos internamente e processos fragmentados que precisam de um modelo mais limpo, assente na Microsoft.",
      ],
      detailTitle: "Foco da migração",
      detailItems: [
        "Auditoria da migração, mapeamento de dados e desenho do estado final",
        "Validação de registos, estrutura e lógica de negócio antes do cutover",
        "Planeamento de integrações com ERP, formulários, automação e reporting",
        "Apoio na transição, estabilização e correções após o go-live",
      ],
      serviceName: "Migrações de sistemas",
      serviceType: "Planeamento e execução de migrações para Dynamics 365",
    }}
  />
);

export default Migration;
