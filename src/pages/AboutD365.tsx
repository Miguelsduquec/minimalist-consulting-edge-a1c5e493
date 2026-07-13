import React from 'react';
import { BriefcaseBusiness, UserRound } from 'lucide-react';
import DynamicsLandingPage from '@/components/DynamicsLandingPage';

const AboutD365 = () => (
  <DynamicsLandingPage
    pageUrl="https://www.polped.com/about-d365"
    title="Dedicated Consultant"
    seoTitle="Dedicated Consultant | POLPED"
    description="Expert Dynamics implementation and professional B2B IT consulting from a dedicated consultant focused on Microsoft business applications and automation."
    keywords="dedicated consultant, expert dynamics implementation, b2b it consulting, microsoft dynamics consultant, power platform consultant"
    eyebrow="Dedicated Consultant"
    headline="Expert Dynamics implementation."
    subheadline="Professional B2B IT consulting."
    intro="POLPED offers senior, hands-on consulting for organizations that want a focused Microsoft business applications partner rather than a generic, multi-layer delivery chain."
    primaryCtaLabel="Talk to a consultant"
    secondaryCtaLabel="See Dynamics CRM"
    secondaryCtaHref="/crm"
    secondaryCtaIcon={BriefcaseBusiness}
    highlights={[
      'Direct collaboration with an implementation-focused consultant',
      'Business-first guidance across Dynamics 365, Power Platform, and automation',
      'Senior involvement from discovery through delivery and refinement',
    ]}
    sectionTitle="A practical partner for B2B Microsoft delivery"
    bodyParagraphs={[
      'This page positions the consulting model clearly for ad traffic that is looking for expertise, ownership, and implementation depth. It is a good destination for prospects evaluating fit as much as services.',
      'The emphasis is on senior execution, clear communication, and solutions shaped around commercial and operational reality rather than abstract platform capability alone.',
    ]}
    detailTitle="Consulting profile"
    detailItems={[
      'Hands-on implementation perspective rather than purely advisory positioning',
      'Experience across CRM, automation, low-code delivery, and integrations',
      'B2B project framing with a strong focus on adoption and maintainability',
      'Direct collaboration model suited to scoped or evolving initiatives',
    ]}
    serviceName="Dedicated Consultant"
    serviceType="Dedicated Microsoft Dynamics 365 and Power Platform consulting"
    detailIcon={UserRound}
  />
);

export default AboutD365;
