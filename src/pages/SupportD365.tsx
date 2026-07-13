import React from 'react';
import { LifeBuoy, Wrench } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const SupportD365 = () => (
  <DynamicsLandingPage
    pageUrl="https://www.polped.com/support"
    title="Dynamics Support"
    seoTitle="Dynamics Support | POLPED"
    description="Troubleshooting and ongoing updates for Microsoft Dynamics 365. Keep your system running smoothly with practical support and continuous improvement."
    keywords="dynamics support, microsoft dynamics 365 support, crm troubleshooting, ongoing dynamics updates, managed support"
    eyebrow="Dynamics Support"
    headline="Troubleshooting & ongoing updates."
    subheadline="Keep your system running smoothly."
    intro="POLPED supports Dynamics 365 environments that need fixes, cleanup, operational improvements, and a reliable partner to keep the platform usable as business needs evolve."
    primaryCtaLabel="Request support"
    secondaryCtaLabel="See migration help"
    secondaryCtaHref="/migration"
    secondaryCtaIcon={Wrench}
    highlights={[
      'Fast diagnosis of CRM issues, broken processes, and admin bottlenecks',
      'Ongoing improvements that reduce friction for users and managers',
      'Support aligned to operational priorities rather than generic ticket handling',
    ]}
    sectionTitle="Support that goes beyond patching symptoms"
    bodyParagraphs={[
      'Many Dynamics environments suffer from partial adoption, brittle automations, and historical configuration decisions that make every change harder. We help stabilize the system and improve it pragmatically.',
      'This is useful for teams that need troubleshooting, enhancements, governance cleanup, or a dependable implementation partner after an initial rollout.',
    ]}
    detailTitle="Support scope"
    detailItems={[
      'Issue diagnosis across workflows, forms, permissions, and integrations',
      'Configuration updates and controlled improvement backlog delivery',
      'Operational monitoring, cleanup, and maintainability recommendations',
      'Targeted advisory support for admins, managers, and internal stakeholders',
    ]}
    serviceName="Dynamics Support"
    serviceType="Dynamics 365 support and continuous improvement"
    detailIcon={LifeBuoy}
  />
);

export default SupportD365;
