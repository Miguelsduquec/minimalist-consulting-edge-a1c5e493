import React from 'react';
import LegalPage, { type LegalContent } from '@/components/LegalPage';

const en: LegalContent = {
  title: 'Terms of Service',
  updated: 'Last updated: January 14, 2025',
  sections: [
    {
      heading: 'Microsoft Power Platform Consulting Services',
      paragraphs: [
        'POLPED provides specialized consulting services for Microsoft Power Platform, Dynamics 365, Copilot integration, and AI Builder solutions. Our services include:',
      ],
      items: [
        'Power Apps development and customization',
        'Power Automate workflow implementation',
        'Dynamics 365 setup and configuration',
        'Microsoft Copilot integration services',
        'AI Builder solution development',
        'Business process automation consulting',
      ],
    },
    {
      heading: 'Service Delivery',
      paragraphs: [
        'All Microsoft consulting projects are delivered according to agreed specifications and timelines. We maintain Microsoft certification standards and follow best practices for Power Platform implementations.',
      ],
    },
    {
      heading: 'Pricing and Payment',
      paragraphs: [
        'Each engagement is scoped independently according to the client context, delivery requirements, and project complexity. Commercial terms, pricing structure, and payment milestones are defined case by case in the relevant proposal or statement of work.',
      ],
    },
    {
      heading: 'Intellectual Property',
      paragraphs: [
        'Custom Power Platform solutions developed for clients remain the property of the client. We retain rights to our methodologies and general Microsoft consulting expertise.',
      ],
    },
    {
      heading: 'Contact Information',
      lines: [
        'For questions about these terms or our Microsoft consulting services:',
        'POLPED - Miguel Duque',
        'Email: info@polped.com',
        'Phone: +351 914 394 752',
        'Address: R. Dom Pedro V 70, Lisbon, Portugal',
      ],
    },
  ],
};

const pt: LegalContent = {
  title: 'Termos de Serviço',
  updated: 'Última atualização: 14 de janeiro de 2025',
  sections: [
    {
      heading: 'Serviços de consultoria Microsoft Power Platform',
      paragraphs: [
        'A POLPED presta serviços especializados de consultoria em Microsoft Power Platform, Dynamics 365, integração Copilot e soluções AI Builder. Os nossos serviços incluem:',
      ],
      items: [
        'Desenvolvimento e personalização de Power Apps',
        'Implementação de fluxos Power Automate',
        'Instalação e configuração de Dynamics 365',
        'Serviços de integração Microsoft Copilot',
        'Desenvolvimento de soluções AI Builder',
        'Consultoria em automação de processos de negócio',
      ],
    },
    {
      heading: 'Prestação do serviço',
      paragraphs: [
        'Todos os projetos de consultoria Microsoft são entregues de acordo com as especificações e os prazos acordados. Mantemos os padrões de certificação Microsoft e seguimos as boas práticas para implementações Power Platform.',
      ],
    },
    {
      heading: 'Preços e pagamento',
      paragraphs: [
        'Cada projeto é definido de forma independente, de acordo com o contexto do cliente, os requisitos de entrega e a complexidade. As condições comerciais, a estrutura de preços e os marcos de pagamento são definidos caso a caso na proposta ou no caderno de encargos correspondente.',
      ],
    },
    {
      heading: 'Propriedade intelectual',
      paragraphs: [
        'As soluções Power Platform desenvolvidas à medida para clientes são propriedade do cliente. Mantemos os direitos sobre as nossas metodologias e o nosso conhecimento geral de consultoria Microsoft.',
      ],
    },
    {
      heading: 'Contactos',
      lines: [
        'Para questões sobre estes termos ou sobre os nossos serviços de consultoria Microsoft:',
        'POLPED - Miguel Duque',
        'Email: info@polped.com',
        'Telefone: +351 914 394 752',
        'Morada: R. Dom Pedro V 70, Lisboa, Portugal',
      ],
    },
  ],
};

const Terms = () => <LegalPage path="/terms" en={en} pt={pt} />;

export default Terms;
