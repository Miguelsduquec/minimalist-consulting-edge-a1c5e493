import React from 'react';
import { GitBranch } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const Automate = () => (
  <DynamicsLandingPage
    path="/automate"
    detailIcon={GitBranch}
    en={{
      title: "Workflow Automation",
      seoTitle: "Workflow Automation | POLPED",
      description: "Streamline repetitive tasks and connect your systems seamlessly with Power Automate, integrations, and governed workflow automation.",
      keywords: "workflow automation, power automate consulting, business process automation, system integrations, microsoft automation partner",
      headlineLead: "Streamline repetitive",
      headlineAccent: "tasks.",
      subheadline: "Connect your systems seamlessly.",
      intro: "POLPED implements automation flows that reduce handoffs, remove bottlenecks, and keep business-critical data moving across Microsoft and third-party systems.",
      primaryCtaLabel: "Automate a process",
      highlights: [
        "Power Automate flows for approvals, notifications, routing, and exception handling",
        "Integration patterns across Microsoft 365, Dynamics 365, Dataverse, and external platforms",
        "Operational monitoring, resilience design, and governance for automation at scale",
      ],
      sectionTitle: "Automation built for real operations",
      bodyParagraphs: [
        "Workflow automation succeeds when it reflects the actual operating model, not just a diagram. We map dependencies, approvals, edge cases, and data ownership before flows are deployed.",
        "Typical scenarios include approval chains, order processing, service notifications, CRM-to-ERP handoffs, document routing, and repetitive back-office work that should not rely on inboxes.",
      ],
      detailTitle: "Implementation focus",
      detailItems: [
        "Process discovery with emphasis on exceptions and ownership",
        "Cloud flows, integration triggers, and system-to-system orchestration",
        "Alerting, retries, logging, and change-safe rollout patterns",
        "Governance that supports scale without blocking teams",
      ],
      serviceName: "Workflow Automation",
      serviceType: "Power Automate consulting and workflow automation",
    }}
    pt={{
      title: "Automação de processos",
      seoTitle: "Automação de processos | POLPED",
      description: "Elimine tarefas repetitivas e ligue os seus sistemas com Power Automate, integrações e automação de processos governada.",
      keywords: "automação de processos, consultoria power automate, automação de processos de negócio, integração de sistemas, parceiro de automação microsoft",
      headlineLead: "Acabe com as tarefas",
      headlineAccent: "repetitivas.",
      subheadline: "Ligue os seus sistemas sem complicações.",
      intro: "A Polped implementa fluxos de automação que reduzem passagens manuais, eliminam estrangulamentos e mantêm os dados críticos a circular entre sistemas Microsoft e de terceiros.",
      primaryCtaLabel: "Automatizar um processo",
      highlights: [
        "Fluxos Power Automate para aprovações, notificações, encaminhamento e tratamento de exceções",
        "Integrações entre Microsoft 365, Dynamics 365, Dataverse e plataformas externas",
        "Monitorização, resiliência e governação para automação em escala",
      ],
      sectionTitle: "Automação feita para a operação real",
      bodyParagraphs: [
        "A automação resulta quando reflete o modelo operacional real, e não apenas um diagrama. Mapeamos dependências, aprovações, exceções e responsáveis pelos dados antes de pôr os fluxos em produção.",
        "Cenários típicos: cadeias de aprovação, processamento de encomendas, notificações de serviço, passagem de dados do CRM para o ERP, encaminhamento de documentos e trabalho de back-office repetitivo que não deve depender de caixas de email.",
      ],
      detailTitle: "Foco da implementação",
      detailItems: [
        "Levantamento de processos com atenção às exceções e aos responsáveis",
        "Cloud flows, gatilhos de integração e orquestração entre sistemas",
        "Alertas, novas tentativas, registos e entrada em produção sem riscos",
        "Governação que permite crescer sem bloquear as equipas",
      ],
      serviceName: "Automação de processos",
      serviceType: "Consultoria Power Automate e automação de processos",
    }}
  />
);

export default Automate;
