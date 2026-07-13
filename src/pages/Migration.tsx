import React from 'react';
import { ArrowUpRightFromSquare, RefreshCcw } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const Migration = () => (
  <DynamicsLandingPage
    pageUrl="https://www.polped.com/migration"
    title="System Migrations"
    seoTitle="System Migrations | POLPED"
    description="Smooth move to Dynamics 365 with secure data transfer and integration. Migration planning, cutover support, and transition delivery for B2B teams."
    keywords="system migrations, dynamics 365 migration consulting, secure data transfer, crm migration, microsoft platform transition"
    eyebrow="System Migrations"
    headline="Smooth move to Dynamics 365."
    subheadline="Secure data transfer & integration."
    intro="POLPED plans and executes migrations into Dynamics 365 with attention to data quality, cutover risks, connected systems, and the operational continuity your teams need during transition."
    primaryCtaLabel="Plan your migration"
    secondaryCtaLabel="See CRM solutions"
    secondaryCtaHref="/crm"
    secondaryCtaIcon={ArrowUpRightFromSquare}
    highlights={[
      'Structured migration planning before records are moved',
      'Secure transfer of business-critical data and process context',
      'Integration-aware cutover that avoids disconnecting downstream systems',
    ]}
    sectionTitle="Migration work that protects operations"
    bodyParagraphs={[
      'Moving to Dynamics 365 is not just a data export and import exercise. The real work is in field mapping, business rules, process continuity, and making sure teams can operate confidently from day one.',
      'We support migrations from legacy CRM tools, spreadsheets, homegrown systems, and fragmented workflows that need a cleaner Microsoft-based operating model.',
    ]}
    detailTitle="Migration focus"
    detailItems={[
      'Migration audit, data mapping, and target-state design',
      'Validation of records, structure, and business logic before cutover',
      'Integration planning across ERP, forms, automation, and reporting tools',
      'Transition support, stabilization, and post-go-live corrections',
    ]}
    serviceName="System Migrations"
    serviceType="Dynamics 365 migration planning and delivery"
    detailIcon={RefreshCcw}
  />
);

export default Migration;
