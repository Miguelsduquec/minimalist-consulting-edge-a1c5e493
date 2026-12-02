import React from 'react';
import LegalPage, { type LegalContent } from '@/components/LegalPage';

const en: LegalContent = {
  title: 'Privacy Policy',
  updated: 'Last updated: January 14, 2025',
  sections: [
    {
      heading: 'Information We Collect',
      paragraphs: [
        'When you use our Microsoft Power Platform, Dynamics 365, and Copilot consulting services, we may collect:',
      ],
      items: [
        'Contact information (name, email, phone number)',
        'Company information and business requirements',
        'Technical information about your Microsoft environment',
        'Communication records for project delivery',
      ],
    },
    {
      heading: 'How We Use Your Information',
      paragraphs: ['We use your information to:'],
      items: [
        'Provide Microsoft Power Platform and Dynamics 365 consulting services',
        'Implement AI Builder and Copilot solutions',
        'Communicate about project progress and deliverables',
        'Improve our automation consulting services',
      ],
    },
    {
      heading: 'Data Security',
      paragraphs: [
        "We implement appropriate security measures to protect your information, especially when working with sensitive business data in Microsoft environments. All data is handled in compliance with Microsoft's security standards and GDPR requirements.",
      ],
    },
    {
      heading: 'Contact Us',
      lines: [
        'For questions about this privacy policy or our Microsoft consulting services, contact us at:',
        'Email: info@polped.com',
        'Phone: +351 914 394 752',
        'Address: R. Dom Pedro V 70, Lisbon, Portugal',
      ],
    },
  ],
};

const pt: LegalContent = {
  title: 'Política de Privacidade',
  updated: 'Última atualização: 14 de janeiro de 2025',
  sections: [
    {
      heading: 'Informação que recolhemos',
      paragraphs: [
        'Quando utiliza os nossos serviços de consultoria em Microsoft Power Platform, Dynamics 365 e Copilot, podemos recolher:',
      ],
      items: [
        'Dados de contacto (nome, email, número de telefone)',
        'Informação sobre a empresa e os requisitos do negócio',
        'Informação técnica sobre o seu ambiente Microsoft',
        'Registos de comunicação relativos à execução dos projetos',
      ],
    },
    {
      heading: 'Como usamos a sua informação',
      paragraphs: ['Usamos a sua informação para:'],
      items: [
        'Prestar serviços de consultoria em Microsoft Power Platform e Dynamics 365',
        'Implementar soluções AI Builder e Copilot',
        'Comunicar sobre o progresso e as entregas dos projetos',
        'Melhorar os nossos serviços de consultoria em automação',
      ],
    },
    {
      heading: 'Segurança dos dados',
      paragraphs: [
        'Aplicamos medidas de segurança adequadas para proteger a sua informação, sobretudo quando trabalhamos com dados de negócio sensíveis em ambientes Microsoft. Todos os dados são tratados de acordo com as normas de segurança da Microsoft e os requisitos do RGPD.',
      ],
    },
    {
      heading: 'Contacte-nos',
      lines: [
        'Para questões sobre esta política de privacidade ou sobre os nossos serviços de consultoria Microsoft, contacte-nos:',
        'Email: info@polped.com',
        'Telefone: +351 914 394 752',
        'Morada: R. Dom Pedro V 70, Lisboa, Portugal',
      ],
    },
  ],
};

const Privacy = () => <LegalPage path="/privacy" en={en} pt={pt} />;

export default Privacy;
