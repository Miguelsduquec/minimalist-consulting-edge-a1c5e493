import React from 'react';
import { LifeBuoy } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const SupportD365 = () => (
  <DynamicsLandingPage
    path="/support"
    detailIcon={LifeBuoy}
    en={{
      title: "Dynamics Support",
      seoTitle: "Dynamics Support | POLPED",
      description: "Troubleshooting and ongoing updates for Microsoft Dynamics 365. Keep your system running smoothly with practical support and continuous improvement.",
      keywords: "dynamics support, microsoft dynamics 365 support, crm troubleshooting, ongoing dynamics updates, managed support",
      headlineLead: "Troubleshooting & ongoing",
      headlineAccent: "updates.",
      subheadline: "Keep your system running smoothly.",
      intro: "POLPED supports Dynamics 365 environments that need fixes, cleanup, operational improvements, and a reliable partner to keep the platform usable as business needs evolve.",
      primaryCtaLabel: "Request support",
      highlights: [
        "Fast diagnosis of CRM issues, broken processes, and admin bottlenecks",
        "Ongoing improvements that reduce friction for users and managers",
        "Support aligned to operational priorities rather than generic ticket handling",
      ],
      sectionTitle: "Support that goes beyond patching symptoms",
      bodyParagraphs: [
        "Many Dynamics environments suffer from partial adoption, brittle automations, and historical configuration decisions that make every change harder. We help stabilize the system and improve it pragmatically.",
        "This is useful for teams that need troubleshooting, enhancements, governance cleanup, or a dependable implementation partner after an initial rollout.",
      ],
      detailTitle: "Support scope",
      detailItems: [
        "Issue diagnosis across workflows, forms, permissions, and integrations",
        "Configuration updates and controlled improvement backlog delivery",
        "Operational monitoring, cleanup, and maintainability recommendations",
        "Targeted advisory support for admins, managers, and internal stakeholders",
      ],
      serviceName: "Dynamics Support",
      serviceType: "Dynamics 365 support and continuous improvement",
    }}
    pt={{
      title: "Suporte Dynamics",
      seoTitle: "Suporte Dynamics 365 | POLPED",
      description: "Resolução de problemas e evolução contínua do Microsoft Dynamics 365. Mantenha o sistema a funcionar com suporte prático e melhoria contínua.",
      keywords: "suporte dynamics 365, suporte microsoft dynamics, resolução de problemas crm, manutenção dynamics, suporte gerido",
      headlineLead: "Resolução de problemas e evolução",
      headlineAccent: "contínua.",
      subheadline: "Mantenha o seu sistema a funcionar sem falhas.",
      intro: "A Polped dá suporte a ambientes Dynamics 365 que precisam de correções, limpeza, melhorias operacionais e de um parceiro fiável que mantenha a plataforma útil à medida que o negócio evolui.",
      primaryCtaLabel: "Pedir suporte",
      highlights: [
        "Diagnóstico rápido de problemas no CRM, processos avariados e bloqueios de administração",
        "Melhorias contínuas que reduzem o atrito para utilizadores e gestores",
        "Suporte alinhado com as prioridades da operação, não apenas gestão genérica de tickets",
      ],
      sectionTitle: "Suporte que vai além de tratar sintomas",
      bodyParagraphs: [
        "Muitos ambientes Dynamics sofrem de adoção parcial, automações frágeis e decisões de configuração antigas que tornam cada alteração mais difícil. Ajudamos a estabilizar o sistema e a melhorá-lo de forma pragmática.",
        "É útil para equipas que precisam de resolver problemas, fazer melhorias, arrumar a governação ou ter um parceiro de confiança depois da implementação inicial.",
      ],
      detailTitle: "Âmbito do suporte",
      detailItems: [
        "Diagnóstico de problemas em fluxos, formulários, permissões e integrações",
        "Alterações de configuração e entrega controlada de melhorias",
        "Monitorização, limpeza e recomendações para facilitar a manutenção",
        "Apoio pontual a administradores, gestores e outras partes interessadas",
      ],
      serviceName: "Suporte Dynamics",
      serviceType: "Suporte e melhoria contínua de Dynamics 365",
    }}
  />
);

export default SupportD365;
