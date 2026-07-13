import React from 'react';
import { Cable, Waypoints } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const IntegrationD365 = () => (
  <DynamicsLandingPage
    pageUrl="https://www.polped.com/integration-d365"
    title="D365 & Power Platform"
    seoTitle="D365 & Power Platform | POLPED"
    description="Extend Dynamics with low-code. Connect custom apps and automation across Dynamics 365, Power Apps, Dataverse, and Microsoft workflows."
    keywords="d365 and power platform, dynamics 365 integrations, extend dynamics with low-code, custom apps and automation, dataverse integration"
    eyebrow="D365 & Power Platform"
    headline="Extend Dynamics with low-code."
    subheadline="Connect custom apps & automation."
    intro="POLPED connects Dynamics 365 with Power Apps, Power Automate, Dataverse, and surrounding business systems so your CRM becomes part of a wider operational platform instead of a silo."
    primaryCtaLabel="Plan an integration"
    secondaryCtaLabel="Explore Power Apps"
    secondaryCtaHref="/powerapps"
    secondaryCtaIcon={Cable}
    highlights={[
      'Custom apps that extend Dynamics without creating platform chaos',
      'Automation and data flows that reduce duplicate entry and manual handoffs',
      'Low-code architecture shaped for maintainability and business clarity',
    ]}
    sectionTitle="Dynamics works better when it is connected"
    bodyParagraphs={[
      'Organizations often outgrow a standalone CRM setup. The next step is not always more customization inside Dynamics itself, but smarter use of Power Platform around it.',
      'This page is meant for prospects looking for connected experiences, better orchestration, and low-code extensions that support real business workflows across teams.',
    ]}
    detailTitle="Integration delivery"
    detailItems={[
      'Power Apps and Dataverse extensions around Dynamics 365 processes',
      'Automation of approvals, notifications, syncs, and admin-heavy work',
      'Integration planning with Microsoft 365, ERP, forms, and external systems',
      'Governance-minded design so low-code remains sustainable over time',
    ]}
    serviceName="D365 & Power Platform"
    serviceType="Dynamics 365 and Power Platform integration consulting"
    detailIcon={Waypoints}
  />
);

export default IntegrationD365;
