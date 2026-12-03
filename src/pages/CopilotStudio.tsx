import React from 'react';
import { Bot } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const CopilotStudio = () => (
  <DynamicsLandingPage
    path="/copilot-studio"
    detailIcon={Bot}
    en={{
      title: "Copilot Studio Agents",
      seoTitle: "Microsoft Copilot Studio Consulting | POLPED",
      description: "Copilot Studio agents connected to Dynamics 365 and Dataverse. Polped designs, builds and governs AI agents that answer, triage and act on requests.",
      keywords: "copilot studio consulting, microsoft copilot studio partner, copilot studio agents, dynamics 365 copilot, ai agents dataverse, copilot studio implementation",
      headlineLead: "AI agents that take work",
      headlineAccent: "off your team.",
      subheadline: "Built in Copilot Studio, connected to your data.",
      intro: "Polped designs and builds Microsoft Copilot Studio agents that answer questions, triage requests and complete tasks across Teams, your website and Dynamics 365, using your Dataverse data and Power Automate flows.",
      primaryCtaLabel: "Discuss your agent",
      highlights: [
        "Agents grounded in your Dynamics 365, Dataverse and SharePoint content",
        "Actions through Power Automate and connectors, not just answers",
        "Security, data loss prevention and monitoring set up from day one",
      ],
      sectionTitle: "From a useful pilot to an agent people rely on",
      bodyParagraphs: [
        "Most Copilot Studio pilots stall because the agent can talk but cannot do anything, or because nobody trusts its answers. We start from one concrete use case, connect the agent to the right data and actions, and measure whether it actually saves time.",
        "Typical use cases include internal service desks, sales and customer service assistants inside Dynamics 365, case triage, order and claim status, onboarding questions and employee self-service.",
      ],
      detailTitle: "What a typical engagement includes",
      detailItems: [
        "Use-case selection and success criteria agreed up front",
        "Agent design: topics, knowledge sources, actions and hand-off to people",
        "Integration with Dynamics 365, Dataverse, Teams and Power Automate",
        "Governance, testing, rollout and tuning based on real conversations",
      ],
      serviceName: "Microsoft Copilot Studio Consulting",
      serviceType: "Copilot Studio agent design, implementation and governance",
    }}
    pt={{
      title: "Agentes Copilot Studio",
      seoTitle: "Consultoria Microsoft Copilot Studio | POLPED",
      description: "Agentes Copilot Studio ligados ao Dynamics 365 e ao Dataverse. A Polped desenha, constrói e governa agentes de IA que respondem, triam e tratam pedidos.",
      keywords: "consultoria copilot studio, parceiro microsoft copilot studio, agentes copilot studio, copilot dynamics 365, agentes de ia dataverse, implementação copilot studio portugal",
      headlineLead: "Agentes de IA que tiram trabalho",
      headlineAccent: "à sua equipa.",
      subheadline: "Feitos em Copilot Studio, ligados aos seus dados.",
      intro: "A Polped desenha e constrói agentes Microsoft Copilot Studio que respondem a perguntas, triam pedidos e executam tarefas no Teams, no seu site e no Dynamics 365, usando os seus dados no Dataverse e fluxos Power Automate.",
      primaryCtaLabel: "Falar sobre o seu agente",
      highlights: [
        "Agentes assentes nos seus dados de Dynamics 365, Dataverse e SharePoint",
        "Ações através de Power Automate e conectores, não apenas respostas",
        "Segurança, prevenção de perda de dados e monitorização desde o primeiro dia",
      ],
      sectionTitle: "De um piloto útil a um agente em que as pessoas confiam",
      bodyParagraphs: [
        "A maioria dos pilotos de Copilot Studio fica parada porque o agente conversa mas não faz nada, ou porque ninguém confia nas respostas. Começamos por um caso de uso concreto, ligamos o agente aos dados e às ações certas e medimos se poupa tempo de facto.",
        "Casos típicos: service desk interno, assistentes de vendas e de apoio ao cliente dentro do Dynamics 365, triagem de casos, estado de encomendas e sinistros, perguntas de onboarding e self-service para colaboradores.",
      ],
      detailTitle: "O que inclui um projeto típico",
      detailItems: [
        "Escolha do caso de uso e critérios de sucesso acordados à partida",
        "Desenho do agente: tópicos, fontes de conhecimento, ações e passagem para uma pessoa",
        "Integração com Dynamics 365, Dataverse, Teams e Power Automate",
        "Governação, testes, arranque e afinação com base em conversas reais",
      ],
      serviceName: "Consultoria Microsoft Copilot Studio",
      serviceType: "Desenho, implementação e governação de agentes Copilot Studio",
    }}
  />
);

export default CopilotStudio;
