import React from 'react';
import { Database, Layers3 } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const Crm = () => (
  <DynamicsLandingPage
    pageUrl="https://www.polped.com/crm"
    title="Dynamics CRM Solutions"
    seoTitle="Dynamics CRM Solutions | POLPED"
    description="Tailored CRM system setup for Microsoft Dynamics 365. Optimize your sales and operations with a governed, business-ready CRM implementation."
    keywords="dynamics crm solutions, microsoft dynamics 365 crm consulting, tailored crm system setup, dynamics sales implementation, b2b crm partner"
    eyebrow="Dynamics CRM Solutions"
    headline="Tailored CRM system setup."
    subheadline="Optimize your sales & operations."
    intro="POLPED designs Dynamics 365 CRM implementations around pipeline visibility, process discipline, and the operating needs of B2B teams that need more than a generic rollout."
    primaryCtaLabel="Discuss your CRM"
    secondaryCtaLabel="See integrations"
    secondaryCtaHref="/integration-d365"
    secondaryCtaIcon={Layers3}
    highlights={[
      'Sales process design aligned to your real commercial workflow',
      'Entity, form, and automation setup tailored to operations and reporting',
      'Governed CRM foundations that support adoption and long-term maintainability',
    ]}
    sectionTitle="CRM designed around how teams actually sell"
    bodyParagraphs={[
      'Many CRM projects fail because the system is configured before the operating model is clarified. We start with process, ownership, handoffs, and reporting needs before translating that into Dynamics 365.',
      'This is a strong fit for organizations that want structured pipeline management, better forecast confidence, cleaner sales operations, and less spreadsheet dependence.',
    ]}
    detailTitle="Typical CRM delivery"
    detailItems={[
      'Sales stages, workflows, dashboards, and core record model design',
      'Role-based views, data structure, and reporting-ready CRM setup',
      'Automation of repetitive sales and service administration tasks',
      'Rollout support, governance, and user adoption guidance',
    ]}
    serviceName="Dynamics CRM Solutions"
    serviceType="Microsoft Dynamics 365 CRM implementation and optimization"
    detailIcon={Database}
  />
);

export default Crm;
