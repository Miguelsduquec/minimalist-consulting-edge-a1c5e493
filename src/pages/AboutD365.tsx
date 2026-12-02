import React from 'react';
import { UserRound } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const AboutD365 = () => (
  <DynamicsLandingPage
    path="/about-d365"
    detailIcon={UserRound}
    en={{
      title: "Dedicated Consultant",
      seoTitle: "Dedicated Consultant | POLPED",
      description: "Expert Dynamics implementation and professional B2B IT consulting from a dedicated consultant focused on Microsoft business applications and automation.",
      keywords: "dedicated consultant, expert dynamics implementation, b2b it consulting, microsoft dynamics consultant, power platform consultant",
      headlineLead: "Expert Dynamics",
      headlineAccent: "implementation.",
      subheadline: "Professional B2B IT consulting.",
      intro: "POLPED offers senior, hands-on consulting for organizations that want a focused Microsoft business applications partner rather than a generic, multi-layer delivery chain.",
      primaryCtaLabel: "Talk to a consultant",
      highlights: [
        "Direct collaboration with an implementation-focused consultant",
        "Business-first guidance across Dynamics 365, Power Platform, and automation",
        "Senior involvement from discovery through delivery and refinement",
      ],
      sectionTitle: "A practical partner for B2B Microsoft delivery",
      bodyParagraphs: [
        "You work directly with the person who designs and builds the solution. That means clear ownership, simple communication and technical depth from the first conversation to delivery.",
        "The emphasis is on senior execution, clear communication, and solutions shaped around commercial and operational reality rather than abstract platform capability alone.",
      ],
      detailTitle: "Consulting profile",
      detailItems: [
        "Hands-on implementation perspective rather than purely advisory positioning",
        "Experience across CRM, automation, low-code delivery, and integrations",
        "B2B project framing with a strong focus on adoption and maintainability",
        "Direct collaboration model suited to scoped or evolving initiatives",
      ],
      serviceName: "Dedicated Consultant",
      serviceType: "Dedicated Microsoft Dynamics 365 and Power Platform consulting",
    }}
    pt={{
      title: "Consultor dedicado",
      seoTitle: "Consultor Dynamics 365 dedicado | POLPED",
      description: "Implementação especializada de Dynamics e consultoria de TI B2B, com um consultor dedicado a aplicações de negócio Microsoft e automação.",
      keywords: "consultor dynamics 365, implementação dynamics, consultoria ti b2b, consultor microsoft dynamics, consultor power platform",
      headlineLead: "Implementação especializada de",
      headlineAccent: "Dynamics.",
      subheadline: "Consultoria de TI B2B profissional.",
      intro: "A Polped oferece consultoria sénior e prática a organizações que querem um parceiro focado em aplicações de negócio Microsoft, em vez de uma cadeia de entrega genérica com várias camadas.",
      primaryCtaLabel: "Falar com um consultor",
      highlights: [
        "Colaboração direta com um consultor focado na implementação",
        "Orientação centrada no negócio em Dynamics 365, Power Platform e automação",
        "Envolvimento sénior da análise inicial até à entrega e afinação",
      ],
      sectionTitle: "Um parceiro prático para projetos Microsoft B2B",
      bodyParagraphs: [
        "Trabalha diretamente com quem desenha e implementa a solução. Isso traz responsabilidade clara, comunicação simples e profundidade técnica do início ao fim do projeto.",
        "A ênfase está na execução sénior, numa comunicação clara e em soluções moldadas pela realidade comercial e operacional, e não apenas pelas capacidades da plataforma.",
      ],
      detailTitle: "Perfil de consultoria",
      detailItems: [
        "Perspetiva de quem implementa, não apenas de quem aconselha",
        "Experiência em CRM, automação, low-code e integrações",
        "Projetos B2B com forte foco na adoção e na manutenção",
        "Modelo de colaboração direta, adequado a projetos fechados ou em evolução",
      ],
      serviceName: "Consultor dedicado",
      serviceType: "Consultoria dedicada em Microsoft Dynamics 365 e Power Platform",
    }}
  />
);

export default AboutD365;
